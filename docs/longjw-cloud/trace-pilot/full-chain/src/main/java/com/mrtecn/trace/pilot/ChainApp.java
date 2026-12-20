package com.mrtecn.trace.pilot;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import org.apache.dubbo.config.ApplicationConfig;
import org.apache.dubbo.config.ProtocolConfig;
import org.apache.dubbo.config.ReferenceConfig;
import org.apache.dubbo.config.RegistryConfig;
import org.apache.dubbo.config.ServiceConfig;
import org.apache.dubbo.rpc.RpcContext;
import org.apache.kafka.clients.admin.Admin;
import org.apache.kafka.clients.admin.NewTopic;
import org.apache.kafka.clients.consumer.KafkaConsumer;
import org.apache.kafka.clients.producer.KafkaProducer;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.common.errors.TopicExistsException;
import org.apache.kafka.common.serialization.StringDeserializer;
import org.apache.kafka.common.serialization.StringSerializer;

import java.io.IOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.time.Duration;
import java.util.HexFormat;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import java.util.regex.Pattern;

/** Runs one role per process against isolated local pilot services. */
public final class ChainApp {
    private static final String TRACEPARENT = "traceparent";
    private static final String LOOPBACK = "127.0.0.1";
    private static final ObjectMapper JSON = new ObjectMapper();
    private static final SecureRandom RANDOM = new SecureRandom();
    private static final Pattern CONTEXT = Pattern.compile("00-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})");
    private static final HttpClient HTTP = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(2)).build();

    private final int httpPort = port("TRACE_CHAIN_HTTP_PORT", "18097");
    private final int dubboPort = port("TRACE_CHAIN_DUBBO_PORT", "18098");
    private final int eventPort = port("TRACE_CHAIN_EVENT_PORT", "8098");
    private final String token = required("TRACE_CHAIN_TOKEN");
    private final String bootstrap = "127.0.0.1:" + port("TRACE_CHAIN_KAFKA_PORT", "19092");
    private final String topic = required("TRACE_CHAIN_TOPIC");

    public static void main(String[] args) throws Exception {
        var app = new ChainApp();
        switch (args[0]) {
            case "gateway" -> app.gateway();
            case "provider" -> app.provider();
            case "consumer" -> app.consumer();
            default -> throw new IllegalArgumentException("Expected gateway, provider or consumer");
        }
    }

    private void gateway() throws Exception {
        var reference = new ReferenceConfig<BookingRpc>();
        reference.setApplication(application("gateway"));
        reference.setRegistry(new RegistryConfig("N/A"));
        reference.setInterface(BookingRpc.class);
        reference.setUrl("dubbo://127.0.0.1:" + dubboPort + "/" + BookingRpc.class.getName());
        reference.setScope("remote");
        reference.setInjvm(false);
        reference.setRetries(0);
        reference.setTimeout(8_000);
        var booking = reference.get();

        var server = HttpServer.create(new InetSocketAddress(InetAddress.getByName(LOOPBACK), httpPort), 0);
        server.createContext("/orders", exchange -> {
            try (exchange) {
                if (!"POST".equals(exchange.getRequestMethod())
                        || !token.equals(exchange.getRequestHeaders().getFirst("X-Trace-Pilot-Key"))) {
                    reply(exchange, 403, Map.of("error", "local_gateway_only"));
                    return;
                }
                var span = Span.start(exchange.getRequestHeaders().getFirst(TRACEPARENT));
                byte[] body = exchange.getRequestBody().readNBytes(128);
                boolean fault = JSON.readTree(body).path("fault").asBoolean(false);
                String orderId;
                RpcContext.getClientAttachment().setAttachment(TRACEPARENT, span.carrier());
                try {
                    orderId = booking.submit(fault);
                } catch (RuntimeException failure) {
                    emit(span, "gateway", "HTTP POST /orders", "订单 RPC 未完成",
                            "DubboRequestError", Map.of("transport", "http"));
                    reply(exchange, 502, Map.of("trace_id", span.traceId(), "error", "rpc_failed"));
                    return;
                } finally {
                    RpcContext.getClientAttachment().removeAttachment(TRACEPARENT);
                }
                emit(span, "gateway", "HTTP POST /orders", "HTTP 收到预约，Dubbo 已返回受理结果",
                        null, Map.of("transport", "http"));
                reply(exchange, 202, Map.of("trace_id", span.traceId(), "order_id", orderId, "accepted", true));
            }
        });
        server.start();
        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            server.stop(0);
            reference.destroy();
        }));
        ready("gateway");
        new CountDownLatch(1).await();
    }

    private void provider() throws InterruptedException {
        Properties properties = kafkaProperties();
        properties.put("key.serializer", StringSerializer.class.getName());
        properties.put("value.serializer", StringSerializer.class.getName());
        properties.put("delivery.timeout.ms", "10000");
        properties.put("request.timeout.ms", "5000");
        properties.put("max.block.ms", "5000");
        var producer = new KafkaProducer<String, String>(properties);

        var service = new ServiceConfig<BookingRpc>();
        service.setApplication(application("provider"));
        service.setRegistry(new RegistryConfig("N/A"));
        var protocol = new ProtocolConfig("dubbo", dubboPort);
        protocol.setHost(LOOPBACK);
        service.setProtocol(protocol);
        service.setScope("remote");
        service.setInterface(BookingRpc.class);
        service.setRef((BookingRpc) fault -> submit(producer, fault));
        service.export();

        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            service.unexport();
            producer.close(Duration.ofSeconds(2));
        }));
        ready("provider");
        new CountDownLatch(1).await();
    }

    private String submit(KafkaProducer<String, String> producer, boolean fault) {
        var rpc = Span.start(RpcContext.getServerAttachment().getAttachment(TRACEPARENT));
        var publish = Span.start(rpc.carrier());
        String orderId = rpc.spanId();
        var record = new ProducerRecord<>(topic, orderId, fault ? "fault" : "healthy");
        record.headers().add(TRACEPARENT, publish.carrier().getBytes(StandardCharsets.US_ASCII));
        try {
            var metadata = producer.send(record).get(7, TimeUnit.SECONDS);
            emit(publish, "kafka-producer", "Kafka produce", "Broker 已确认写入预约事件",
                    null, attributes(metadata.partition(), metadata.offset()));
            emit(rpc, "booking-rpc", "Dubbo BookingRpc.submit", "Dubbo Provider 从 RPC attachment 提取上下文",
                    null, Map.of("transport", "dubbo"));
            return orderId;
        } catch (Exception failure) {
            if (failure instanceof InterruptedException) Thread.currentThread().interrupt();
            emit(publish, "kafka-producer", "Kafka produce", "预约事件写入失败",
                    "KafkaPublishError", Map.of("transport", "kafka", "topic", topic));
            emit(rpc, "booking-rpc", "Dubbo BookingRpc.submit", "Dubbo Provider 处理预约失败",
                    null, Map.of("transport", "dubbo"));
            throw new IllegalStateException("Kafka publish failed", failure);
        }
    }

    private void consumer() throws Exception {
        try (var admin = Admin.create(kafkaProperties())) {
            try {
                admin.createTopics(List.of(new NewTopic(topic, 1, (short) 1))).all().get(30, TimeUnit.SECONDS);
            } catch (ExecutionException failure) {
                if (!(failure.getCause() instanceof TopicExistsException)) throw failure;
            }
        }

        var properties = kafkaProperties();
        properties.put("group.id", topic + "-consumer");
        properties.put("auto.offset.reset", "earliest");
        properties.put("enable.auto.commit", "false");
        properties.put("key.deserializer", StringDeserializer.class.getName());
        properties.put("value.deserializer", StringDeserializer.class.getName());
        try (var consumer = new KafkaConsumer<String, String>(properties)) {
            consumer.subscribe(List.of(topic));
            boolean announced = false;
            while (!Thread.currentThread().isInterrupted()) {
                var records = consumer.poll(Duration.ofMillis(300));
                if (!announced && !consumer.assignment().isEmpty()) {
                    ready("consumer");
                    announced = true;
                }
                for (var record : records) {
                    var header = record.headers().lastHeader(TRACEPARENT);
                    if (header == null) throw new IllegalStateException("Kafka record missing traceparent");
                    var consume = Span.start(new String(header.value(), StandardCharsets.US_ASCII));
                    var redis = Span.start(consume.carrier());
                    String failure = readRedis("fault".equals(record.value()));
                    emit(redis, "redis", "Redis HGET",
                            failure == null ? "库存缓存读取成功" : "Redis HGET 返回 " + failure,
                            failure, Map.of("transport", "redis", "redis_command", "HGET"));
                    emit(consume, "kafka-consumer", "Kafka consume",
                            failure == null ? "库存事件处理成功" : "库存事件处理失败，Redis 证据已记录",
                            null, attributes(record.partition(), record.offset()));
                }
                if (!records.isEmpty()) consumer.commitSync(Duration.ofSeconds(3));
            }
        }
    }

    private String readRedis(boolean fault) throws IOException, InterruptedException {
        var command = new ProcessBuilder("redis-cli", "-s", required("TRACE_CHAIN_REDIS_SOCKET"), "-e", "--raw",
                "HGET", fault ? "pilot:wrong-type" : "pilot:inventory", "sku").redirectErrorStream(true).start();
        if (!command.waitFor(4, TimeUnit.SECONDS)) {
            command.destroyForcibly();
            return "RedisCommandTimeout";
        }
        try (var output = command.getInputStream()) {
            String detail = new String(output.readNBytes(1024), StandardCharsets.UTF_8);
            if (command.exitValue() == 0) return null;
            return detail.contains("WRONGTYPE") ? "WRONGTYPE" : "RedisCommandError";
        }
    }

    private void emit(Span span, String service, String operation, String message, String error,
                      Map<String, String> attributes) {
        var event = new LinkedHashMap<String, Object>();
        event.put("trace_id", span.traceId());
        event.put("span_id", span.spanId());
        event.put("parent_span_id", span.parentId());
        event.put("timestamp", span.startedAt());
        event.put("duration_ms", Duration.ofNanos(System.nanoTime() - span.startedNanos()).toMillis());
        event.put("service", service);
        event.put("operation", operation);
        event.put("message", message);
        event.put("status", error == null ? "ok" : "error");
        event.put("error_type", error);
        event.put("attributes", attributes);
        try {
            var request = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + eventPort + "/chain-spans"))
                    .timeout(Duration.ofSeconds(3)).header("Content-Type", "application/json")
                    .header("X-Trace-Pilot-Key", token)
                    .POST(HttpRequest.BodyPublishers.ofByteArray(JSON.writeValueAsBytes(event))).build();
            if (HTTP.send(request, HttpResponse.BodyHandlers.discarding()).statusCode() != 200) {
                throw new IOException("pilot event sink rejected span");
            }
        } catch (IOException e) {
            throw new IllegalStateException("could not deliver pilot span", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("interrupted delivering pilot span", e);
        }
    }

    private Map<String, String> attributes(int partition, long offset) {
        return Map.of("transport", "kafka", "topic", topic,
                "partition", Integer.toString(partition), "offset", Long.toString(offset));
    }

    private Properties kafkaProperties() {
        var properties = new Properties();
        properties.put("bootstrap.servers", bootstrap);
        return properties;
    }

    private static ApplicationConfig application(String role) {
        var application = new ApplicationConfig("longjw-trace-" + role);
        application.setQosEnable(false);
        return application;
    }

    private static void reply(HttpExchange exchange, int status, Map<String, ?> data) throws IOException {
        byte[] body = JSON.writeValueAsBytes(data);
        exchange.getResponseHeaders().set("Content-Type", "application/json");
        exchange.sendResponseHeaders(status, body.length);
        exchange.getResponseBody().write(body);
    }

    private static void ready(String role) {
        System.out.println("TRACE_READY " + role);
    }

    private static String required(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) throw new IllegalArgumentException("Set " + name);
        return value;
    }

    private static int port(String name, String fallback) {
        return Integer.parseInt(System.getenv().getOrDefault(name, fallback));
    }

    private record Span(String traceId, String spanId, String parentId, String flags, long startedAt, long startedNanos) {
        static Span start(String traceparent) {
            var parsed = CONTEXT.matcher(traceparent == null ? "" : traceparent);
            if (!parsed.matches() || parsed.group(1).equals("0".repeat(32)) || parsed.group(2).equals("0".repeat(16))) {
                throw new IllegalArgumentException("Missing or invalid traceparent");
            }
            byte[] identifier = new byte[8];
            RANDOM.nextBytes(identifier);
            return new Span(parsed.group(1), HexFormat.of().formatHex(identifier), parsed.group(2), parsed.group(3),
                    System.currentTimeMillis(), System.nanoTime());
        }

        String carrier() {
            return "00-" + traceId + "-" + spanId + "-" + flags;
        }
    }
}
