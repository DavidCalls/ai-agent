package com.kaizhang.pay.xorpay;

/**
 * XorPay 返回了非 ok 的 status。
 *
 * <p>异常里带着 status 的中文含义和下一步动作，交给上层直接回给调用方，
 * 免得前端只看到一句「支付失败」。
 */
public class XorpayException extends RuntimeException {

    private final String status;
    private final String meaning;
    private final String action;
    private final String raw;

    public XorpayException(String status, String meaning, String action, String raw) {
        super("XorPay 返回 " + status + "：" + meaning
                + (action.isBlank() ? "" : " → " + action));
        this.status = status;
        this.meaning = meaning;
        this.action = action;
        this.raw = raw;
    }

    public static XorpayException of(String status, String raw) {
        XorpayStatus s = XorpayStatus.of(status);
        return new XorpayException(status, s.getMeaning(), s.getAction(), raw);
    }

    public String getStatus() {
        return status;
    }

    public String getMeaning() {
        return meaning;
    }

    public String getAction() {
        return action;
    }

    public String getRaw() {
        return raw;
    }
}
