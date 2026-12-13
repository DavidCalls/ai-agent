package com.kaizhang.pay.alipay;

import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.PrivateKey;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.PKCS8EncodedKeySpec;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;

/**
 * RSA2 密钥：加载 + 签名 + 验签（只用 JDK，零第三方依赖）。
 *
 * <p>支付宝的「RSA2」就是 {@code SHA256withRSA}：
 * <ul>
 *   <li><b>应用私钥</b>——留在自己服务器上，给每一笔请求签名；</li>
 *   <li><b>应用公钥</b>——上传到开放平台，让支付宝能验我们的请求；</li>
 *   <li><b>支付宝公钥</b>——支付宝给我们的，用来验它的响应和异步通知。</li>
 * </ul>
 *
 * <p>格式上什么都认：带 PEM 头尾的、不带头的纯 Base64、PKCS#8 的私钥、PKCS#1 的私钥
 * （{@code openssl genrsa} 默认就是 PKCS#1）、X.509 的公钥。
 */
public final class AlipayKeys {

    private static final String ALGORITHM = "RSA";
    private static final String SIGNATURE_ALGORITHM = "SHA256withRSA";

    private final PrivateKey privateKey;
    private final PublicKey publicKey;

    private AlipayKeys(PrivateKey privateKey, PublicKey publicKey) {
        this.privateKey = privateKey;
        this.publicKey = publicKey;
    }

    /**
     * 加载密钥。
     *
     * @param privateKeyText 应用私钥（Base64 或 PEM），只签名时需要
     * @param publicKeyText  支付宝公钥（Base64 或 PEM），只验签时需要
     */
    public static AlipayKeys of(String privateKeyText, String publicKeyText) {
        PrivateKey priv = null;
        PublicKey pub = null;
        if (privateKeyText != null && !privateKeyText.isBlank()) {
            priv = parsePrivateKey(privateKeyText);
        }
        if (publicKeyText != null && !publicKeyText.isBlank()) {
            pub = parsePublicKey(publicKeyText);
        }
        if (priv == null && pub == null) {
            throw new IllegalStateException("应用私钥和支付宝公钥都没配，支付宝接口没法调");
        }
        return new AlipayKeys(priv, pub);
    }

    // ─────────────────────────────────────────────── 签名 / 验签

