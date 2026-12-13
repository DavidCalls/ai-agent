package com.kaizhang.pay;

import com.kaizhang.pay.alipay.AlipayConfig;
import com.kaizhang.pay.alipay.AlipayGateway;
import com.kaizhang.pay.api.PayApi;
import com.kaizhang.pay.config.Config;
import com.kaizhang.pay.gateway.PaymentGateway;
import com.kaizhang.pay.http.HttpServerApp;
import com.kaizhang.pay.service.FileOrderStore;
import com.kaizhang.pay.service.InMemoryOrderStore;
import com.kaizhang.pay.service.OrderStore;
import com.kaizhang.pay.service.LoggingPaidHandler;
import com.kaizhang.pay.service.PayOrderService;
import com.kaizhang.pay.xorpay.XorpayClient;
import com.kaizhang.pay.xorpay.XorpayPaymentGateway;

/**
 * 开张 · 收款服务。
 *
 * <p>两种收款通道，用 {@code PAY_PROVIDER} 选：
 * <ul>
 *   <li>{@code alipay}——支付宝开放平台官方对接（当面付，RSA2 签名）；</li>
 *   <li>{@code xorpay}——聚合支付商（默认，兼容老配置）。</li>
 * </ul>
 *
 * <p>配置（环境变量）：
 * <pre>
 *   PAY_PROVIDER        alipay 或 xorpay，默认 xorpay
 *
 *   # 支付宝官方
 *   ALIPAY_APP_ID       开放平台应用 ID
 *   ALIPAY_PRIVATE_KEY  应用私钥（只在服务端）
 *   ALIPAY_PUBLIC_KEY   支付宝公钥（用来验签）
 *   ALIPAY_NOTIFY_URL   公网可达的回调地址
 *   ALIPAY_GATEWAY      网关地址，沙箱用 openapi-sandbox.dl.alipaydev.com
 *   ALIPAY_SELLER_ID    卖家支付宝用户 ID（可选，配了就强校验）
 *
 *   # XorPay
 *   XORPAY_AID          后台的 appid
 *   XORPAY_SECRET       后台的 app secret（只在服务端）
 *   XORPAY_NOTIFY_URL   公网可达的回调地址
 *   XORPAY_ADMIN_TOKEN  退款等管理接口的令牌（不配则退款接口关闭）
 *
 *   SERVER_PORT         监听端口，默认 8080
 * </pre>
 */
public final class Main {

    public static void main(String[] args) throws Exception {
        Config config = Config.fromEnv();
        String provider = System.getenv().getOrDefault("PAY_PROVIDER", "xorpay").trim().toLowerCase();
        boolean checkOnly = args.length > 0 && "--check".equals(args[0]);

        PaymentGateway gateway;
        if ("alipay".equals(provider)) {
            AlipayConfig alipayConfig = AlipayConfig.fromEnv();
            alipayConfig.validate();
            gateway = AlipayGateway.of(alipayConfig);
            if (checkOnly) {
                System.out.println("配置 OK：网关=alipay app_id=" + alipayConfig.getAppId()
                        + " 网关地址=" + alipayConfig.getGateway()
                        + " notify_url=" + alipayConfig.getNotifyUrl()
                        + " （私钥不打印）");
                return;
            }
        } else if ("xorpay".equals(provider)) {
            config.validate();
            gateway = new XorpayPaymentGateway(new XorpayClient(config), config);
            if (checkOnly) {
                System.out.println("配置 OK：网关=xorpay aid=" + config.getAid()
                        + " notify_url=" + config.getNotifyUrl()
                        + " （secret 不打印）");
                return;
            }
        } else {
            throw new IllegalStateException("PAY_PROVIDER 只能是 alipay 或 xorpay，当前是：" + provider);
        }

        PayOrderService service = new PayOrderService(
                gateway, orderStore(), new LoggingPaidHandler());
        PayApi api = new PayApi(service, config.getAdminToken());

        HttpServerApp app = new HttpServerApp(config.getPort(), api);
        Runtime.getRuntime().addShutdownHook(new Thread(app::stop));
        app.start();
        System.out.println("[开张收款] 收款网关：" + gateway.id());
    }

    /**
     * 订单存储：设了 {@code XORPAY_ORDER_DIR} 就落盘（生产用，容器重建不丢订单），
     * 否则用内存版（本地调试）。
     */
    private static OrderStore orderStore() {
        String dir = System.getenv("XORPAY_ORDER_DIR");
        if (dir == null || dir.isBlank()) {
            System.out.println("[开张收款] 未设置 XORPAY_ORDER_DIR，订单只存在内存里（重启即丢）");
            return new InMemoryOrderStore();
        }
        try {
            FileOrderStore store = new FileOrderStore(dir);
            System.out.println("[开张收款] 订单落盘目录：" + dir);
            return store;
        } catch (Exception e) {
            System.out.println("[开张收款] 订单目录不可用，退回内存存储：" + e);
            return new InMemoryOrderStore();
        }
    }
}
