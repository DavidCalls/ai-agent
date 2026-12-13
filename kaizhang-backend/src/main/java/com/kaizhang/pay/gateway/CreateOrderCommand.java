package com.kaizhang.pay.gateway;

/**
 * 下单命令（跟平台无关）。
 *
 * @param orderId 商户订单号，必须唯一
 * @param subject 订单标题（支付宝 subject / XorPay name）
 * @param amount  金额，两位小数字符串（"50.00"）
 * @param buyerId 买家标识，可空
 */
public record CreateOrderCommand(String orderId, String subject, String amount, String buyerId) {
}
