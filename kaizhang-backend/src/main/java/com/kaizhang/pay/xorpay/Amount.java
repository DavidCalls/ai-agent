package com.kaizhang.pay.xorpay;

/**
 * 金额工具（XorPay 侧的历史入口）。
 *
 * <p>实现搬到了 {@link com.kaizhang.pay.money.Amount}——那是跟平台无关的位置，
 * 支付宝那边也要用。这里只做转发，老代码不用改。
 *
 * @deprecated 用 {@link com.kaizhang.pay.money.Amount}
 */
@Deprecated
public final class Amount {

    private Amount() {
    }

    /** 把用户传来的金额规整成 "50.00"。 */
    public static String normalize(String price) {
        return com.kaizhang.pay.money.Amount.normalize(price);
    }

    /** 两笔金额是否相等（按分比，不受字符串写法影响）。 */
    public static boolean sameAmount(String a, String b) {
        return com.kaizhang.pay.money.Amount.sameAmount(a, b);
    }
}
