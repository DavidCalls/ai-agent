package com.kaizhang.pay.xorpay;

import static com.kaizhang.pay.Assert.assertEquals;
import static com.kaizhang.pay.Assert.assertNotEquals;

/**
 * 签名算法的交叉验证。
 *
 * <p>期望值不是手算的，是用官方文档给的同一组参数在 Python 侧算出来的
 * （{@code hashlib.md5(''.join(parts).encode('utf8')).hexdigest().lower()}）。
 * 两边实现必须一致——签名的每个字对不上，订单就下不了。
 */
public final class XorpaySignTest {

    private XorpaySignTest() {
    }

    public static void run() {
        officialDocExample();
        createOrder();
        notifySign();
        refund();
        format();
        barcodeHasItsOwnOrder();
    }

    /** 官方文档里的示例参数。 */
    static void officialDocExample() {
        String sign = XorpaySign.forOrder(
                "内容订阅一年期", "native", "50.00", "102",
                "http://example.com/xorpay_notify",
                "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
        assertEquals("官方文档示例的签名", "56c3aec16f2237855648022771b36e76", sign);
    }

    static void createOrder() {
        String sign = XorpaySign.forOrder(
                "开张 · 标准版", "alipay", "50.00", "202612130001",
                "https://pay.example.com/api/pay/notify",
                "secret-demo-0001");
        assertEquals("统一下单的签名", "baad76d4618edc692bf054c0f8d72b29", sign);
    }

    static void notifySign() {
        String sign = XorpaySign.forNotify(
                "dfa20e231xf64069a615ecfme0m27x26", "202612130001",
                "50.00", "2026-12-13 00:00:00", "secret-demo-0001");
        assertEquals("回调验签", "495729606474866356c150b4969231be", sign);
    }

    static void refund() {
        assertEquals("退款签名", "c90370f29ddc4fa25a713d9ba9db4447",
                XorpaySign.forRefund("50.00", "secret-demo-0001"));
    }

    static void format() {
        String sign = XorpaySign.forRefund("0.01", "s");
        assertEquals("签名长度", 32, sign.length());
        assertEquals("签名必须小写", sign.toLowerCase(), sign);
    }

    static void barcodeHasItsOwnOrder() {
        String base = XorpaySign.forOrder("商品", "alipay_barcode", "1.00", "o1", "https://n", "s");
        String barcode = XorpaySign.forBarcode("商品", "alipay_barcode", "1.00", "o1", "https://n", "28xxxx", "s");
        assertNotEquals("条码签名要多带一个 barcode", base, barcode);
    }
}
