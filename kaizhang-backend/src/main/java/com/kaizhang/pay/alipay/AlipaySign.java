package com.kaizhang.pay.alipay;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;

/**
 * 支付宝的签名 / 验签规则。
 *
 * <p>规则来自开放平台文档，和官方 SDK 的实现一致，**一个字都不能差**：
 * <ol>
 *   <li>取出待签名的参数（请求：除 {@code sign} 外全部；异步通知：除 {@code sign} 和 {@code sign_type} 外全部）；</li>
 *   <li>值为空的参数不参与签名；</li>
 *   <li>按参数名的 ASCII 升序（字典序）排序；</li>
 *   <li>拼成 {@code k1=v1&k2=v2}；</li>
 *   <li>用应用私钥 {@code SHA256withRSA}（RSA2）签名，Base64 后放进 {@code sign} 参数。</li>
 * </ol>
 *
 * <p>两个容易踩的坑：
 * <ul>
 *   <li><b>签名和发送必须是同一份字符串。</b>中文、空格、{@code +} 号一旦被转义两次就对不上。</li>
 *   <li><b>异步通知里 {@code sign_type} 不参与验签。</b>多了它会永远验签失败。</li>
 * </ul>
 */
public final class AlipaySign {

    private AlipaySign() {
    }

    /**
     * 请求签名用的待签串。
     *
     * <p>注意：{@code sign_type=RSA2} <b>参与</b>签名（官方 SDK 的 getSignContent 就是这个行为）。
     */
    public static String contentForRequest(Map<String, String> params) {
        return content(params, false);
    }

    /**
     * 异步通知验签用的待签串。
     *
     * <p>注意：{@code sign_type} <b>不参与</b>（官方 SDK 的 getSignCheckContentV1 就是这个行为）。
     */
    public static String contentForNotify(Map<String, String> params) {
        return content(params, true);
    }

    /** 给请求签名，返回 Base64 串。 */
    public static String signRequest(Map<String, String> params, AlipayKeys keys) {
        return keys.sign(contentForRequest(params));
    }

    /**
     * 验异步通知的签名。
     *
     * @param form 已经 URLDecode 过的回调参数
     */
    public static boolean verifyNotify(Map<String, String> form, AlipayKeys keys) {
        String sign = form.get("sign");
        if (sign == null || sign.isBlank()) {
            return false;
        }
        return keys.verify(contentForNotify(form), sign);
    }

    private static String content(Map<String, String> params, boolean dropSignType) {
        List<String> keys = new ArrayList<>(params.keySet());
        Collections.sort(keys);

        StringBuilder sb = new StringBuilder();
        for (String key : keys) {
            if (key == null || key.isEmpty() || "sign".equals(key)) {
                continue;
            }
            if (dropSignType && "sign_type".equals(key)) {
                continue;
            }
            String value = params.get(key);
            if (value == null || value.isEmpty()) {
                // 空值不参与签名
                continue;
            }
            if (sb.length() > 0) {
                sb.append('&');
            }
            sb.append(key).append('=').append(value);
        }
        return sb.toString();
    }
}
