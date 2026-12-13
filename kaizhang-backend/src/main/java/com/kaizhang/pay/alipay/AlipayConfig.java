package com.kaizhang.pay.alipay;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

/**
 * 支付宝开放平台配置（全部从环境变量读）。
 *
 * <p>要配的东西一共 5 个，缺一个都跑不起来：
 * <pre>
 *   ALIPAY_APP_ID        开放平台应用的 app_id
 *   ALIPAY_PRIVATE_KEY   应用私钥（只留在服务器上）
 *   ALIPAY_PUBLIC_KEY    支付宝公钥（用来验签）
 *   ALIPAY_NOTIFY_URL    公网可达的异步通知地址
 *   ALIPAY_GATEWAY       网关地址，不配就用正式环境
 * </pre>
 *
 * <p>沙箱把网关换成 {@code https://openapi-sandbox.dl.alipaydev.com/gateway.do}，
 * app_id 和密钥也要换成沙箱那一套——沙箱和生产的数据完全不通。
 */
public final class AlipayConfig {

    /** 正式环境网关。 */
    public static final String GATEWAY_PRODUCTION = "https://openapi.alipay.com/gateway.do";

    /** 沙箱环境网关。 */
    public static final String GATEWAY_SANDBOX = "https://openapi-sandbox.dl.alipaydev.com/gateway.do";

    private final String appId;
    private final String privateKey;
    private final String publicKey;
    private final String gateway;
    private final String notifyUrl;
    private final String sellerId;
    private final String productCode;
    private final String appAuthToken;
    private final String signType;
    private final int timeoutSeconds;
    private final String timeoutExpress;

    public AlipayConfig(String appId, String privateKey, String publicKey, String gateway,
                        String notifyUrl, String sellerId, String productCode,
                        String appAuthToken, String signType, int timeoutSeconds) {
        this(appId, privateKey, publicKey, gateway, notifyUrl, sellerId, productCode,
                appAuthToken, signType, timeoutSeconds, "15m");
    }

    public AlipayConfig(String appId, String privateKey, String publicKey, String gateway,
                        String notifyUrl, String sellerId, String productCode,
                        String appAuthToken, String signType, int timeoutSeconds,
                        String timeoutExpress) {
        this.appId = trim(appId);
        this.privateKey = privateKey == null ? "" : privateKey.trim();
        this.publicKey = publicKey == null ? "" : publicKey.trim();
        this.gateway = gateway == null || gateway.isBlank() ? GATEWAY_PRODUCTION : gateway.trim();
        this.notifyUrl = trim(notifyUrl);
        this.sellerId = trim(sellerId);
        this.productCode = productCode == null || productCode.isBlank() ? "FACE_TO_FACE_PAYMENT" : productCode.trim();
        this.appAuthToken = trim(appAuthToken);
        this.signType = signType == null || signType.isBlank() ? "RSA2" : signType.trim();
        this.timeoutSeconds = timeoutSeconds <= 0 ? 20 : timeoutSeconds;
        this.timeoutExpress = timeoutExpress == null || timeoutExpress.isBlank() ? "15m" : timeoutExpress.trim();
    }

    /** 从环境变量加载。 */
    public static AlipayConfig fromEnv() {
        return fromEnv(System.getenv());
    }

    /** 从一张 map 加载（方便测试）。 */
    public static AlipayConfig fromEnv(Map<String, String> env) {
        String privateKey = readKey(env.get("ALIPAY_PRIVATE_KEY"), env.get("ALIPAY_PRIVATE_KEY_FILE"));
        String publicKey = readKey(env.get("ALIPAY_PUBLIC_KEY"), env.get("ALIPAY_PUBLIC_KEY_FILE"));
        int timeout = 20;
        try {
            timeout = Integer.parseInt(env.getOrDefault("ALIPAY_TIMEOUT_SECONDS", "20"));
        } catch (NumberFormatException ignored) {
            // 用默认值
        }
        return new AlipayConfig(
                env.get("ALIPAY_APP_ID"),
                privateKey,
                publicKey,
                env.getOrDefault("ALIPAY_GATEWAY", GATEWAY_PRODUCTION),
                env.get("ALIPAY_NOTIFY_URL"),
                env.get("ALIPAY_SELLER_ID"),
                env.getOrDefault("ALIPAY_PRODUCT_CODE", "FACE_TO_FACE_PAYMENT"),
                env.get("ALIPAY_APP_AUTH_TOKEN"),
                env.getOrDefault("ALIPAY_SIGN_TYPE", "RSA2"),
                timeout,
                env.getOrDefault("ALIPAY_TIMEOUT_EXPRESS", "15m"));
    }

    /** 配置没填全就别让它带着半截配置上线。 */
    public void validate() {
        if (appId.isEmpty()) {
            throw new IllegalStateException("ALIPAY_APP_ID 没配置");
        }
        if (privateKey.isEmpty()) {
            throw new IllegalStateException("ALIPAY_PRIVATE_KEY 没配置（应用私钥，只留在服务端）");
        }
        if (publicKey.isEmpty()) {
            throw new IllegalStateException("ALIPAY_PUBLIC_KEY 没配置（支付宝公钥，用来验签）");
        }
        if (notifyUrl.isEmpty()) {
            throw new IllegalStateException("ALIPAY_NOTIFY_URL 没配置（支付宝要往这里 POST 支付结果）");
        }
    }

    public String getAppId() {
        return appId;
    }

    public String getPrivateKey() {
        return privateKey;
    }

    public String getPublicKey() {
        return publicKey;
    }

    public String getGateway() {
        return gateway;
    }

    public String getNotifyUrl() {
        return notifyUrl;
    }

    public String getSellerId() {
        return sellerId;
    }

    public String getProductCode() {
        return productCode;
    }

    public String getAppAuthToken() {
        return appAuthToken;
    }

    public String getSignType() {
        return signType;
    }

    public int getTimeoutSeconds() {
        return timeoutSeconds;
    }

    /** 订单超时时间（{@code timeout_express}），比如 {@code 15m}。 */
    public String getTimeoutExpress() {
        return timeoutExpress;
    }

    /** 是不是沙箱环境。 */
    public boolean isSandbox() {
        return gateway.contains("alipaydev.com");
    }

    /**
     * 密钥既可以直接写在环境变量里，也可以放文件里用 {@code *_FILE} 指过去。
     *
     * <p>放文件更安全一点：环境变量容易被人 `env | grep` 看到，文件可以只给服务进程读。
     */
    private static String readKey(String inline, String file) {
        if (file != null && !file.isBlank()) {
            try {
                return Files.readString(Path.of(file.trim()), StandardCharsets.UTF_8);
            } catch (IOException e) {
                throw new IllegalStateException("读密钥文件失败：" + file + " —— " + e.getMessage(), e);
            }
        }
        return inline == null ? "" : inline;
    }

    private static String trim(String s) {
        return s == null ? "" : s.trim();
    }
}
