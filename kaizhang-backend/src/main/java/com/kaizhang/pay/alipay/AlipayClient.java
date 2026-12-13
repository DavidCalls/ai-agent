package com.kaizhang.pay.alipay;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashMap;
import java.util.Map;

import com.kaizhang.pay.gateway.CreatedOrder;
import com.kaizhang.pay.http.Json;

/**
 * 支付宝开放平台客户端（当面付）。
 *
 * <p>直接按官方 OpenAPI 协议发请求：公共参数 + biz_content → RSA2 签名 →
 * {@code application/x-www-form-urlencoded} POST 到 {@code gateway.do}。
 * 只用 JDK 自带的 HttpClient，零第三方依赖。
 *
 * <p>用到四个接口：
 * <ul>
 *   <li>{@code alipay.trade.precreate}——生成付款二维码（当面付）；</li>
 *   <li>{@code alipay.trade.query}——查单（回调没到时兜底）；</li>
 *   <li>{@code alipay.trade.close}——关单（用户不付了）；</li>
 *   <li>{@code alipay.trade.refund}——退款。</li>
 * </ul>
 *
 * <p>日志里只有订单号和金额：私钥、签名、原始报文都不进日志。
 */
public class AlipayClient {

    private static final DateTimeFormatter TIMESTAMP =
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    private final AlipayConfig config;
    private final AlipayKeys keys;
    private final HttpClient http;

    public AlipayClient(AlipayConfig config) {
        this(config, AlipayKeys.of(config.getPrivateKey(), config.getPublicKey()));
    }

    public AlipayClient(AlipayConfig config, AlipayKeys keys) {
        this.config = config;
        this.keys = keys;
        this.http = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .followRedirects(HttpClient.Redirect.NORMAL)
                .build();
    }

    // ─────────────────────────────────────────────── 当面付：生成二维码

    /**
     * 统一下单预创建（{@code alipay.trade.precreate}）。
     *
     * <p>返回的 {@code qr_code} 是二维码<b>内容</b>（{@code https://qr.alipay.com/xxx}），
     * 不是图片地址——前端拿它渲染二维码，手机端可以直接跳它拉起支付宝 App。
     *
     * @param outTradeNo     商户订单号，必须唯一
     * @param subject        订单标题（不能带 / = & 等特殊字符）
     * @param totalAmount    金额，两位小数字符串
     * @param timeoutExpress 订单超时时间，如 {@code 15m}；传 null 用平台默认（2 小时）
     */
    public CreatedOrder precreate(String outTradeNo, String subject, String totalAmount,
                                  String timeoutExpress) {
        Map<String, Object> biz = new LinkedHashMap<>();
        biz.put("out_trade_no", outTradeNo);
        biz.put("total_amount", totalAmount);
        biz.put("subject", subject);
        biz.put("product_code", config.getProductCode());
        if (timeoutExpress != null && !timeoutExpress.isBlank()) {
            biz.put("timeout_express", timeoutExpress);
        }
        if (!config.getSellerId().isEmpty()) {
            biz.put("seller_id", config.getSellerId());
        }

        Map<String, Object> node = execute("alipay.trade.precreate", biz, config.getNotifyUrl());

        String qr = Json.str(node, "qr_code");
        if (qr == null || qr.isBlank()) {
            throw new AlipayException("10000", null, "预下单成功但没返回 qr_code", null);
        }
        return new CreatedOrder(Json.str(node, "out_trade_no"), qr, 7200, totalAmount);
    }

    // ─────────────────────────────────────────────── 查单

    /**
     * 查单（{@code alipay.trade.query}）。
     *
     * @return 业务响应节点，字段有 trade_status / total_amount / trade_no
     */
    public Map<String, Object> query(String outTradeNo) {
        Map<String, Object> biz = new LinkedHashMap<>();
        biz.put("out_trade_no", outTradeNo);
        return execute("alipay.trade.query", biz, null);
    }

    // ─────────────────────────────────────────────── 关单

    /**
     * 关单（{@code alipay.trade.close}）：用户没付就放弃这单。
     *
     * <p>已经付掉的单子关不掉，会报 {@code ACQ.TRADE_STATUS_ERROR}——那种情况要退款，不是关单。
     */
    public void close(String outTradeNo) {
        Map<String, Object> biz = new LinkedHashMap<>();
        biz.put("out_trade_no", outTradeNo);
        execute("alipay.trade.close", biz, null);
    }

    // ─────────────────────────────────────────────── 退款

