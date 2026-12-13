package com.kaizhang.pay.alipay;

import java.util.LinkedHashMap;
import java.util.Map;

import com.kaizhang.pay.gateway.CreatedOrder;
import com.kaizhang.pay.gateway.CreateOrderCommand;
import com.kaizhang.pay.gateway.NotifyInfo;
import com.kaizhang.pay.service.InMemoryOrderStore;
import com.kaizhang.pay.service.OrderRecord;
import com.kaizhang.pay.service.OrderStore;
import com.kaizhang.pay.service.PaidHandler;
import com.kaizhang.pay.service.PayOrderService;

import static com.kaizhang.pay.Assert.assertEquals;
import static com.kaizhang.pay.Assert.assertFalse;
import static com.kaizhang.pay.Assert.assertTrue;

/**
 * 支付宝回调的验签、解析和幂等。
 *
 * <p>回调是整条链路里最容易出事的一环：验签错了会白发货，金额没核对会亏钱，
 * 幂等没做好会发两次货。这里把三条都测上。
 */
public final class AlipayGatewayTest {

    private static final String APP_ID = "2021000000000000";
    private static final String SELLER_ID = "2088102146225135";
    private static final String ORDER_ID = "202612130001";
    private static final String TRADE_NO = "20213112011001004330000121536";

    private AlipayGatewayTest() {
    }

    public static void run() {
        verifiesNotify();
        rejectsWrongAppId();
        rejectsWrongSeller();
        rejectsTamperedAmount();
        parsesTradeSuccess();
        parsesTradeClosed();
        serviceMarksPaidOnce();
        serviceRejectsAmountMismatch();
        serviceIgnoresClosedTrade();
    }

    // ─────────────────────────────────────────────── 验签

    private static void verifiesNotify() {
        AlipayGateway gateway = gateway();
        assertTrue("合法通知要验得过", gateway.verifyNotify(notify("TRADE_SUCCESS", "50.00")));
    }

    private static void rejectsWrongAppId() {
        AlipayGateway gateway = gateway();
        Map<String, String> form = notify("TRADE_SUCCESS", "50.00");
        form.put("app_id", "2021999999999999");
        resign(form);
        assertFalse("app_id 不是我们的不能收", gateway.verifyNotify(form));
    }

    private static void rejectsWrongSeller() {
        AlipayGateway gateway = gateway();
        Map<String, String> form = notify("TRADE_SUCCESS", "50.00");
        form.put("seller_id", "2088102146225999");
        resign(form);
        assertFalse("seller_id 不是我们的不能收", gateway.verifyNotify(form));
    }

    private static void rejectsTamperedAmount() {
        AlipayGateway gateway = gateway();
        Map<String, String> form = notify("TRADE_SUCCESS", "50.00");
        form.put("total_amount", "0.01");
        // 金额被改了，签名没跟着改
        assertFalse("金额被改过不能收", gateway.verifyNotify(form));
    }

    // ─────────────────────────────────────────────── 解析

    private static void parsesTradeSuccess() {
        AlipayGateway gateway = gateway();
        NotifyInfo info = gateway.parseNotify(notify("TRADE_SUCCESS", "50.00"));
        assertEquals("订单号", ORDER_ID, info.orderId());
        assertEquals("金额", "50.00", info.amount());
        assertEquals("支付宝交易号", TRADE_NO, info.transactionId());
        assertTrue("TRADE_SUCCESS 算付款成功", info.paid());
        assertFalse("不是关闭", info.closed());
    }

    private static void parsesTradeClosed() {
        AlipayGateway gateway = gateway();
        NotifyInfo info = gateway.parseNotify(notify("TRADE_CLOSED", "50.00"));
        assertFalse("TRADE_CLOSED 不算付款成功", info.paid());
        assertTrue("TRADE_CLOSED 是关闭", info.closed());
    }

    // ─────────────────────────────────────────────── 业务链路

    private static void serviceMarksPaidOnce() {
        Fixture f = new Fixture();
        f.service.create("开张 · 标准版", "50.00", ORDER_ID, "a@b.com");

        Map<String, String> form = notify("TRADE_SUCCESS", "50.00");
        f.service.handleNotify(form);
        f.service.handleNotify(form);
        f.service.handleNotify(form);

        assertTrue("订单要变成 PAID", f.store.find(ORDER_ID).isPaid());
        assertEquals("重复通知只能发一次货", 1, f.handler.calls);
    }

