package com.kaizhang.pay.xorpay;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Map;

import com.kaizhang.pay.config.Config;
import com.kaizhang.pay.http.Json;
import com.kaizhang.pay.xorpay.dto.CreateOrderRequest;
import com.kaizhang.pay.xorpay.dto.CreateOrderResult;
import com.kaizhang.pay.xorpay.dto.RefundResult;

/**
 * XorPay 接口客户端。
 *
 * <p>只用 JDK 自带的 HttpClient（application/x-www-form-urlencoded），零第三方依赖。
 * 日志里只留订单号和金额，secret 和 sign 不进日志。
 */
public class XorpayClient implements XorpayGateway {

    private final Config config;
    private final HttpClient http;

    public XorpayClient(Config config) {
        this.config = config;
        this.http = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .followRedirects(HttpClient.Redirect.NORMAL)
                .build();
    }

    // ─────────────────────────────────────────────── 统一下单

    /**
     * 统一下单（{@code POST /api/pay/{aid}}）。
     *
     * <p>场景：PC 网页生成二维码，用户用支付宝扫（pay_type=alipay）。
     * 返回的 {@code info.qr} 既是二维码内容，也能直接跳转拉起支付宝 App。
     */
    @Override
    public CreateOrderResult createOrder(CreateOrderRequest req) {
        config.validate();

        String name = req.getName();
        String payType = req.getPayType();
        String price = Amount.normalize(req.getPrice());
        String orderId = req.getOrderId();
        String notifyUrl = isNotBlank(req.getNotifyUrl()) ? req.getNotifyUrl() : config.getNotifyUrl();

        Map<String, String> form = new LinkedHashMap<>();
        form.put("name", name);
        form.put("pay_type", payType);
        form.put("price", price);
        form.put("order_id", orderId);
        form.put("notify_url", notifyUrl);
        if (isNotBlank(req.getOrderUid())) {
            form.put("order_uid", req.getOrderUid());
        }
        if (isNotBlank(req.getMore())) {
            form.put("more", req.getMore());
        }
        if (req.getExpire() != null) {
            form.put("expire", String.valueOf(req.getExpire()));
        }
        form.put("sign", XorpaySign.forOrder(name, payType, price, orderId, notifyUrl, config.getSecret()));

        Map<String, Object> node = post("/api/pay/" + config.getAid(), form);
        String status = Json.str(node, "status");
        if (!"ok".equals(status)) {
            throw XorpayException.of(status, Json.write(node));
        }

        String qr = Json.str(Json.obj(node, "info"), "qr");
        int expiresIn = Json.intValue(node, "expires_in", 7200);
        return new CreateOrderResult(Json.str(node, "aoid"), qr, expiresIn, price);
    }

    // ─────────────────────────────────────────────── 查单

    @Override
    public Map<String, Object> queryByAoid(String aoid) {
        return get("/api/query/" + enc(aoid));
    }

    @Override
    public Map<String, Object> queryByOrderId(String orderId) {
        String sign = XorpaySign.forQuery(orderId, config.getSecret());
        return get("/api/query2/" + config.getAid() + "?order_id=" + enc(orderId) + "&sign=" + enc(sign));
    }

    // ─────────────────────────────────────────────── 退款

    /**
     * 退款（{@code POST /api/refund/{aoid}}）。
     *
     * <p>一个订单最多 50 次部分退款，累计不能超过原金额；订单必须是 success 状态。
     */
    @Override
    public void refund(String aoid, String price) {
        config.validate();
        String p = Amount.normalize(price);
        Map<String, String> form = new LinkedHashMap<>();
        form.put("price", p);
        form.put("sign", XorpaySign.forRefund(p, config.getSecret()));

        Map<String, Object> node = post("/api/refund/" + aoid, form);
        String status = Json.str(node, "status");
        if (!"ok".equals(status)) {
            throw XorpayException.of(status, Json.write(node));
        }
    }

    /** 退款成功的明细（给上层用）。 */
    public RefundResult refundWithDetail(String aoid, String price) {
        refund(aoid, price);
        return new RefundResult(aoid, Amount.normalize(price));
    }

    // ─────────────────────────────────────────────── HTTP

    private Map<String, Object> post(String path, Map<String, String> form) {
        String body = form.entrySet().stream()
                .map(e -> enc(e.getKey()) + "=" + enc(e.getValue()))
                .reduce((a, b) -> a + "&" + b)
                .orElse("");
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(config.getBaseUrl() + path))
                .timeout(Duration.ofSeconds(20))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(body, StandardCharsets.UTF_8))
                .build();
        return execute(request, path);
    }

    private Map<String, Object> get(String pathWithQuery) {
        int q = pathWithQuery.indexOf('?');
        String path = q >= 0 ? pathWithQuery.substring(0, q) : pathWithQuery;
        String query = q >= 0 ? pathWithQuery.substring(q) : "";
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(config.getBaseUrl() + path + query))
                .timeout(Duration.ofSeconds(20))
                .GET()
                .build();
        return execute(request, path);
    }

    private Map<String, Object> execute(HttpRequest request, String path) {
        String raw;
        try {
            HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
            raw = response.body();
            if (response.statusCode() != 200) {
                throw new XorpayException("http_" + response.statusCode(),
                        "接口返回 HTTP " + response.statusCode(),
                        "核对 aid/secret；带上原始响应联系 XorPay 客服", raw);
            }
        } catch (IOException e) {
            throw new XorpayException("network_error", "调 XorPay 接口失败：" + e.getMessage(),
                    "检查服务器出网、代理和 DNS", null);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new XorpayException("interrupted", "调用被中断", "重试即可", null);
        }
        try {
            return Json.parseObject(raw);
        } catch (RuntimeException e) {
            throw new XorpayException("bad_response", "返回的不是合法 JSON：" + e.getMessage(),
                    "确认 base-url 是 https://xorpay.com", raw);
        }
    }

    private static String enc(String s) {
        return URLEncoder.encode(s == null ? "" : s, StandardCharsets.UTF_8);
    }

    private static boolean isNotBlank(String s) {
        return s != null && !s.isBlank();
    }
}
