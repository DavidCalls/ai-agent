package com.kaizhang.pay.gateway;

import java.util.Map;

/**
 * 支付网关的统一契约。
 *
 * <p>业务层只认这个接口，不认「支付宝」也不认「XorPay」：
 * 下单、验签、查单、退款这四件事，各家字段名不一样，差异全关在实现里。
 *
 * <p>换句话说：接支付宝官方 = 多一个 {@code AlipayGateway} 实现，
 * 业务代码一行不用改。
 */
public interface PaymentGateway {

    /** 网关标识（"alipay" / "xorpay"），只用于日志和排查。 */
    String id();

    /** 支付结果异步通知地址——下单时带给平台，平台付完钱往这里 POST。 */
    String notifyUrl();

    /**
     * 收到通知后必须原样返回的响应体。
     *
     * <p>支付宝要求返回 {@code success}（7 个字符，多一个空格都会被判失败然后重投）；
     * XorPay 只看 HTTP 状态码，返回 {@code ok}。
     */
    String notifyAckBody();

    /** 下单，返回二维码内容。 */
    CreatedOrder createOrder(CreateOrderCommand command);

    /**
     * 查单（兜底确认用：回调可能因为网络问题收不到）。
     *
     * @param orderId         商户订单号
     * @param platformOrderId 平台侧单号（支付宝 trade_no / XorPay aoid），没有就传 null
     */
    PayState query(String orderId, String platformOrderId);

    /**
     * 验签回调。返回 false 一律不发货。
     *
     * @param form 已经 URLDecode 过的回调参数
     */
    boolean verifyNotify(Map<String, String> form);

    /**
     * 解析回调内容（验签通过之后才调）。
     *
     * @return 回调里的关键字段；字段不全时返回 null
     */
    NotifyInfo parseNotify(Map<String, String> form);

    /**
     * 退款。
     *
     * @param orderId         商户订单号
     * @param platformOrderId 平台侧单号，没有就传 null
     * @param amount         退款金额，两位小数字符串
     */
    void refund(String orderId, String platformOrderId, String amount);

    /**
     * 关单（用户没付就放弃）。不支持的网关会抛异常。
     *
     * @param orderId         商户订单号
     * @param platformOrderId 平台侧单号，没有就传 null
     */
    default void close(String orderId, String platformOrderId) {
        throw new UnsupportedOperationException(id() + " 不支持关单");
    }
}
