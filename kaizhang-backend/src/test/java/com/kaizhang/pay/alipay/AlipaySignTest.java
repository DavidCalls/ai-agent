package com.kaizhang.pay.alipay;

import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.util.LinkedHashMap;
import java.util.Map;

import static com.kaizhang.pay.Assert.assertEquals;
import static com.kaizhang.pay.Assert.assertFalse;
import static com.kaizhang.pay.Assert.assertTrue;

/**
 * 支付宝 RSA2 签名 / 验签的交叉验证。
 *
 * <p>待签串的拼法是「一个字符都不能差」的地方：
 * 请求签名带 {@code sign_type}，异步通知验签不带 {@code sign_type}，
 * 空值不参与，参数名按字典序。
 *
 * <p>下面的密钥对是给测试临时生成的一次性假密钥，泄露了也没有任何影响。
 */
public final class AlipaySignTest {

    /** 应用私钥（PKCS#8，纯 Base64，没有 PEM 头尾——支付宝密钥工具给的就是这个）。 */
    static final String PRIVATE_KEY_PKCS8 =
            "MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCG8e0OhbLdclwwj+/4vCjgn8EZ7J8eTfo"
            + "GEnOc6DwBqM5OTy71t7Dx+I1dbA29dGUF2rAGaAjEIvJskI+CjpKlZnGdKFRXk4klAjqCFX/XFoSuBQ/Sh4"
            + "jhGRj7EOYt+zPCg8jMKc7rhyTb3e5gkobaLRPqPkv+ZVT3+QxJUgOYbvWdWpv0U9LghhrjYyrsnfZANXRqxr"
            + "KzKEJq8fWdjOS6VJcwm09/Fa+v5c/fDiWfJkRdJm5btql4NPmppOPmqdGbxWZ4r09RScvlDvs4ZeYWGVZRz3d"
            + "bcOsQ8kdPvQdBch2Az7uHeUEUNulbVLzaS3eB+0Bz2tjhVgtviiJIrkVfAgMBAAECggEAKX8Rj6qrcw9sq/5H"
            + "I+zwgQp/PfKWh6Ig5WcdKD393eDD+C6/WQ4wmmf9SKImo4C8ZA14na+2KmI4vAvEJbij/bq/6zzwmrGitb+2sDP"
            + "eSQ0CpeSmle3ZuKaYGPR8Y91gcEtIHwgoOiMnwXjAie/lCghcnGalxcfxVgO+tHlE48Wg8AXD+LUW2Z2YxyiC"
            + "n7Qf5m8vKYv3lIZyePXiDdlyFAsxuLEGiwsUChhw1dlxurpV3mYoAwExShX9AK5uUt4cQwIR3QnUksSGEWwa"
            + "gjQnhJVVvkn2mY112t3ALyiCpP5o4OXh76mb9+PMX7Xr6zPWl3mavkknIuD8waja+pRKsQKBgQC6e1lC+D1AL0Lh"
            + "/RcXAmm267FsFoc9s4jHyjvf9twPOCp4zgDI0AKISAyiRRaezXrGsJfgyhI+b4GzDhZvcKsNL1BBiKoIVmk"
            + "c2DB45OBLNkjvdpUi1toSlAk50J36JsU+zOkawn6vfX7TYgPV4c8Rjgl1bD+iu5b9MGhIaA04iQKBgQC5QDqjLQg"
            + "IrhTJ14hoATzNKasFyrz41bqMe5bPXqwPBUeUW5UJFxcg/Q/0HhKdScL1SYZ7Qxkdfg7jL9S9VU4ohTlQzI7nk"
            + "v4kyx3/qT6tCuqnhLzxJl8jezNTUzymucpHUbyLsEQpLYrsh+OF3mJ8sx6X2fdj+pSewidx5jpEpwKBgC7b1"
            + "+4wGpQKTDAlPKwXeyDv0MFsV8d1WaV6d9krWtioMGPyv9e2DSzZjfMokSqOT4+lyERAAp2Vv22S2KhgE1tYzD3r"
            + "bW5y6C7LVELMoF/F4EXr8kWy31FTyY2xkkDNhTrmmpySyuqmCjxroLMZ7sJmgpHzBXqK0MIGa+3l14yhAoGBALk"
            + "fqnlugtzJuhSKwtHMisornbDIDVhNnYLN7sOEREUubX2gl6rh3EcnHU5Czy9HiwA8XZvITczfMFlwbxRVryl"
            + "nGQPZp+VbS4XRRUU8CFo80opdZ8NFKUX31C6su6uRdscWs2iU2UidLnt4wLICrkEXbrcpJsROoT6Vn31/KTN5"
            + "AoGBAJw+FeKzJnpvP54i1Kafo3utlAvWABzVH+Ar2QVbM3h08Kooubq7D3ZgdiPJA7OSZlbYqn2HWxclGIzGk"
            + "ywSVNZ0TH5nAtr3+1vPkiQ05h7ZXhwk3Xu25fMN5UzcreA2BYR69qh4jjO9zZYxAOtOayEP/f4Ao9hiyKhtFsfHSCXo";

