package com.kaizhang.pay.xorpay;

import java.util.LinkedHashMap;
import java.util.Map;

import com.kaizhang.pay.config.Config;
import com.kaizhang.pay.gateway.CreateOrderCommand;
import com.kaizhang.pay.gateway.CreatedOrder;
import com.kaizhang.pay.gateway.NotifyInfo;
import com.kaizhang.pay.gateway.PayState;
import com.kaizhang.pay.gateway.PaymentGateway;
import com.kaizhang.pay.http.Json;
import com.kaizhang.pay.money.Amount;
import com.kaizhang.pay.xorpay.dto.CreateOrderRequest;
import com.kaizhang.pay.xorpay.dto.CreateOrderResult;

/**
 * 把 XorPay 包装成统一网关契约。
 *
 * <p>有了它，业务层就不用知道「现在对接的是聚合支付商还是支付宝官方」，
 * 加支付宝官方只是多一个实现而已（见 {@code AlipayGateway}）。
 */
public class XorpayPaymentGateway implements PaymentGateway {

    private final XorpayGateway gateway;
    private final Config config;

    public XorpayPaymentGateway(XorpayGateway gateway, Config config) {
        this.gateway = gateway;
        this.config = config;
    }

    @Override
    public String id() {
        return "xorpay";
    }

    @Override
    public String notifyUrl() {
        return config.getNotifyUrl();
    }

    @Override
    public String notifyAckBody() {
        return "ok";
    }

    @Override
    public CreatedOrder createOrder(CreateOrderCommand command) {
        CreateOrderRequest request = new CreateOrderRequest();
        request.setName(command.subject());
        request.setPayType("alipay");
        request.setPrice(Amount.normalize(command.amount()));
        request.setOrderId(command.orderId());
        request.setOrderUid(command.buyerId());
        request.setNotifyUrl(config.getNotifyUrl());

        CreateOrderResult result = gateway.createOrder(request);
        return new CreatedOrder(result.aoid(), result.qr(), result.expiresIn(), result.price());
    }

    @Override
    public PayState query(String orderId, String platformOrderId) {
        Map<String, Object> node = platformOrderId == null || platformOrderId.isBlank()
                ? gateway.queryByOrderId(orderId)
                : gateway.queryByAoid(platformOrderId);
        return toPayState(Json.str(node, "status"));
    }

    @Override
    public boolean verifyNotify(Map<String, String> form) {
        String aoid = form.get("aoid");
        String orderId = form.get("order_id");
        String payPrice = form.get("pay_price");
        String payTime = form.get("pay_time");
        String sign = form.get("sign");
        if (aoid == null || orderId == null || payPrice == null || payTime == null || sign == null) {
            return false;
        }
        String expect = XorpaySign.forNotify(aoid, orderId, payPrice, payTime, config.getSecret());
        return XorpaySign.equals(expect, sign);
    }

    @Override
    public NotifyInfo parseNotify(Map<String, String> form) {
        String orderId = form.get("order_id");
        String payPrice = form.get("pay_price");
        if (orderId == null || payPrice == null) {
            return null;
        }
        Map<String, String> detail = parseDetail(form.get("detail"));
        return new NotifyInfo(
                orderId,
                payPrice,
                form.get("aoid"),
                detail.get("transaction_id"),
                form.get("pay_time"),
                detail.get("buyer"),
                true,
                false,
                detail);
    }

    @Override
    public void refund(String orderId, String platformOrderId, String amount) {
        if (platformOrderId == null || platformOrderId.isBlank()) {
            throw new IllegalArgumentException("XorPay 退款要用平台订单号 aoid，这笔订单没查到 aoid");
        }
        gateway.refund(platformOrderId, Amount.normalize(amount));
    }

    private static Map<String, String> parseDetail(String detail) {
        if (detail == null || detail.isBlank()) {
            return Map.of();
        }
        try {
            Map<String, Object> parsed = Json.parseObject(detail);
            Map<String, String> flat = new LinkedHashMap<>();
            parsed.forEach((k, v) -> flat.put(k, v == null ? null : String.valueOf(v)));
            return flat;
        } catch (RuntimeException e) {
            return Map.of();
        }
    }

    private static PayState toPayState(String status) {
        if (status == null) {
            return PayState.UNKNOWN;
        }
        return switch (status.toLowerCase()) {
            case "success", "payed", "paid" -> PayState.PAID;
            case "new", "pay", "paying", "wait" -> PayState.UNPAID;
            case "close", "closed", "cancel", "cancelled" -> PayState.CLOSED;
            default -> PayState.UNKNOWN;
        };
    }
}