    /** 用应用私钥签名，返回 Base64 串（就是请求里的 {@code sign} 参数）。 */
    public String sign(String content) {
        if (privateKey == null) {
            throw new IllegalStateException("没配应用私钥，签不了名");
        }
        try {
            Signature signature = Signature.getInstance(SIGNATURE_ALGORITHM);
            signature.initSign(privateKey);
            signature.update(content.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(signature.sign());
        } catch (Exception e) {
            throw new IllegalStateException("RSA2 签名失败：" + e.getMessage(), e);
        }
    }

    /** 用支付宝公钥验签。 */
    public boolean verify(String content, String signBase64) {
        if (publicKey == null) {
            throw new IllegalStateException("没配支付宝公钥，验不了签");
        }
        if (signBase64 == null || signBase64.isBlank()) {
            return false;
        }
        try {
            Signature signature = Signature.getInstance(SIGNATURE_ALGORITHM);
            signature.initVerify(publicKey);
            signature.update(content.getBytes(StandardCharsets.UTF_8));
            return signature.verify(Base64.getDecoder().decode(signBase64.trim()));
        } catch (Exception e) {
            // 签名串不是合法 Base64 / 公钥格式不对——都算验签不过，不该让服务挂掉
            return false;
        }
    }

    public boolean hasPrivateKey() {
        return privateKey != null;
    }

    public boolean hasPublicKey() {
        return publicKey != null;
    }

    // ─────────────────────────────────────────────── 密钥解析

    private static PrivateKey parsePrivateKey(String text) {
        byte[] der = decodeBase64(stripPem(text));
        try {
            return KeyFactory.getInstance(ALGORITHM).generatePrivate(new PKCS8EncodedKeySpec(der));
        } catch (Exception e) {
            // 不是 PKCS#8，就按 PKCS#1（openssl genrsa 的默认格式）再试一次
            try {
                return KeyFactory.getInstance(ALGORITHM)
                        .generatePrivate(new PKCS8EncodedKeySpec(pkcs1ToPkcs8(der)));
            } catch (Exception e2) {
                throw new IllegalStateException(
                        "应用私钥解析失败：不是合法的 PKCS#8 或 PKCS#1 RSA 私钥（检查是不是复制串行了）", e2);
            }
        }
    }

    private static PublicKey parsePublicKey(String text) {
        byte[] der = decodeBase64(stripPem(text));
        try {
            return KeyFactory.getInstance(ALGORITHM).generatePublic(new X509EncodedKeySpec(der));
        } catch (Exception e) {
            try {
                return KeyFactory.getInstance(ALGORITHM)
                        .generatePublic(new X509EncodedKeySpec(pkcs1PublicToX509(der)));
            } catch (Exception e2) {
                throw new IllegalStateException(
                        "支付宝公钥解析失败：不是合法的 X.509 RSA 公钥（支付宝公钥是没有 PEM 头尾的 Base64）", e2);
            }
        }
    }

    /** 去掉 PEM 头尾和所有空白，剩下的就是 Base64 主体。 */
    static String stripPem(String text) {
        if (text == null) {
            return "";
        }
        return text.replaceAll("-----BEGIN [A-Z ]+-----", "")
                .replaceAll("-----END [A-Z ]+-----", "")
                .replaceAll("\\s", "");
    }

    private static byte[] decodeBase64(String body) {
        try {
            return Base64.getDecoder().decode(body);
        } catch (IllegalArgumentException e) {
            throw new IllegalStateException("密钥不是合法的 Base64", e);
        }
    }

    /** PKCS#1 私钥 → PKCS#8（Java 只认 PKCS#8）。 */
    private static byte[] pkcs1ToPkcs8(byte[] pkcs1) {
        // AlgorithmIdentifier: SEQUENCE { OID 1.2.840.113549.1.1.1 (rsaEncryption), NULL }
        byte[] algorithmId = new byte[] {
                0x30, 0x0d, 0x06, 0x09, 0x2a, (byte) 0x86, 0x48, (byte) 0x86,
                (byte) 0xf7, 0x0d, 0x01, 0x01, 0x01, 0x05, 0x00
        };
        byte[] version = new byte[] {0x02, 0x01, 0x00};
        return derWrap(0x30, concat(version, algorithmId, derWrap(0x04, pkcs1)));
    }

    /** PKCS#1 公钥 → X.509 SubjectPublicKeyInfo。 */
    private static byte[] pkcs1PublicToX509(byte[] pkcs1) {
        byte[] algorithmId = new byte[] {
                0x30, 0x0d, 0x06, 0x09, 0x2a, (byte) 0x86, 0x48, (byte) 0x86,
                (byte) 0xf7, 0x0d, 0x01, 0x01, 0x01, 0x05, 0x00
        };
        byte[] bitString = derWrap(0x03, concat(new byte[]{0x00}, pkcs1));
        return derWrap(0x30, concat(algorithmId, bitString));
    }

    private static byte[] derWrap(int tag, byte[] content) {
        int length = content.length;
        byte[] lengthBytes;
        if (length < 0x80) {
            lengthBytes = new byte[]{(byte) length};
        } else if (length < 0x100) {
            lengthBytes = new byte[]{(byte) 0x81, (byte) length};
        } else if (length < 0x10000) {
            lengthBytes = new byte[]{(byte) 0x82, (byte) (length >> 8), (byte) length};
        } else {
            lengthBytes = new byte[]{(byte) 0x83, (byte) (length >> 16), (byte) (length >> 8), (byte) length};
        }
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        out.write(tag);
        out.write(lengthBytes, 0, lengthBytes.length);
        out.write(content, 0, content.length);
        return out.toByteArray();
    }

    private static byte[] concat(byte[]... parts) {
        int total = 0;
        for (byte[] part : parts) {
            total += part.length;
        }
        byte[] out = new byte[total];
        int offset = 0;
        for (byte[] part : parts) {
            System.arraycopy(part, 0, out, offset, part.length);
            offset += part.length;
        }
        return out;
    }
}
