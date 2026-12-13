package com.kaizhang.pay.xorpay;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

/**
 * XorPay 签名算法。
 *
 * <p>规则（来自官方文档，别自己发挥）：
 * <ul>
 *   <li>参数的「值」按固定顺序纯字符串拼接——不含参数名、不含 "+" 号、不做 URL 编码；</li>
 *   <li>末尾拼 app secret；</li>
 *   <li>UTF-8 编码 → MD5 → 32 位小写十六进制。</li>
 * </ul>
 *
 * <p>各接口的拼接顺序不一样，千万别混用：
 * <pre>
 *   统一下单/收银台 : name + pay_type + price + order_id + notify_url + secret
 *   条码支付       : name + pay_type + price + order_id + notify_url + barcode + secret
 *   订单查询 query2: order_id + secret
 *   退款           : price + secret
 *   回调验签       : aoid + order_id + pay_price + pay_time + secret
 * </pre>
 */
public final class XorpaySign {

    private XorpaySign() {
    }

    /** 通用：把若干段按顺序拼起来做 MD5（小写）。 */
    public static String md5(String... parts) {
        String joined = String.join("", parts);
        try {
            MessageDigest md = MessageDigest.getInstance("MD5");
            byte[] digest = md.digest(joined.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(32);
            for (byte b : digest) {
                sb.append(Character.forDigit((b >> 4) & 0xF, 16));
                sb.append(Character.forDigit(b & 0xF, 16));
            }
            return sb.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("JVM 里没有 MD5，这不可能发生", e);
        }
    }

    /** 统一下单 / 收银台。 */
    public static String forOrder(String name, String payType, String price,
                                  String orderId, String notifyUrl, String secret) {
        return md5(name, payType, price, orderId, notifyUrl, secret);
    }

    /** 条码支付（多一个 barcode 参与签名）。 */
    public static String forBarcode(String name, String payType, String price,
                                    String orderId, String notifyUrl, String barcode, String secret) {
        return md5(name, payType, price, orderId, notifyUrl, barcode, secret);
    }

    /** 订单查询（按商户订单号）。 */
    public static String forQuery(String orderId, String secret) {
        return md5(orderId, secret);
    }

    /** 退款。 */
    public static String forRefund(String price, String secret) {
        return md5(price, secret);
    }

    /**
     * 回调验签。
     *
     * <p>注意 payPrice / payTime 必须用「回调里传来的原始字符串」参与签名，
     * 重新格式化（比如把 50.0 变成 50.00）会导致验签失败。
     */
    public static String forNotify(String aoid, String orderId, String payPrice,
                                   String payTime, String secret) {
        return md5(aoid, orderId, payPrice, payTime, secret);
    }

    /** 定长比较，避免时序侧信道。 */
    public static boolean equals(String a, String b) {
        if (a == null || b == null) {
            return false;
        }
        return MessageDigest.isEqual(a.getBytes(StandardCharsets.UTF_8),
                                     b.getBytes(StandardCharsets.UTF_8));
    }
}