    private static void serviceRejectsAmountMismatch() {
        Fixture f = new Fixture();
        f.service.create("开张 · 标准版", "50.00", ORDER_ID, "a@b.com");

        // 签名是对的，但金额对不上——这种情况绝不能发货
        f.service.handleNotify(notify("TRADE_SUCCESS", "0.01"));

        assertFalse("金额不符不能发货", f.store.find(ORDER_ID).isPaid());
        assertEquals("金额不符不能发货", 0, f.handler.calls);
    }

    private static void serviceIgnoresClosedTrade() {
        Fixture f = new Fixture();
        f.service.create("开张 · 标准版", "50.00", ORDER_ID, "a@b.com");

        f.service.handleNotify(notify("TRADE_CLOSED", "50.00"));

        assertFalse("交易关闭不能发货", f.store.find(ORDER_ID).isPaid());
        assertEquals("交易关闭不能发货", 0, f.handler.calls);
        assertEquals("订单状态应该是 CLOSED", "CLOSED", f.store.find(ORDER_ID).getState().name());
    }

    // ─────────────────────────────────────────────── 夹具

    private static AlipayConfig config() {
        return new AlipayConfig(APP_ID,
                AlipaySignTest.PRIVATE_KEY_PKCS8,
                AlipaySignTest.PUBLIC_KEY,
                AlipayConfig.GATEWAY_SANDBOX,
                "https://pay.example.com/api/pay/notify",
                SELLER_ID,
                "FACE_TO_FACE_PAYMENT",
                null,
                "RSA2",
                20);
    }

    private static AlipayGateway gateway() {
        AlipayConfig config = config();
        return new AlipayGateway(config, new AlipayClient(config, AlipayKeys.of(
                config.getPrivateKey(), config.getPublicKey())),
                AlipayKeys.of(config.getPrivateKey(), config.getPublicKey()));
    }

    /** 一份格式完整的支付宝通知（已经签好名）。 */
    private static Map<String, String> notify(String tradeStatus, String totalAmount) {
        Map<String, String> form = new LinkedHashMap<>();
        form.put("notify_time", "2026-12-13 12:00:00");
        form.put("notify_type", "trade_status_sync");
        form.put("notify_id", "ac05099524730693a8b330c5ecf72da9786");
        form.put("sign_type", "RSA2");
        form.put("charset", "utf-8");
        form.put("version", "1.0");
        form.put("trade_no", TRADE_NO);
        form.put("app_id", APP_ID);
        form.put("out_trade_no", ORDER_ID);
        form.put("trade_status", tradeStatus);
        form.put("total_amount", totalAmount);
        form.put("seller_id", SELLER_ID);
        form.put("buyer_id", "2088101117955611");
        form.put("gmt_payment", "2026-12-13 12:00:01");
        resign(form);
        return form;
    }

    /** 改过内容之后重新签名（模拟「签名没错、但内容不是我们要的」）。 */
    private static void resign(Map<String, String> form) {
        AlipayKeys keys = AlipayKeys.of(AlipaySignTest.PRIVATE_KEY_PKCS8, AlipaySignTest.PUBLIC_KEY);
        form.remove("sign");
        form.put("sign", keys.sign(AlipaySign.contentForNotify(form)));
    }

    private static final class Fixture {
        final OrderStore store = new InMemoryOrderStore();
        final CountingPaidHandler handler = new CountingPaidHandler();
        final PayOrderService service;

        Fixture() {
            AlipayConfig config = config();
            AlipayKeys keys = AlipayKeys.of(config.getPrivateKey(), config.getPublicKey());
            // 下单不碰网络：只测回调链路，码是假的
            AlipayGateway gateway = new AlipayGateway(config, new AlipayClient(config, keys), keys) {
                @Override
                public CreatedOrder createOrder(CreateOrderCommand command) {
                    return new CreatedOrder(command.orderId(), "https://qr.alipay.com/fake", 7200,
                            com.kaizhang.pay.money.Amount.normalize(command.amount()));
                }
            };
            service = new PayOrderService(gateway, store, handler);
        }
    }

    /** 记录发货次数的假处理器。 */
    private static final class CountingPaidHandler implements PaidHandler {
        int calls;

        @Override
        public void onPaid(OrderRecord order, Map<String, String> detail) {
            calls++;
        }
    }
}