    /** 应用私钥（PKCS#1，openssl genrsa 的默认格式）。 */
    static final String PRIVATE_KEY_PKCS1 =
            "MIIEpAIBAAKCAQEAhvHtDoWy3XJcMI/v+Lwo4J/BGeyfHk36BhJznOg8AajOTk8u9bew8fiNXWwNvXRlBd"
            + "qwBmgIxCLybJCPgo6SpWZxnShUV5OJJQI6ghV/1xaErgUP0oeI4RkY+xDmLfszwoPIzCnO64ck293uYJKG2i0"
            + "T6j5L/mVU9/kMSVIDmG71nVqb9FPS4IYa42Mq7J32QDV0asaysyhCavH1nYzkulSXMJtPfxWvr+XP3w4lnyZEXS"
            + "ZuW7apeDT5qaTj5qnRm8VmeK9PUUnL5Q77OGXmFhlWUc93W3DrEPJHT70HQXIdgM+7h3lBFDbpW1S82kt3gftA"
            + "c9rY4VYLb4oiSK5FXwIDAQABAoIBACl/EY+qq3MPbKv+RyPs8IEKfz3yloeiIOVnHSg9/d3gw/guv1kOMJpn"
            + "/UiiJqOAvGQNeJ2vtipiOLwLxCW4o/26v+s88JqxorW/trAz3kkNAqXkppXt2bimmBj0fGPdYHBLSB8IKDojJ"
            + "8F4wInv5QoIXJxmpcXH8VYDvrR5ROPFoPAFw/i1FtmdmMcogp+0H+ZvLymL95SGcnj14g3ZchQLMbixBosLFA"
            + "oYcNXZcbq6Vd5mKAMBMUoV/QCublLeHEMCEd0J1JLEhhFsGoI0J4SVVb5J9pmNddrdwC8ogqT+aODl4e+pm/fjzF"
            + "+16+sz1pd5mr5JJyLg/MGo2vqUSrECgYEAuntZQvg9QC9C4f0XFwJptuuxbBaHPbOIx8o73/bcDzgqeM4AyNACiE"
            + "gMokUWns16xrCX4MoSPm+Bsw4Wb3CrDS9QQYiqCFZpHNgweOTgSzZI73aVItbaEpQJOdCd+ibFPszpGsJ+r31+"
            + "02ID1eHPEY4JdWw/oruW/TBoSGgNOIkCgYEAuUA6oy0ICK4UydeIaAE8zSmrBcq8+NW6jHuWz16sDwVHlFuVCRcX"
            + "IP0P9B4SnUnC9UmGe0MZHX4O4y/UvVVOKIU5UMyO55L+JMsd/6k+rQrqp4S88SZfI3szU1M8prnKR1G8i7BEKS2"
            + "K7Ifjhd5ifLMel9n3Y/qUnsInceY6RKcCgYAu29fuMBqUCkwwJTysF3sg79DBbFfHdVmlenfZK1rYqDBj8r/Xtg0"
            + "s2Y3zKJEqjk+PpchEQAKdlb9tktioYBNbWMw9621ucuguy1RCzKBfxeBF6/JFst9RU8mNsZJAzYU65pqcksrqpg"
            + "o8a6CzGe7CZoKR8wV6itDCBmvt5deMoQKBgQC5H6p5boLcyboUisLRzIrKK52wyA1YTZ2Cze7DhERFLm19oJeq4"
            + "dxHJx1OQs8vR4sAPF2byE3M3zBZcG8UVa8pZxkD2aflW0uF0UVFPAhaPNKKXWfDRSlF99QurLurkXbHFrNolNl"
            + "InS57eMCyAq5BF263KSbETqE+lZ99fykzeQKBgQCcPhXisyZ6bz+eItSmn6N7rZQL1gAc1R/gK9kFWzN4dPCqK"
            + "Lm6uw92YHYjyQOzkmZW2Kp9h1sXJRiMxpMsElTWdEx+ZwLa9/tbz5IkNOYe2V4cJN17tuXzDeVM3K3gNgWEeva"
            + "oeI4zvc2WMQDrTmshD/3+AKPYYsiobRbHx0gl6A==";

