package com.kaizhang.pay.xorpay.dto;

/**
 * 下单成功的结果。
 *
 * @param aoid       XorPay 平台订单号（后续查单、退款都用它）
 * @param qr         支付二维码内容；PC 端拿去渲染二维码，手机端可以直接跳它拉起支付宝 App
 * @param expiresIn  订单过期秒数
 * @param price      规整后的金额（两位小数字符串）
 */
public record CreateOrderResult(String aoid, String qr, int expiresIn, String price) {
}
