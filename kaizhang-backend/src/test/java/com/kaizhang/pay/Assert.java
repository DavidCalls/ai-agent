package com.kaizhang.pay;

/**
 * 极简断言（这台机器上 Maven 拉不到 JUnit，所以自带一个）。
 */
public final class Assert {

    private Assert() {
    }

    public static void assertEquals(String what, Object expected, Object actual) {
        if (expected == null ? actual != null : !expected.equals(actual)) {
            throw new AssertionError(what + "：期望 " + expected + "，实际 " + actual);
        }
    }

    public static void assertTrue(String what, boolean condition) {
        if (!condition) {
            throw new AssertionError(what + "：期望为真");
        }
    }

    public static void assertFalse(String what, boolean condition) {
        if (condition) {
            throw new AssertionError(what + "：期望为假");
        }
    }

    public static void assertNotEquals(String what, Object unexpected, Object actual) {
        if (unexpected == null ? actual == null : unexpected.equals(actual)) {
            throw new AssertionError(what + "：不该等于 " + unexpected);
        }
    }

    public static void assertThrows(String what, Runnable action) {
        try {
            action.run();
        } catch (RuntimeException e) {
            return;
        }
        throw new AssertionError(what + "：期望抛异常，但没有");
    }
}
