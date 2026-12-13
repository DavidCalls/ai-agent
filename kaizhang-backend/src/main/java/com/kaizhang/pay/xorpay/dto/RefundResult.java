package com.kaizhang.pay.xorpay.dto;

/**
 * 退款结果。
 *
 * @param aoid  XorPay 平台订单号
 * @param price 实际退款金额
 */
public record RefundResult(String aoid, String price) {
}
