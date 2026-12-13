package com.kaizhang.pay.api;

import java.util.LinkedHashMap;
import java.util.Map;

import com.kaizhang.pay.service.OrderRecord;

/**
 * 给前端看的订单视图。
 *
 * <p>注意：这里只有订单号、平台单号、二维码内容、金额、状态——<b>没有 app secret</b>，
 * 也没有任何能让人拿去自己签名的字段。
 */
public final class OrderView {

    private OrderView() {
    }

    public static Map<String, Object> of(OrderRecord record) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("orderId", record.getOrderId());
        body.put("aoid", record.getAoid());
        body.put("name", record.getName());
        body.put("price", record.getPrice());
        body.put("state", record.getState().name());
        body.put("qr", record.getQr());
        body.put("transactionId", record.getTransactionId());
        body.put("bankType", record.getBankType());
        body.put("paidTime", record.getPaidTime());
        return body;
    }
}
