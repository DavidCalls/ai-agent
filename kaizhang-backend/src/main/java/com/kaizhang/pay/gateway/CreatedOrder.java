package com.kaizhang.pay.gateway;

/**
 * 下单成功后的结果。
 *
 * @param platformOrderId 平台侧单号（支付宝 precreate 不返回 trade_no，这里放 out_trade_no）
 * @param qrCode          二维码内容：PC 端拿去渲染二维码，手机端可以直接跳它拉起支付宝 App
 * @param expiresIn       二维码有效期（秒）
 * @param amount          规整后的金额（两位小数字符串）
 */
public record CreatedOrder(String platformOrderId, String qrCode, int expiresIn, String amount) {
}
