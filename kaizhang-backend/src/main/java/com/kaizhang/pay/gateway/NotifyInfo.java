package com.kaizhang.pay.gateway;

import java.util.Map;

/**
 * 回调（异步通知）里的关键字段。
 *
 * @param orderId         商户订单号
 * @param amount          订单金额，平台传来的原始字符串
 * @param platformOrderId 平台侧单号（支付宝 trade_no / XorPay aoid）
 * @param transactionId   第三方流水号
 * @param paidTime        付款时间
 * @param buyer           买家标识
 * @param paid            是否付款成功（支付宝 TRADE_SUCCESS / TRADE_FINISHED 才算）
 * @param closed          是否交易关闭（支付宝 TRADE_CLOSED：超时未付、或全额退款）
 * @param detail          原始回调参数，发货时按需取用
 */
public record NotifyInfo(
        String orderId,
        String amount,
        String platformOrderId,
        String transactionId,
        String paidTime,
        String buyer,
        boolean paid,
        boolean closed,
        Map<String, String> detail) {
}
