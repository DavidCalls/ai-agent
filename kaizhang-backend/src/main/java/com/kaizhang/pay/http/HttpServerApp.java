package com.kaizhang.pay.http;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;

import com.kaizhang.pay.api.PayApi;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

/**
 * HTTP 层（JDK 自带的 com.sun.net.httpserver，零第三方依赖）。
 *
 * <p>生产环境前面建议再挂一层 nginx：TLS 终止、静态资源、日志。
 */
public final class HttpServerApp {

    /**
     * 允许跨域调用的来源（逗号分隔）。落地页在 deploy.mrtecn.com，
     * 收款服务在 pay.mrtecn.com，两个域不同源，前端要直接调就得放行。
     * 用环境变量 XORPAY_CORS_ORIGINS 配；不放行的来源直接不给 CORS 头。
     */
    private static final List<String> ALLOWED_ORIGINS = allowedOrigins();

    private static List<String> allowedOrigins() {
        String env = System.getenv("XORPAY_CORS_ORIGINS");
        if (env == null || env.isBlank()) {
            env = "https://deploy.mrtecn.com";
        }
        List<String> list = new ArrayList<>();
        for (String s : env.split(",")) {
            String t = s.trim();
            if (!t.isEmpty()) {
                list.add(t);
            }
        }
        return List.copyOf(list);
    }

    private final HttpServer server;
    private final PayApi api;

    public HttpServerApp(int port, PayApi api) throws IOException {
        this.api = api;
        this.server = HttpServer.create(new InetSocketAddress(port), 0);
        this.server.setExecutor(Executors.newFixedThreadPool(8));
        this.server.createContext("/", this::handle);
    }

    public void start() {
        server.start();
        System.out.println("[开张收款] 服务已启动：http://127.0.0.1:" + server.getAddress().getPort());
    }

    public void stop() {
        server.stop(0);
    }

    public int getPort() {
        return server.getAddress().getPort();
    }

    private void handle(HttpExchange exchange) throws IOException {
        try {
            String method = exchange.getRequestMethod();
            String path = exchange.getRequestURI().getPath();
            String query = exchange.getRequestURI().getQuery();
            String contentType = exchange.getRequestHeaders().getFirst("Content-Type");
            String body = readBody(exchange);

            Map<String, String> form = parseForm(contentType, body);
            Map<String, String> headers = new LinkedHashMap<>();
            exchange.getRequestHeaders().forEach((k, v) -> headers.put(k.toLowerCase(), v.isEmpty() ? "" : v.get(0)));

            // 跨域预检：浏览器问「能不能调」就先回这个
            String origin = exchange.getRequestHeaders().getFirst("Origin");
            if ("OPTIONS".equals(method)) {
                applyCors(exchange, origin);
                exchange.getResponseHeaders().set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
                exchange.getResponseHeaders().set("Access-Control-Allow-Headers", "Content-Type, X-Admin-Token");
                exchange.getResponseHeaders().set("Access-Control-Max-Age", "86400");
                exchange.sendResponseHeaders(204, -1);
                return;
            }

            PayApi.Response response = api.handle(method, path, form, body, headers);
            write(exchange, response, origin);
        } catch (Exception e) {
            System.out.println("[开张收款] 处理请求失败：" + e);
            byte[] out = "{\"error\":\"internal_error\"}".getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
            applyCors(exchange, exchange.getRequestHeaders().getFirst("Origin"));
            exchange.sendResponseHeaders(500, out.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(out);
            }
        } finally {
            exchange.close();
        }
    }

    private static void write(HttpExchange exchange, PayApi.Response response, String origin) throws IOException {
        byte[] out = response.body().getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", response.contentType());
        applyCors(exchange, origin);
        exchange.sendResponseHeaders(response.status(), out.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(out);
        }
    }

    /** 只对允许的来源发 CORS 头；其它来源不带，浏览器自己会拦。 */
    private static void applyCors(HttpExchange exchange, String origin) {
        if (origin == null || origin.isBlank()) {
            return;
        }
        if (!ALLOWED_ORIGINS.contains(origin)) {
            return;
        }
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", origin);
        exchange.getResponseHeaders().set("Vary", "Origin");
    }

    private static String readBody(HttpExchange exchange) throws IOException {
        try (InputStream is = exchange.getRequestBody()) {
            return new String(is.readAllBytes(), StandardCharsets.UTF_8);
        }
    }

    /** 表单解析（application/x-www-form-urlencoded）。 */
    private static Map<String, String> parseForm(String contentType, String body) {
        Map<String, String> form = new LinkedHashMap<>();
        if (contentType == null || !contentType.startsWith("application/x-www-form-urlencoded")) {
            return form;
        }
        for (String pair : body.split("&")) {
            if (pair.isEmpty()) {
                continue;
            }
            int eq = pair.indexOf('=');
            String k = eq >= 0 ? pair.substring(0, eq) : pair;
            String v = eq >= 0 ? pair.substring(eq + 1) : "";
            form.put(decode(k), decode(v));
        }
        return form;
    }

    private static String decode(String s) {
        return URLDecoder.decode(s, StandardCharsets.UTF_8);
    }
}