    /** 支付宝公钥（X.509，纯 Base64）。 */
    static final String PUBLIC_KEY =
            "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAhvHtDoWy3XJcMI/v+Lwo4J/BGeyfHk36BhJznOg"
            + "8AajOTk8u9bew8fiNXWwNvXRlBdqwBmgIxCLybJCPgo6SpWZxnShUV5OJJQI6ghV/1xaErgUP0oeI4RkY+xD"
            + "mLfszwoPIzCnO64ck293uYJKG2i0T6j5L/mVU9/kMSVIDmG71nVqb9FPS4IYa42Mq7J32QDV0asaysyhCavH1nYzk"
            + "ulSXMJtPfxWvr+XP3w4lnyZEXSZuW7apeDT5qaTj5qnRm8VmeK9PUUnL5Q77OGXmFhlWUc93W3DrEPJHT70HQ"
            + "XIdgM+7h3lBFDbpW1S82kt3gftAc9rY4VYLb4oiSK5FXwIDAQAB";

    private AlipaySignTest() {
    }

    public static void run() {
        requestContentKeepsSignType();
        notifyContentDropsSignType();
        emptyValuesAreSkipped();
        sortedByKey();
        signAndVerify();
        pkcs1PrivateKeyAlsoWorks();
        pemHeaderIsStripped();
        tamperedContentFails();
    }

    // ─────────────────────────────────────────────── 待签串

    /** 请求签名：{@code sign_type=RSA2} 要参与签名（官方 SDK 就是这么做的）。 */
    private static void requestContentKeepsSignType() {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("app_id", "2021000000000000");
        params.put("method", "alipay.trade.precreate");
        params.put("charset", "utf-8");
        params.put("sign_type", "RSA2");
        params.put("timestamp", "2026-12-13 12:00:00");
        params.put("version", "1.0");
        params.put("biz_content", "{\"out_trade_no\":\"202612130001\",\"total_amount\":\"50.00\"}");

        String expected = "app_id=2021000000000000"
                + "&biz_content={\"out_trade_no\":\"202612130001\",\"total_amount\":\"50.00\"}"
                + "&charset=utf-8"
                + "&method=alipay.trade.precreate"
                + "&sign_type=RSA2"
                + "&timestamp=2026-12-13 12:00:00"
                + "&version=1.0";
        assertEquals("请求的待签串", expected, AlipaySign.contentForRequest(params));
    }

    /** 异步通知验签：{@code sign_type} 不参与（官方 SDK 的 getSignCheckContentV1）。 */
    private static void notifyContentDropsSignType() {
        Map<String, String> form = new LinkedHashMap<>();
        form.put("notify_time", "2026-12-13 12:00:00");
        form.put("notify_type", "trade_status_sync");
        form.put("notify_id", "ac05099524730693a8b330c5ecf72da9786");
        form.put("sign_type", "RSA2");
        form.put("sign", "这个不算");
        form.put("trade_no", "20213112011001004330000121536");
        form.put("app_id", "2021000000000000");
        form.put("out_trade_no", "202612130001");
        form.put("trade_status", "TRADE_SUCCESS");
        form.put("total_amount", "50.00");

        String expected = "app_id=2021000000000000"
                + "&notify_id=ac05099524730693a8b330c5ecf72da9786"
                + "&notify_time=2026-12-13 12:00:00"
                + "&notify_type=trade_status_sync"
                + "&out_trade_no=202612130001"
                + "&total_amount=50.00"
                + "&trade_no=20213112011001004330000121536"
                + "&trade_status=TRADE_SUCCESS";
        assertEquals("通知的待签串", expected, AlipaySign.contentForNotify(form));
    }

