package com.kaizhang.pay.xorpay;

import java.util.HashMap;
import java.util.Map;

/**
 * XorPay 返回的 status 码 → 人话 + 下一步动作。
 *
 * <p>官方文档的规矩：先看 status 字段，给明确的排查步骤，不要笼统地说「联系客服」。
 * 这张表就是把「报错 → 做什么」固定下来，避免每次现查。
 */
public enum XorpayStatus {

    OK("ok", "成功", ""),

    FEE_ERROR("fee_error", "XorPay 账户余额不足",
            "去 xorpay.com 充值——平台手续费是从余额里扣的，不是从官方渠道费里扣"),

    SIGN_ERROR("sign_error", "签名错误",
            "按顺序核对：拼接顺序是否用错接口、app_secret 是否有空格/换行、price 是否是两位小数字符串、MD5 是否小写"),

    MISSING_ARGUMENT("missing_argument", "缺少参数",
            "检查必填字段：name、pay_type、price、order_id、notify_url、sign"),

    PAY_TYPE_ERROR("pay_type_error", "支付类型错误",
            "只能是 native / jsapi / alipay / cashier / wechat_barcode / alipay_barcode"),

    ORDER_PAYED("order_payed", "订单已经支付过了", "直接用已有结果，不要再创建新单"),

    ORDER_EXIST("order_exist", "同一个 order_id 已存在，但参数不一样",
            "换一个新的 order_id 重新下单（order_id 必须唯一且参数固定）"),

    ORDER_EXPIRE("order_expire", "订单已过期", "换一个新的 order_id 重新下单"),

    APP_OFF("app_off", "账号被冻结", "带上 aid 和订单号联系 XorPay 客服核实账号状态"),

    AID_NOT_EXIST("aid_not_exist", "aid 不存在", "去 XorPay 后台确认 appid 拼写"),

    NO_CONTRACT("no_contract", "XorPay 还没签约", "去 XorPay 后台完成签约"),

    NO_ALIPAY_CONTRACT("no_alipay_contract", "支付宝渠道还没签约",
            "去支付宝签约；或后台「支付宝资料 → 第 3 步 → 扫码授权」重做授权"),

    WECHAT_API_ERROR("wechat_api_error", "微信接口报错", "多半是微信风控，带上 aoid 联系客服核实"),

    INVALID_OPENID("invalid_openid", "openid 无效", "用 XorPay 的 openid 接口取，别自己搭微信 OAuth"),

    ALIPAY_API_ERROR("alipay_api_error", "支付宝接口报错",
            "看 info：ACQ.ACCESS_FORBIDDEN = 还没在支付宝签约；aop.invalid-app-auth-token = 后台「支付宝资料 → 第 3 步」重新扫码授权"),

    ALIPAY_API_ERROR_402("402", "扫码后显示 402", "通常是风控，带上 aoid 联系客服核实"),

    ORDER_ERROR("order_error", "退款订单状态不是 success", "先确认订单已支付且通知成功，再退"),

    PRICE_ERROR("price_error", "退款金额超过可退金额", "检查累计退款额（一个订单最多退 50 次）"),

    SIGN_ERROR_BARCODE("AUTH_CODE_INVALID", "条码无效或已过期", "让用户重新出付款码，重建订单再扫"),

    UNKNOWN("", "未识别的返回", "把完整的原始响应贴给 XorPay 客服");

    private final String code;
    private final String meaning;
    private final String action;

    XorpayStatus(String code, String meaning, String action) {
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

    private static final Map<String, XorpayStatus> BY_CODE = new HashMap<>();

    static {
        for (XorpayStatus s : values()) {
            BY_CODE.put(s.code, s);
        }
    }

    public static XorpayStatus of(String code) {
        if (code == null || code.isBlank()) {
            return UNKNOWN;
        }
        return BY_CODE.getOrDefault(code.trim(), UNKNOWN);
    }
}
