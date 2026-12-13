package com.kaizhang.pay.service;

import java.util.Map;

import com.kaizhang.pay.config.Config;
import com.kaizhang.pay.gateway.CreateOrderCommand;
import com.kaizhang.pay.gateway.CreatedOrder;
import com.kaizhang.pay.gateway.NotifyInfo;
import com.kaizhang.pay.gateway.PayState;
import com.kaizhang.pay.gateway.PaymentGateway;
import com.kaizhang.pay.money.Amount;
import com.kaizhang.pay.xorpay.XorpayGateway;
import com.kaizhang.pay.xorpay.XorpayPaymentGateway;

/**
 * 收款主流程：下单 → 回调 → （兜底）查单 → 退款。
 *
 * <p>这一层只认 {@link PaymentGateway}：接聚合支付商还是接支付宝官方，
 * 字段名、验签方式、状态码全都不一样，但流程是一样的，所以差异都关在网关实现里。
 */
public class PayOrderService {

    private final PaymentGateway gateway;
    private final OrderStore store;
    private final PaidHandler paidHandler;

    public PayOrderService(PaymentGateway gateway, OrderStore store, PaidHandler paidHandler) {
        this.gateway = gateway;
        this.store = store;
        this.paidHandler = paidHandler;
    }

    /** 老写法：直接塞一个 XorPay 网关进来，外面自动套一层适配。 */
    public PayOrderService(XorpayGateway gateway, OrderStore store, PaidHandler paidHandler, Config config) {
        this(new XorpayPaymentGateway(gateway, config), store, paidHandler);
    }

    /** 用的哪个网关（"alipay" / "xorpay"）。 */
    public String provider() {
        return gateway.id();
    }

    /** 收到异步通知后必须原样返回的响应体（支付宝要 "success"）。 */
    public String notifyAckBody() {
        return gateway.notifyAckBody();
    }

    // ─────────────────────────────────────────────── 下单

    /**
     * 创建订单（PC 网页生成二维码，用户支付宝扫）。
     *
     * <p>同一个 order_id 重复调用不会重复下单：已存在的直接返回原订单，
     * 避免用户连点两次付两笔钱。
     */
    public OrderRecord create(String name, String price, String orderId, String orderUid) {
        OrderRecord exist = store.find(orderId);
        if (exist != null) {
            log("订单已存在，直接复用 order_id=" + orderId + " 平台单号=" + exist.getAoid()
                    + " 状态=" + exist.getState());
            return exist;
        }

        CreatedOrder created = gateway.createOrder(
                new CreateOrderCommand(orderId, name, Amount.normalize(price), orderUid));

        OrderRecord record = new OrderRecord(orderId, created.platformOrderId(), name,
                created.amount(), orderUid);
        record.setQr(created.qrCode());
        store.save(record);
        log("订单已创建 order_id=" + orderId + " 平台单号=" + created.platformOrderId()
                + " price=" + created.amount() + " 网关=" + gateway.id());
        return record;
    }

    /** 只读本地订单，不去打网关。 */
    public OrderRecord get(String orderId) {
        OrderRecord record = store.find(orderId);
        if (record == null) {
            throw new IllegalArgumentException("订单不存在：" + orderId);
        }
        return record;
    }

    // ─────────────────────────────────────────────── 回调

