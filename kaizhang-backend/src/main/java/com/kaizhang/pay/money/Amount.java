package com.kaizhang.pay.money;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * 金额：全程用字符串，不碰 double/float。
 *
 * <p>支付宝和 XorPay 要的都是 "50.00" 这种两位小数的字符串；
 * 写成 "50" 或 50.0 会被拒。这里做三件事：校验格式、补齐两位小数、拒绝负数和三位小数。
 */
public final class Amount {

    /** 价格格式：最多 9 位整数 + 最多 2 位小数。 */
    private static final String PATTERN = "^\\d{1,9}(\\.\\d{1,2})?$";

    private Amount() {
    }

    /**
     * 把用户传来的金额规整成 "50.00"。
     *
     * @param price 形如 "50"、"50.0"、"50.00"
     * @throws IllegalArgumentException 格式不对
     */
    public static String normalize(String price) {
        if (price == null || price.isBlank()) {
            throw new IllegalArgumentException("金额不能为空");
        }
        String trimmed = price.trim();
        if (!trimmed.matches(PATTERN)) {
            throw new IllegalArgumentException(
                    "金额格式不对：" + price + "（只接受正数，最多两位小数，例如 \"50.00\"）");
        }
        return new BigDecimal(trimmed).setScale(2, RoundingMode.UNNECESSARY).toPlainString();
    }

    /** 两笔金额是否相等（按分比，不受字符串写法影响）。 */
    public static boolean sameAmount(String a, String b) {
        try {
            return new BigDecimal(normalize(a)).compareTo(new BigDecimal(normalize(b))) == 0;
        } catch (IllegalArgumentException e) {
            return false;
        }
    }
}
