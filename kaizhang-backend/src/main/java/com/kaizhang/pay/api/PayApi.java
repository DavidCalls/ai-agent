package com.kaizhang.pay.api;

import java.util.LinkedHashMap;
import java.util.Map;

import com.kaizhang.pay.http.Json;
import com.kaizhang.pay.service.OrderRecord;
import com.kaizhang.pay.service.PayOrderService;
import com.kaizhang.pay.alipay.AlipayException;
import com.kaizhang.pay.xorpay.XorpayException;
import com.kaizhang.pay.xorpay.XorpaySign;

/**
 * 收款接口的实现（跟 HTTP 框架无关，只处理「方法 + 路径 + 参数」）。
 *
 * <p>场景：PC 网页生成二维码 → 用户用支付宝扫 → 回调到 {@code /api/pay/notify}。
 */
public final class PayApi {

    private final PayOrderService service;
    private final String adminToken;

    public PayApi(PayOrderService service, String adminToken) {
        this.service = service;
        this.adminToken = adminToken == null ? "" : adminToken;
    }

    /**
     * 处理一次请求。
     *
     * @param method  HTTP 方法
     * @param path    路径
     * @param form    表单参数（回调是 form-urlencoded）
     * @param json    JSON 请求体（创建订单）
     * @param headers 请求头
     * @return 状态码 + 响应体（JSON 文本）
     */
    public Response handle(String method, String path,
                           Map<String, String> form, String json,
                           Map<String, String> headers) {
        try {
            return route(method, path, form, json, headers);
        } catch (XorpayException e) {
            // 官方规矩：先看 status 字段，给明确的排查步骤，不要笼统地说「联系客服」
            Map<String, Object> body = new LinkedHashMap<>();
            body.put("error", "xorpay_error");
            body.put("status", e.getStatus());
            body.put("message", e.getMeaning());
            body.put("action", e.getAction());
            System.out.println("[开张收款] XorPay 调用失败：" + e.getMessage());
            return Response.json(400, body);
        } catch (AlipayException e) {
            // 支付宝同理：code / sub_code 要能直接看出是哪一步错了
            Map<String, Object> body = new LinkedHashMap<>();
            body.put("error", "alipay_error");
            body.put("code", e.getCode());
            body.put("subCode", e.getSubCode());
            body.put("message", e.getMeaning());
            body.put("action", e.getAction());
            System.out.println("[开张收款] 支付宝调用失败：" + e.getMessage());
            return Response.json(400, body);
        } catch (IllegalArgumentException e) {
            return Response.json(400, Map.of("error", "bad_request", "message", String.valueOf(e.getMessage())));
        } catch (IllegalStateException e) {
            System.out.println("[开张收款] 配置不完整：" + e.getMessage());
            return Response.json(503, Map.of("error", "not_configured", "message", e.getMessage()));
        } catch (Exception e) {
            System.out.println("[开张收款] 未预期的错误：" + e);
            return Response.json(500, Map.of("error", "internal_error", "message", String.valueOf(e.getMessage())));
        }
    }

    private Response route(String method, String path,
                            Map<String, String> form, String json,
                            Map<String, String> headers) {
        // 健康检查
        if ("GET".equals(method) && "/healthz".equals(path)) {
            return Response.json(200, Map.of("ok", true));
        }

        // 创建订单
        if ("POST".equals(method) && "/api/pay/orders".equals(path)) {
            Map<String, Object> body = Json.parseObject(json);
            String name = require(body, "name");
            String price = require(body, "price");
            String orderId = require(body, "orderId");
            String orderUid = body.get("orderUid") == null ? null : String.valueOf(body.get("orderUid"));

            OrderRecord record = service.create(name, price, orderId, orderUid);
            return Response.json(200, OrderView.of(record));
        }

        // 支付回调
        if ("POST".equals(method) && "/api/pay/notify".equals(path)) {
            service.handleNotify(form);
            // 必须 200，且响应体一个字都不能多：支付宝认 "success"（7 个字符），
            // 多一个空格都会让它判定失败然后重投。
            return Response.text(200, service.notifyAckBody());
        }

        // 查订单 / 兜底确认 / 退款
        if (path.startsWith("/api/pay/orders/")) {
            String rest = path.substring("/api/pay/orders/".length());
            int slash = rest.indexOf('/');
            String orderId = slash >= 0 ? rest.substring(0, slash) : rest;
            String action = slash >= 0 ? rest.substring(slash + 1) : "";

            if ("GET".equals(method) && action.isEmpty()) {
                return Response.json(200, OrderView.of(service.get(orderId)));
            }
            if ("POST".equals(method) && "confirm".equals(action)) {
                return Response.json(200, OrderView.of(service.confirm(orderId)));
            }
            if ("POST".equals(method) && "refund".equals(action)) {
                Response denied = checkAdmin(headers);
                if (denied != null) {
                    return denied;
                }
                Map<String, Object> body = Json.parseObject(json);
                String price = require(body, "price");
                service.refund(orderId, price);
                return Response.json(200, Map.of("orderId", orderId, "price", price, "status", "refunded"));
            }
            if ("POST".equals(method) && "close".equals(action)) {
                Response denied = checkAdmin(headers);
                if (denied != null) {
                    return denied;
                }
                service.close(orderId);
                return Response.json(200, Map.of("orderId", orderId, "status", "closed"));
            }
        }

        return Response.json(404, Map.of("error", "not_found", "path", path));
    }

    /** 退款是管理接口：必须带对令牌，否则不配令牌就直接关掉这个接口。 */
    private Response checkAdmin(Map<String, String> headers) {
        if (adminToken.isEmpty()) {
            return Response.json(503, Map.of("error", "not_configured",
                    "message", "退款接口未启用：XORPAY_ADMIN_TOKEN 没配置"));
        }
        String token = headers.get("x-admin-token");
        if (!XorpaySign.equals(adminToken, token)) {
            return Response.json(403, Map.of("error", "forbidden", "message", "管理令牌不对"));
        }
        return null;
    }

    private static String require(Map<String, Object> body, String field) {
        Object v = body.get(field);
        if (v == null || String.valueOf(v).isBlank()) {
            throw new IllegalArgumentException(field + " 不能为空");
        }
        return String.valueOf(v);
    }

    /** 一个 HTTP 响应。 */
    public record Response(int status, String contentType, String body) {

        public static Response json(int status, Map<String, Object> body) {
            return new Response(status, "application/json; charset=utf-8", Json.write(body));
        }

        public static Response text(int status, String body) {
            return new Response(status, "text/plain; charset=utf-8", body);
        }
    }
}