    /**
     * 退款（{@code alipay.trade.refund}）。
     *
     * <p>两条硬规矩：
     * <ul>
     *   <li>同一笔交易的两次退款之间至少隔 3 秒；</li>
     *   <li>{@code out_request_no} 标识「一次退款请求」，重试同一次退款必须用同一个号，
     *       支付宝保证同一个请求号只退一次。</li>
     * </ul>
     *
     * @param outTradeNo    商户订单号
     * @param refundAmount  退款金额，两位小数字符串
     * @param outRequestNo  退款请求号
     * @param reason        退款原因，可空
     */
    public void refund(String outTradeNo, String refundAmount, String outRequestNo, String reason) {
        Map<String, Object> biz = new LinkedHashMap<>();
        biz.put("out_trade_no", outTradeNo);
        biz.put("refund_amount", refundAmount);
        if (outRequestNo != null && !outRequestNo.isBlank()) {
            biz.put("out_request_no", outRequestNo);
        }
        if (reason != null && !reason.isBlank()) {
            biz.put("refund_reason", reason);
        }
        Map<String, Object> node = execute("alipay.trade.refund", biz, null);
        // fund_change=Y 才是真退了；N 表示这次请求没有资金变化（可能是重复请求）
        String fundChange = Json.str(node, "fund_change");
        if ("N".equals(fundChange)) {
            throw new AlipayException("10000", "ACQ.REFUND_FUND_CHANGE_N",
                    "这次退款没有资金变化（fund_change=N），可能是同一个 out_request_no 重复请求", null);
        }
    }

    // ─────────────────────────────────────────────── 底层调用

    /**
     * 调一个开放平台接口。
     *
     * @param method    接口名，如 {@code alipay.trade.precreate}
     * @param biz       业务参数
     * @param notifyUrl 异步通知地址（只有下单类接口需要）
     * @return 业务响应节点（{@code xxx_response}）
     */
    public Map<String, Object> execute(String method, Map<String, Object> biz, String notifyUrl) {
        config.validate();

        Map<String, String> params = new LinkedHashMap<>();
        params.put("app_id", config.getAppId());
        params.put("method", method);
        params.put("format", "JSON");
        params.put("charset", "utf-8");
        params.put("sign_type", config.getSignType());
        params.put("timestamp", LocalDateTime.now(ZoneId.of("Asia/Shanghai")).format(TIMESTAMP));
        params.put("version", "1.0");
        if (notifyUrl != null && !notifyUrl.isBlank()) {
            params.put("notify_url", notifyUrl);
        }
        if (!config.getAppAuthToken().isEmpty()) {
            params.put("app_auth_token", config.getAppAuthToken());
        }
        params.put("biz_content", Json.write(biz));

        // 先签后编：签名用的是「原样字符串」，编码发生在之后
        params.put("sign", AlipaySign.signRequest(params, keys));

        String raw = post(params);

        Map<String, Object> root = Json.parseObject(raw);
        String nodeName = method.replace('.', '_') + "_response";
        Map<String, Object> node = Json.obj(root, nodeName);

        if (node.isEmpty()) {
            Map<String, Object> error = Json.obj(root, "error_response");
            if (!error.isEmpty()) {
                throw new AlipayException(Json.str(error, "code"), Json.str(error, "sub_code"),
                        Json.str(error, "sub_msg"), raw);
            }
            throw AlipayException.gateway("missing-response", "响应里没有 " + nodeName + " 节点", raw);
        }

        verifyResponseSignature(raw, root, nodeName);

        String code = Json.str(node, "code");
        if (!"10000".equals(code)) {
            throw new AlipayException(code, Json.str(node, "sub_code"), Json.str(node, "sub_msg"), raw);
        }
        return node;
    }

    /**
     * 同步验签：用支付宝公钥验 {@code xxx_response} 节点的原始内容。
     *
     * <p>官方 SDK 也是这么做的——必须用报文里的原样字符串，重新序列化会验不过。
     */
    private void verifyResponseSignature(String raw, Map<String, Object> root, String nodeName) {
        if (!keys.hasPublicKey()) {
            return;
        }
        String sign = Json.str(root, "sign");
        String rawNode = RawJson.extractObject(raw, nodeName);
        if (rawNode == null) {
            return;
        }
        if (sign == null || !keys.verify(rawNode, sign)) {
            throw AlipayException.gateway("invalid-signature", "响应验签失败，响应可能不是支付宝发的", raw);
        }
    }

    private String post(Map<String, String> params) {
        String body = params.entrySet().stream()
                .map(e -> enc(e.getKey()) + "=" + enc(e.getValue()))
                .reduce((a, b) -> a + "&" + b)
                .orElse("");

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(config.getGateway()))
                .timeout(Duration.ofSeconds(config.getTimeoutSeconds()))
                .header("Content-Type", "application/x-www-form-urlencoded;charset=utf-8")
                .POST(HttpRequest.BodyPublishers.ofString(body, StandardCharsets.UTF_8))
                .build();

        try {
            HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
            if (response.statusCode() != 200) {
                throw AlipayException.gateway("http_" + response.statusCode(),
                        "网关返回 HTTP " + response.statusCode(), null);
            }
            return response.body();
        } catch (IOException e) {
            throw new AlipayException("network_error", null,
                    "调支付宝网关失败：" + e.getMessage(), null);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new AlipayException("interrupted", null, "调用被中断", null);
        }
    }

    private static String enc(String s) {
        return URLEncoder.encode(s == null ? "" : s, StandardCharsets.UTF_8);
    }
}
