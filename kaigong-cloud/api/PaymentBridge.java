import com.kaizhang.pay.alipay.*;
import com.kaizhang.pay.config.Config;
import com.kaizhang.pay.gateway.*;
import com.kaizhang.pay.http.Json;
import com.kaizhang.pay.xorpay.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

/** Server-only adapter. Keeps keys in the process environment, never in client payloads. */
public final class PaymentBridge {
    public static void main(String[] args) throws Exception {
        Map<String, Object> values = Json.parseObject(new String(System.in.readAllBytes(), StandardCharsets.UTF_8));
        Map<String, String> data = new HashMap<>();
        values.forEach((k,v) -> data.put(k, (String)v));
        boolean direct = "alipay".equals(System.getenv("KG_PROVIDER"));
        PaymentGateway gateway;
        AlipayClient client = null;
        if (direct) {
            var config = AlipayConfig.fromEnv();
            config.validate();
            if (config.getSellerId().isBlank() || config.getPublicKey().isBlank()) {
                throw new IllegalStateException("Required merchant identity or public key missing");
            }
            var keys = AlipayKeys.of(config.getPrivateKey(), config.getPublicKey());
            client = new AlipayClient(config, keys);
            gateway = new AlipayGateway(config, client, keys);
        } else if ("xorpay".equals(System.getenv("KG_PROVIDER"))) {
            var config = Config.fromEnv();
            config.validate();
            gateway = new XorpayPaymentGateway(new XorpayClient(config), config);
        } else throw new IllegalArgumentException("Unsupported gateway");

        Map<String, Object> result = new LinkedHashMap<>();
        switch (args[0]) {
            case "check" -> result.put("provider", gateway.id());
            case "create" -> {
                var order = gateway.createOrder(new CreateOrderCommand(data.get("id"),
                    "开工云 Pro 30天", data.get("amount"), data.get("buyer")));
                if (direct && !data.get("id").equals(order.platformOrderId())) throw new IllegalStateException();
                result.put("qr",order.qrCode());
                result.put("reference",order.platformOrderId());
            }
            case "notify" -> {
                if (!gateway.verifyNotify(data)) {
                    result.put("verified",false);
                    break;
                }
                NotifyInfo info = gateway.parseNotify(data);
                if (info == null) throw new IllegalArgumentException();
                result.put("verified",true);
                result.put("id",info.orderId());
                result.put("trade",direct ? info.transactionId() : info.platformOrderId());
                result.put("paid",info.paid());
                result.put("amount",info.amount());
                result.put("ack",gateway.notifyAckBody());
            }
            case "query" -> {
                if (client == null) throw new IllegalArgumentException("Direct only");
                // Preserve original signed response evidence, not just PayState.PAID.
                var response = client.query(data.get("id"));
                result.put("id",response.get("out_trade_no"));
                result.put("trade",response.get("trade_no"));
                result.put("amount",response.get("total_amount"));
                result.put("paid",Set.of("TRADE_SUCCESS","TRADE_FINISHED").contains(response.get("trade_status")));
            }
            default -> throw new IllegalArgumentException();
        }
        System.out.print(Json.write(result));
    }
}