    /**
     * 处理支付回调。
     *
     * <p>无论网关是谁，顺序都是固定的：<b>验签 → 幂等 → 金额核对</b>。
     * 顺序反了就会「先发货再发现是假通知」。
     *
     * <p>支付宝收不到 HTTP 200 会按 4m/10m/10m/1h/2h/6h/15h 重投 8 次，
     * 所以同一笔订单的回调会被处理很多遍。
     *
     * @return 处理结果说明（只用于日志，接口固定返回网关要求的响应体）
     */
    public String handleNotify(Map<String, String> form) {
        if (!gateway.verifyNotify(form)) {
            // 验签不过就不能发货。但仍返回 200：签名不对是重投也不会变好的错误，
            // 一直返回 400 只会让对方把我们这里刷满日志。真有问题去查日志。
            log("回调验签失败，已忽略（字段：" + form.keySet() + "）");
            return "ignored: 验签失败";
        }

        NotifyInfo info = gateway.parseNotify(form);
        if (info == null || info.orderId() == null || info.amount() == null) {
            log("回调字段不全，忽略：" + form.keySet());
            return "ignored: 字段不全";
        }

        if (info.closed()) {
            OrderRecord closed = store.find(info.orderId());
            if (closed != null && closed.markClosed()) {
                log("交易已关闭 order_id=" + info.orderId() + "（超时未付或全额退款）");
            }
            return "ignored: 交易已关闭";
        }

        if (!info.paid()) {
            log("交易状态不是支付成功 order_id=" + info.orderId() + "，已忽略");
            return "ignored: 交易未支付";
        }

        OrderRecord record = store.find(info.orderId());
        if (record == null) {
            log("回调对应的订单不存在 order_id=" + info.orderId() + "（可能是历史订单或错单），已忽略");
            return "ignored: 订单不存在";
        }

        if (!Amount.sameAmount(record.getPrice(), info.amount())) {
            log("回调金额对不上 order_id=" + info.orderId()
                    + " 下单=" + record.getPrice() + " 回调=" + info.amount());
            return "ignored: 金额不符";
        }

        boolean firstTime = record.markPaid(info.amount(), info.paidTime(),
                info.transactionId(), info.detail().get("bank_type"), info.buyer());
        record.attachPlatformOrderId(info.platformOrderId());

        if (firstTime) {
            log("订单已支付 order_id=" + info.orderId() + " 交易号=" + info.transactionId()
                    + " 网关=" + gateway.id());
            try {
                paidHandler.onPaid(record, info.detail());
            } catch (Exception e) {
                // 发货失败不要吞：状态已经翻成 PAID，人工补一次即可（幂等由 PaidHandler 保证）
                log("订单 " + info.orderId() + " 已支付，但业务动作执行失败，需要人工补一次：" + e);
            }
        } else {
            log("订单 " + info.orderId() + " 的重复回调，已忽略（状态已是 " + record.getState() + "）");
        }
        return "ok";
    }

    // ─────────────────────────────────────────────── 查单

    /**
     * 兜底确认：主动去网关查一次订单状态并同步。
     *
     * <p>官方建议回调后再查一次确认——回调可能因为网络问题收不到。
     */
    public OrderRecord confirm(String orderId) {
        OrderRecord record = get(orderId);
        if (record.isPaid()) {
            return record;
        }

        PayState state = gateway.query(orderId, record.getAoid());
        if (state == PayState.PAID) {
            record.markPaid(record.getPrice(), null, record.getTransactionId(), null, null);
            log("查单确认已支付 order_id=" + orderId + " 状态=" + state);
        } else {
            log("查单确认尚未支付 order_id=" + orderId + " 状态=" + state);
        }
        return record;
    }

    // ─────────────────────────────────────────────── 退款 / 关单

    /** 退款。金额传 "50.00" 这种字符串。 */
    public void refund(String orderId, String price) {
        OrderRecord record = get(orderId);
        gateway.refund(orderId, record.getAoid(), Amount.normalize(price));
        record.markRefunded();
        log("已退款 order_id=" + orderId + " price=" + price);
    }

    /** 关单：用户没付就放弃这单。 */
    public void close(String orderId) {
        OrderRecord record = get(orderId);
        gateway.close(orderId, record.getAoid());
        record.markClosed();
        log("已关单 order_id=" + orderId);
    }

    /** 简单的日志出口（零依赖，用 JDK 自带的日志）。 */
    private static void log(String message) {
        System.out.println("[开张收款] " + message);
    }
}