    /** 空值不参与签名。 */
    private static void emptyValuesAreSkipped() {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("app_id", "2021000000000000");
        params.put("app_auth_token", "");
        params.put("notify_url", null);

        assertEquals("空值不进待签串", "app_id=2021000000000000",
                AlipaySign.contentForRequest(params));
    }

    /** 参数名按字典序（ASCII 升序）。 */
    private static void sortedByKey() {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("version", "1.0");
        params.put("app_id", "1");
        params.put("charset", "utf-8");
        params.put("method", "m");
        params.put("biz_content", "{}");

        assertEquals("按字典序拼", "app_id=1&biz_content={}&charset=utf-8&method=m&version=1.0",
                AlipaySign.contentForRequest(params));
    }

    // ─────────────────────────────────────────────── 签名 / 验签

    private static void signAndVerify() {
        AlipayKeys keys = AlipayKeys.of(PRIVATE_KEY_PKCS8, PUBLIC_KEY);
        Map<String, String> form = new LinkedHashMap<>();
        form.put("app_id", "2021000000000000");
        form.put("out_trade_no", "202612130001");
        form.put("total_amount", "50.00");

        String sign = keys.sign(AlipaySign.contentForNotify(form));
        assertTrue("签出来是 Base64", sign.length() > 100);

        form.put("sign", sign);
        assertTrue("自己签的自己能验过", AlipaySign.verifyNotify(form, keys));
    }

    /** openssl 生成的 PKCS#1 私钥也要能用。 */
    private static void pkcs1PrivateKeyAlsoWorks() {
        AlipayKeys keys = AlipayKeys.of(PRIVATE_KEY_PKCS1, PUBLIC_KEY);
        String content = "app_id=2021000000000000";
        assertTrue("PKCS#1 私钥签的能验过", keys.verify(content, keys.sign(content)));
    }

    /** 带 PEM 头尾的密钥也要能用。 */
    private static void pemHeaderIsStripped() {
        String pem = "-----BEGIN PRIVATE KEY-----\n" + PRIVATE_KEY_PKCS8 + "\n-----END PRIVATE KEY-----\n";
        AlipayKeys keys = AlipayKeys.of(pem, PUBLIC_KEY);
        String content = "app_id=2021000000000000";
        assertTrue("PEM 头尾会被剥掉", keys.verify(content, keys.sign(content)));
    }

    /** 改了内容就验不过。 */
    private static void tamperedContentFails() {
        AlipayKeys keys = AlipayKeys.of(PRIVATE_KEY_PKCS8, PUBLIC_KEY);
        Map<String, String> form = new LinkedHashMap<>();
        form.put("app_id", "2021000000000000");
        form.put("out_trade_no", "202612130001");
        form.put("total_amount", "50.00");
        form.put("sign", keys.sign(AlipaySign.contentForNotify(form)));

        // 金额被改过（典型的「金额不符」攻击）
        form.put("total_amount", "0.01");
        assertFalse("内容被改过就验不过", AlipaySign.verifyNotify(form, keys));

        // 用别的密钥签的也验不过
        AlipayKeys other = otherKeys();
        Map<String, String> otherForm = new LinkedHashMap<>();
        otherForm.put("app_id", "2021000000000000");
        otherForm.put("sign", other.sign(AlipaySign.contentForNotify(otherForm)));
        assertFalse("不是自己签的也验不过", AlipaySign.verifyNotify(otherForm, keys));
    }

    /** 临时生成另一套密钥，用来验证「验签用的是支付宝公钥」。 */
    private static AlipayKeys otherKeys() {
        try {
            KeyPairGenerator generator = KeyPairGenerator.getInstance("RSA");
            generator.initialize(2048);
            KeyPair pair = generator.generateKeyPair();
            String privateKey = java.util.Base64.getEncoder().encodeToString(pair.getPrivate().getEncoded());
            String publicKey = java.util.Base64.getEncoder().encodeToString(pair.getPublic().getEncoded());
            return AlipayKeys.of(privateKey, publicKey);
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }
}
