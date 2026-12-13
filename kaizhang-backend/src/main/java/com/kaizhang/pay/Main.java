package com.kaizhang.pay;

import com.kaizhang.pay.api.PayApi;
import com.kaizhang.pay.config.Config;
import com.kaizhang.pay.http.HttpServerApp;
import com.kaizhang.pay.service.InMemoryOrderStore;
import com.kaizhang.pay.service.LoggingPaidHandler;
import com.kaizhang.pay.service.PayOrderService;
import com.kaizhang.pay.xorpay.XorpayClient;

/**
 * 开张 · 收款服务。
 *
 * <p>目前只做一件事：XorPay 支付宝当面付（PC 网页生成二维码，用户支付宝扫）。
 *
 * <p>配置（环境变量）：
 * <pre>
 *   XORPAY_AID         后台的 appid
 *   XORPAY_SECRET      后台的 app secret（只在服务端）
 *   XORPAY_NOTIFY_URL  公网可达的回调地址
 *   XORPAY_ADMIN_TOKEN 退款等管理接口的令牌（不配则退款接口关闭）
 *   SERVER_PORT        监听端口，默认 8080
 * </pre>
 */
public final class Main {

    public static void main(String[] args) throws Exception {
        Config config = Config.fromEnv();
        if (args.length > 0 && "--check".equals(args[0])) {
            // 只检查配置，不启动服务
            config.validate();
            System.out.println("配置 OK：aid=" + config.getAid()
                    + " notify_url=" + config.getNotifyUrl()
                    + " （secret 不打印）");
            return;
        }

        XorpayClient client = new XorpayClient(config);
        PayOrderService service = new PayOrderService(
                client, new InMemoryOrderStore(), new LoggingPaidHandler(), config);
        PayApi api = new PayApi(service, config.getAdminToken());

        HttpServerApp app = new HttpServerApp(config.getPort(), api);
        Runtime.getRuntime().addShutdownHook(new Thread(app::stop));
        app.start();
    }
}
