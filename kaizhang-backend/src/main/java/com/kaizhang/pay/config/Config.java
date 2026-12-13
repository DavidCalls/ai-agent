package com.kaizhang.pay.config;

import java.util.Map;

/**
 * 配置：从环境变量读，不从代码里读。
 *
 * <p><b>app secret 只能待在服务端</b>——它参与每一笔请求的签名，
 * 漏到前端或日志里等于把收款权交出去。
 */
public final class Config {

    private final String aid;
    private final String secret;
    private final String baseUrl;
    private final String notifyUrl;
    private final String adminToken;
    private final int port;

    public Config(String aid, String secret, String baseUrl, String notifyUrl, String adminToken, int port) {
        this.aid = aid;
        this.secret = secret;
        this.baseUrl = baseUrl;
        this.notifyUrl = notifyUrl;
        this.adminToken = adminToken;
        this.port = port;
    }

    /** 从环境变量加载。 */
    public static Config fromEnv() {
        return fromEnv(System.getenv());
    }

    /** 从一张 map 加载（方便测试）。 */
    public static Config fromEnv(Map<String, String> env) {
        return new Config(
                trim(env.get("XORPAY_AID")),
                trim(env.get("XORPAY_SECRET")),
                env.getOrDefault("XORPAY_BASE_URL", "https://xorpay.com"),
                trim(env.get("XORPAY_NOTIFY_URL")),
                trim(env.get("XORPAY_ADMIN_TOKEN")),
                Integer.parseInt(env.getOrDefault("SERVER_PORT", "8080")));
    }

    public String getAid() {
        return aid;
    }

    public String getSecret() {
        return secret;
    }

    public String getBaseUrl() {
        return baseUrl;
    }

    public String getNotifyUrl() {
        return notifyUrl;
    }

    public String getAdminToken() {
        return adminToken;
    }

    public int getPort() {
        return port;
    }

    /** 配置没填全就别让它带着半截配置上线。 */
    public void validate() {
        if (aid.isEmpty()) {
            throw new IllegalStateException("XORPAY_AID 没配置");
        }
        if (secret.isEmpty()) {
            throw new IllegalStateException("XORPAY_SECRET 没配置");
        }
        if (notifyUrl.isEmpty()) {
            throw new IllegalStateException("XORPAY_NOTIFY_URL 没配置（XorPay 要往这里 POST 支付结果）");
        }
    }

    private static String trim(String s) {
        return s == null ? "" : s.trim();
    }
}
