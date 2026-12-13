package com.kaizhang.pay.service;

import java.util.LinkedHashMap;
import java.util.Map;

import com.kaizhang.pay.config.Config;
import com.kaizhang.pay.http.Json;
import com.kaizhang.pay.xorpay.Amount;
import com.kaizhang.pay.xorpay.XorpayGateway;
import com.kaizhang.pay.xorpay.XorpaySign;
import com.kaizhang.pay.xorpay.dto.CreateOrderRequest;
import com.kaizhang.pay.xorpay.dto.CreateOrderResult;

/**
 * 收款主流程：下单 → 回调 → （兜底）查单 → 退款。
 */
public class PayOrderService {

    private final XorpayGateway gateway;
    private final OrderStore store;
    private final PaidHandler paidHandler;
    private final Config config;

    public PayOrderService(XorpayGateway gateway, OrderStore store, PaidHandler paidHandler, Config config) {
        this.gateway = gateway;
        this.store = store;
        this.paidHandler = paidHandler;
        this.config = config;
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
            log("订单已存在，直接复用 order_id=" + orderId + " aoid=" + exist.getAoid()
                    + " 状态=" + exist.getState());
            return exist;
        }

        CreateOrderRequest request = new CreateOrderRequest();
        request.setName(name);
        request.setPayType("alipay");
        request.setPrice(Amount.normalize(price));
        request.setOrderId(orderId);
        request.setOrderUid(orderUid);
        request.setNotifyUrl(config.getNotifyUrl());

        CreateOrderResult result = gateway.createOrder(request);

        OrderRecord record = new OrderRecord(orderId, result.aoid(), name, result.price(), orderUid);
        record.setQr(result.qr());
        store.save(record);
        log("订单已创建 order_id=" + orderId + " aoid=" + result.aoid() + " price=" + result.price());
        return record;
    }

    /** 只读本地订单，不去打 XorPay。 */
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
     * <p>XorPay 要求：返回 HTTP 200 表示通知成功，否则会按 1/2/4/16/64/300 分钟重投 6 次。
     * 所以这里做三件事：验签、幂等、金额核对。
     *
     * @return 处理结果说明（只用于日志，接口固定返回 ok）
     */
    public String handleNotify(Map<String, String> form) {
        String aoid = form.get("aoid");
        String orderId = form.get("order_id");
        String payPrice = form.get("pay_price");
        String payTime = form.get("pay_time");
        String more = form.get("more");
        String detail = form.get("detail");
        String sign = form.get("sign");

        if (aoid == null || orderId == null || payPrice == null || payTime == null || sign == null) {
            log("回调字段不全，忽略：" + form.keySet());
            return "ignored: 字段不全";
        }

        String expect = XorpaySign.forNotify(aoid, orderId, payPrice, payTime, config.getSecret());
        // 只修剪「收到的签名」两头的空白（代理/网关偶尔会带一个换行进来）。
        // 参与计算的值一律用原样——重新格式化会直接改变签名。
        if (!XorpaySign.equals(expect, sign.trim())) {
            // 验签不过就不能发货。但仍返回 200：签名不对是重投也不会变好的错误，
            // 一直返回 400 只会让对方把我们这里刷满日志。真有问题去查日志。
            log("回调验签失败 order_id=" + orderId + " aoid=" + aoid + " 期望=" + expect + " 收到=" + sign);
            return "ignored: 验签失败";
        }

        OrderRecord record = store.find(orderId);
        if (record == null) {
            log("回调对应的订单不存在 order_id=" + orderId + "（可能是历史订单或错单），已忽略");
            return "ignored: 订单不存在";
        }

        if (!Amount.sameAmount(record.getPrice(), payPrice)) {
            log("回调金额对不上 order_id=" + orderId + " 下单=" + record.getPrice() + " 回调=" + payPrice);
            return "ignored: 金额不符";
        }

        Map<String, String> detailMap = parseDetail(detail);
        boolean firstTime = record.markPaid(payPrice, payTime,
                detailMap.get("transaction_id"), detailMap.get("bank_type"), detailMap.get("buyer"));

        if (firstTime) {
            log("订单已支付 order_id=" + orderId + " aoid=" + aoid
                    + " transaction_id=" + detailMap.get("transaction_id") + " more=" + more);
            try {
                paidHandler.onPaid(record, detailMap);
            } catch (Exception e) {
                // 发货失败不要吞：状态已经翻成 PAID，人工补一次即可（幂等由 PaidHandler 保证）
                log("订单 " + orderId + " 已支付，但业务动作执行失败，需要人工补一次：" + e);
            }
        } else {
            log("订单 " + orderId + " 的重复回调，已忽略（状态已是 " + record.getState() + "）");
        }
        return "ok";
    }

    // ─────────────────────────────────────────────── 查单

    /**
     * 兜底确认：主动去 XorPay 查一次订单状态并同步。
     *
     * <p>官方建议回调后再查一次确认——回调可能因为网络问题收不到。
     */
    public OrderRecord confirm(String orderId) {
        OrderRecord record = get(orderId);
        if (record.isPaid()) {
            return record;
        }

        Map<String, Object> node = record.getAoid() != null
                ? gateway.queryByAoid(record.getAoid())
                : gateway.queryByOrderId(orderId);
        String status = Json.str(node, "status");
        if ("success".equals(status) || "payed".equals(status)) {
            record.markPaid(record.getPrice(), null, null, null, null);
            log("查单确认已支付 order_id=" + orderId + " status=" + status);
        } else {
            log("查单确认尚未支付 order_id=" + orderId + " status=" + status);
        }
        return record;
    }

    // ─────────────────────────────────────────────── 退款

    /** 退款。金额传 "50.00" 这种字符串。 */
    public void refund(String orderId, String price) {
        OrderRecord record = get(orderId);
        gateway.refund(record.getAoid(), price);
        record.markRefunded();
        log("已退款 order_id=" + orderId + " price=" + price);
    }

    private Map<String, String> parseDetail(String detail) {
        if (detail == null || detail.isBlank()) {
            return Map.of();
        }
        try {
            Map<String, Object> parsed = Json.parseObject(detail);
            Map<String, String> flat = new LinkedHashMap<>();
            parsed.forEach((k, v) -> flat.put(k, v == null ? null : String.valueOf(v)));
            return flat;
        } catch (RuntimeException e) {
            log("detail 不是合法 JSON，原样留着：" + detail);
            return Map.of();
        }
    }

    /** 简单的日志出口（零依赖，用 JDK 自带的日志）。 */
    private static void log(String message) {
        System.out.println("[开张收款] " + message);
    }
}
