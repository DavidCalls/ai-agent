package com.kaizhang.pay.alipay;

/**
 * 支付宝接口调用失败。
 *
 * <p>异常里带着错误码的中文含义和下一步动作，交给上层直接回给调用方，
 * 免得前端只看到一句「支付失败」。
 */
public class AlipayException extends RuntimeException {

    private final String code;
    private final String subCode;
    private final String subMsg;
    private final String meaning;
    private final String action;
    private final String raw;

    public AlipayException(String code, String subCode, String subMsg, String raw) {
        this(code, subCode, subMsg, AlipayErrorCode.of(code, subCode), raw);
    }

    private AlipayException(String code, String subCode, String subMsg, AlipayErrorCode spec, String raw) {
        super("支付宝返回 code=" + code + (subCode == null ? "" : " sub_code=" + subCode)
                + "：" + spec.getMeaning() + (spec.getAction().isBlank() ? "" : " → " + spec.getAction())
                + (subMsg == null || subMsg.isBlank() ? "" : "（" + subMsg + "）"));
        this.code = code == null ? "" : code;
        this.subCode = subCode == null ? "" : subCode;
        this.subMsg = subMsg == null ? "" : subMsg;
        this.meaning = spec.getMeaning();
        this.action = spec.getAction();
        this.raw = raw;
    }

    /** 网关层错误（HTTP 200 但没有业务节点，比如签名验证失败）。 */
    public static AlipayException gateway(String code, String message, String raw) {
        AlipayErrorCode spec = AlipayErrorCode.of(code, null);
        return new AlipayException(code, null, message, spec, raw);
    }

    public String getCode() {
        return code;
    }

    public String getSubCode() {
        return subCode;
    }

    public String getSubMsg() {
        return subMsg;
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
