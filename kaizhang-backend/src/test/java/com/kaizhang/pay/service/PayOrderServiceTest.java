package com.kaizhang.pay.service;

import java.util.HashMap;
import java.util.Map;

import com.kaizhang.pay.config.Config;
import com.kaizhang.pay.xorpay.XorpayGateway;
import com.kaizhang.pay.xorpay.XorpaySign;
import com.kaizhang.pay.xorpay.dto.CreateOrderRequest;
import com.kaizhang.pay.xorpay.dto.CreateOrderResult;

import static com.kaizhang.pay.Assert.assertEquals;
import static com.kaizhang.pay.Assert.assertFalse;
import static com.kaizhang.pay.Assert.assertTrue;

/**
 * 回调的幂等性——这是接支付最容易出事的地方。
 *
 * <p>XorPay 收不到 HTTP 200 就会按 1/2/4/16/64/300 分钟重投 6 次，
 * 所以同一笔订单的回调会被处理很多遍，业务动作只能发一次货。
 */
public final class PayOrderServiceTest {

    private static final String SECRET = "secret-demo-0001";
    private static final String ORDER_ID = "202612130001";
    private static final String AOID = "dfa20e231xf64069a615ecfme0m27x26";
    private static final String PAY_PRICE = "50.00";
    private static final String PAY_TIME = "2026-12-13 00:00:00";

    private PayOrderServiceTest() {
    }

    public static void run() {
        marksPaid();
        isIdempotent();
        rejectsBadSignature();
        rejectsAmountMismatch();
        unknownOrder();
    }

    // ─────────────────────────────────────────────── 场景

    private static void marksPaid() {
        Fixture f = new Fixture();
        f.putOrder();

        f.service.handleNotify(f.callback(XorpaySign.forNotify(AOID, ORDER_ID, PAY_PRICE, PAY_TIME, SECRET)));

        assertTrue("回调后订单应该是 PAID", f.store.find(ORDER_ID).isPaid());
        assertEquals("发货只发生一次", 1, f.handler.calls);
    }

    private static void isIdempotent() {
        Fixture f = new Fixture();
        f.putOrder();
        String sign = XorpaySign.forNotify(AOID, ORDER_ID, PAY_PRICE, PAY_TIME, SECRET);

        f.service.handleNotify(f.callback(sign));
        f.service.handleNotify(f.callback(sign));
        f.service.handleNotify(f.callback(sign));

        assertTrue("回调后订单应该是 PAID", f.store.find(ORDER_ID).isPaid());
        assertEquals("重复回调不能重复发货", 1, f.handler.calls);
    }

    private static void rejectsBadSignature() {
        Fixture f = new Fixture();
        f.putOrder();

        f.service.handleNotify(f.callback("deadbeef"));

        assertFalse("验签失败不能发货", f.store.find(ORDER_ID).isPaid());
        assertEquals("验签失败不能发货", 0, f.handler.calls);
    }

    private static void rejectsAmountMismatch() {
        Fixture f = new Fixture();
        f.putOrder();
        String sign = XorpaySign.forNotify(AOID, ORDER_ID, "0.01", PAY_TIME, SECRET);

        f.service.handleNotify(f.callback(sign));

        assertFalse("金额对不上不能发货", f.store.find(ORDER_ID).isPaid());
        assertEquals("金额对不上不能发货", 0, f.handler.calls);
    }

    private static void unknownOrder() {
        Fixture f = new Fixture();
        // 签名是对的，但库里没有这笔订单
        String sign = XorpaySign.forNotify(AOID, ORDER_ID, PAY_PRICE, PAY_TIME, SECRET);

        String result = f.service.handleNotify(f.callback(sign));

        assertEquals("找不到订单时应被忽略", "ignored: 订单不存在", result);
        assertEquals("找不到订单不能发货", 0, f.handler.calls);
    }

    // ─────────────────────────────────────────────── 夹具

    private static final class Fixture {
        final InMemoryOrderStore store = new InMemoryOrderStore();
        final CountingPaidHandler handler = new CountingPaidHandler();
        final PayOrderService service;

        Fixture() {
            Config config = new Config("123456", SECRET, "https://xorpay.com",
                    "https://pay.example.com/api/pay/notify", "admin", 8080);
            service = new PayOrderService(new FakeGateway(), store, handler, config);
        }

        void putOrder() {
            OrderRecord record = new OrderRecord(ORDER_ID, AOID, "开张 · 标准版", PAY_PRICE, "a@b.com");
            record.setQr("https://qr.alipay.com/xxx");
            store.save(record);
        }

        Map<String, String> callback(String sign) {
            Map<String, String> form = new HashMap<>();
            form.put("aoid", AOID);
            form.put("order_id", ORDER_ID);
            form.put("pay_price", PAY_PRICE);
            form.put("pay_time", PAY_TIME);
            form.put("detail", "{\"transaction_id\":\"2026...\",\"bank_type\":\"ALIPAYACCOUNT\",\"buyer\":\"a@b.com\"}");
            form.put("sign", sign);
            return form;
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

    /** 不碰网络的假网关。 */
    private static final class FakeGateway implements XorpayGateway {

        @Override
        public CreateOrderResult createOrder(CreateOrderRequest request) {
            return new CreateOrderResult("fake-aoid", "https://qr.alipay.com/fake", 7200,
                    com.kaizhang.pay.xorpay.Amount.normalize(request.getPrice()));
        }

        @Override
        public Map<String, Object> queryByAoid(String aoid) {
            return Map.of("status", "new");
        }

        @Override
        public Map<String, Object> queryByOrderId(String orderId) {
            return Map.of("status", "new");
        }

        @Override
        public void refund(String aoid, String price) {
            // 测试里不做事
        }
    }
}
