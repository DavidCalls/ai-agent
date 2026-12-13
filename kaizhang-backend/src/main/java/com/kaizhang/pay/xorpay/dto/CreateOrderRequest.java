package com.kaizhang.pay.xorpay.dto;

/**
 * 下单请求。
 *
 * <p>金额字段是 String，不是 BigDecimal 更不是 double——XorPay 收的就是 "50.00" 这种字符串。
 */
public class CreateOrderRequest {

    /** 商品名称。 */
    private String name;

    /** 支付方式：alipay（支付宝当面付）/ native / jsapi / cashier。 */
    private String payType = "alipay";

    /** 金额，如 "50.00"。 */
    private String price;

    /** 商户订单号，必须唯一。 */
    private String orderId;

    /** 用户标识（可选），回调原样带回。 */
    private String orderUid;

    /** 附加信息（可选），回调原样带回。 */
    private String more;

    /** 回调地址（可选，不填就用配置里的默认地址）。 */
    private String notifyUrl;

    /** 订单过期秒数（可选，默认 7200）。 */
    private Integer expire;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPayType() {
        return payType;
    }

    public void setPayType(String payType) {
        this.payType = payType;
    }

    public String getPrice() {
        return price;
    }

    public void setPrice(String price) {
        this.price = price;
    }

    public String getOrderId() {
        return orderId;
    }

    public void setOrderId(String orderId) {
        this.orderId = orderId;
    }

    public String getOrderUid() {
        return orderUid;
    }

    public void setOrderUid(String orderUid) {
        this.orderUid = orderUid;
    }

    public String getMore() {
        return more;
    }

    public void setMore(String more) {
        this.more = more;
    }

    public String getNotifyUrl() {
        return notifyUrl;
    }

    public void setNotifyUrl(String notifyUrl) {
        this.notifyUrl = notifyUrl;
    }

    public Integer getExpire() {
        return expire;
    }

    public void setExpire(Integer expire) {
        this.expire = expire;
    }
}
