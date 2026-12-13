package com.kaizhang.pay.alipay;

import java.util.HashMap;
import java.util.Map;

/**
 * 支付宝返回的错误码 → 人话 + 下一步动作。
 *
 * <p>官方文档的规矩：先看 {@code code} / {@code sub_code}，给明确的排查步骤，
 * 不要笼统地说「联系客服」。这张表把「报错 → 做什么」固定下来，避免每次现查。
 *
 * <p>网关层的错（invalid-signature / missing-signature-config 这些）不在 {@code code} 里，
 * 它们是 HTTP 200 但响应体里没有业务节点——也一并收了。
 */
public enum AlipayErrorCode {

    OK("10000", "成功", ""),

    /** 请求签名不对：私钥和平台上的应用公钥不配对，或者待签串拼错了。 */
    INVALID_SIGNATURE("invalid-signature", "签名验证失败",
            "核对三件事：① 用的是应用私钥（不是应用公钥）；② 平台上的应用公钥和这把私钥是同一对；③ sign_type=RSA2、待签串按参数名升序、空值不参与"),

    MISSING_SIGNATURE("missing-signature", "缺少签名参数",
            "检查请求里有没有 sign 字段；密钥格式不对时 SDK 会「签不出来还照样发」，这里手动签就不会"),

    MISSING_SIGNATURE_CONFIG("missing-signature-config", "平台没找到对应签名算法的公钥",
            "去开放平台「开发设置 → 接口加签方式」把应用公钥传上去，算法选 RSA2，传的要是应用公钥不是支付宝公钥"),

    INVALID_APP_ID("isv.invalid-app-id", "app_id 不合法",
            "核对 ALIPAY_APP_ID；沙箱的 app_id 和正式环境的不一样，别混用"),

    INVALID_APP_AUTH_TOKEN("aop.invalid-app-auth-token", "应用授权令牌无效或过期",
            "重新走一次应用授权，拿到新的 app_auth_token"),

    INVALID_PARAMETERS("40002", "参数不合法",
            "按接口文档核对参数名和取值范围；金额最多两位小数且大于 0"),

    MISSING_PARAMETERS("40001", "缺少必选参数",
            "必填项：out_trade_no、total_amount、subject（退款再加 refund_amount）"),

    INVALID_SIGNATURE_TEXT("40002.invalid-signature", "签名不合法",
            "签名和实际发送的参数字符串不是同一份——检查 biz_content 有没有被二次转义"),

    FREQUENCY_LIMIT("40026", "请求频率超限",
            "同一秒别发太多请求，退避几秒再试"),

    SERVICE_UNAVAILABLE("20000", "服务暂时不可用",
            "过几秒重试；一直不行看支付宝公告"),

    /** 业务处理失败，sub_code 才是真正的原因。 */
    BUSINESS_FAILED("40004", "业务处理失败",
            "看 sub_code：ACQ.ACCESS_FORBIDDEN = 应用没签约当面付（去商家平台签约）；ACQ.TRADE_STATUS_ERROR = 交易状态不对，先查单"),

    ACCESS_FORBIDDEN("ACQ.ACCESS_FORBIDDEN", "没有调用这个接口的权限",
            "去开放平台确认这个 app_id 已经签约「当面付」，并勾选了 alipay.trade.precreate 的权限"),

    TRADE_NOT_EXIST("ACQ.TRADE_NOT_EXIST", "交易不存在",
            "确认 out_trade_no 是本商户创建的；查单接口用这个号"),

    TRADE_STATUS_ERROR("ACQ.TRADE_STATUS_ERROR", "交易状态不允许这个操作",
            "先 alipay.trade.query 看清状态：已支付就别再下单，已关闭就换单号重下"),

    REFUND_AMT_EQUAL_TOTAL("ACQ.REFUND_AMT_EQUAL_TOTAL", "全额退款要走关单/撤销，不是普通退款",
            "全额退款用 alipay.trade.close（关单并退）或按官方文档处理，不要直接 refund"),

    SYSTEM_ERROR("ACQ.SYSTEM_ERROR", "支付宝系统繁忙",
            "过几秒重试；重复请求请带同一个 out_request_no（退款）或同一个 out_trade_no（查单）"),

    AUTH_CODE_INVALID("ACQ.PAYMENT_AUTH_CODE_INVALID", "付款码无效",
            "让用户重新出付款码，重新建单再扫"),

    UNKNOWN("", "未识别的返回",
            "把完整的原始响应贴给支付宝客服，并带上 out_trade_no");

    private final String code;
    private final String meaning;
    private final String action;

    AlipayErrorCode(String code, String meaning, String action) {
        this.code = code;
        this.meaning = meaning;
        this.action = action;
    }

    public String getCode() {
        return code;
    }

    public String getMeaning() {
        return meaning;
    }

    /** 出问题之后该干什么。 */
    public String getAction() {
        return action;
    }

    private static final Map<String, AlipayErrorCode> BY_CODE = new HashMap<>();

    static {
        for (AlipayErrorCode c : values()) {
            if (!c.code.isEmpty()) {
                BY_CODE.put(c.code, c);
            }
        }
    }

    /**
     * 查错误码：先看 sub_code（更具体），再看 code。
     *
     * @param code    业务返回码，如 40004
     * @param subCode 业务子错误码，如 ACQ.ACCESS_FORBIDDEN
     */
    public static AlipayErrorCode of(String code, String subCode) {
        if (subCode != null && !subCode.isBlank()) {
            AlipayErrorCode hit = BY_CODE.get(subCode.trim());
            if (hit != null) {
                return hit;
            }
        }
        if (code != null && !code.isBlank()) {
            AlipayErrorCode hit = BY_CODE.get(code.trim());
            if (hit != null) {
                return hit;
            }
        }
        return UNKNOWN;
    }
}
