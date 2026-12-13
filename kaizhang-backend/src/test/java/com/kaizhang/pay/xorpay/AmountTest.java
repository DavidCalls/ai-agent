package com.kaizhang.pay.xorpay;

import static com.kaizhang.pay.Assert.assertEquals;
import static com.kaizhang.pay.Assert.assertFalse;
import static com.kaizhang.pay.Assert.assertTrue;
import static com.kaizhang.pay.Assert.assertThrows;

public final class AmountTest {

    private AmountTest() {
    }

    public static void run() {
        padsToTwoDecimals();
        rejectsBadInput();
        comparesByValue();
    }

    static void padsToTwoDecimals() {
        assertEquals("补齐两位小数", "50.00", Amount.normalize("50"));
        assertEquals("补齐两位小数", "50.00", Amount.normalize("50.0"));
        assertEquals("补齐两位小数", "50.00", Amount.normalize("50.00"));
        assertEquals("补齐两位小数", "0.01", Amount.normalize("0.01"));
    }

    static void rejectsBadInput() {
        assertThrows("负数要拒掉", () -> Amount.normalize("-1"));
        assertThrows("三位小数要拒掉", () -> Amount.normalize("50.001"));
        assertThrows("非数字要拒掉", () -> Amount.normalize("abc"));
        assertThrows("空串要拒掉", () -> Amount.normalize(""));
        assertThrows("null 要拒掉", () -> Amount.normalize(null));
    }

    static void comparesByValue() {
        assertTrue("50 和 50.00 是一回事", Amount.sameAmount("50", "50.00"));
        assertTrue("50.00 和 50.0 是一回事", Amount.sameAmount("50.00", "50.0"));
        assertFalse("50.00 和 50.01 不是一回事", Amount.sameAmount("50.00", "50.01"));
    }
}
