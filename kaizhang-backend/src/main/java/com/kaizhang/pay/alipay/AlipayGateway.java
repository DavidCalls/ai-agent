package com.kaizhang.pay.alipay;

import java.math.BigDecimal;
import java.util.Map;

import com.kaizhang.pay.gateway.CreateOrderCommand;
import com.kaizhang.pay.gateway.CreatedOrder;
import com.kaizhang.pay.gateway.NotifyInfo;
import com.kaizhang.pay.gateway.PayState;
import com.kaizhang.pay.gateway.PaymentGateway;
import com.kaizhang.pay.http.Json;
import com.kaizhang.pay.money.Amount;

/**
 * 支付宝开放平台（当面付）的网关实现。
 *
 * <p>把官方的四个接口包成统一契约：
 * <ul>
 *   <li>下单 → {@code alipay.trade.precreate}，拿 {@code qr_code} 渲染二维码；</li>
 *   <li>回调 → 验签 + 四项校验（订单号、金额、seller_id、app_id）；</li>
 *   <li>查单 → {@code alipay.trade.query}；</li>
 *   <li>退款 → {@code alipay.trade.refund}；关单 → {@code alipay.trade.close}。</li>
 * </ul>
 *
 * <p>回调里只有 {@code TRADE_SUCCESS} / {@code TRADE_FINISHED} 才算付款成功，
 * {@code TRADE_CLOSED} 是「关了」不是「付了」——两者搞混就会白发货。
 */
public class AlipayGateway implements PaymentGateway {

    private static final String TRADE_SUCCESS = "TRADE_SUCCESS";
    private static final String TRADE_FINISHED = "TRADE_FINISHED";
    private static final String TRADE_CLOSED = "TRADE_CLOSED";

    private final AlipayConfig config;
    private final AlipayClient client;
    private final AlipayKeys keys;

    public AlipayGateway(AlipayConfig config, AlipayClient client, AlipayKeys keys) {
        this.config = config;
        this.client = client;
        this.keys = keys;
    }

    public static AlipayGateway of(AlipayConfig config) {
        AlipayKeys keys = AlipayKeys.of(config.getPrivateKey(), config.getPublicKey());
        return new AlipayGateway(config, new AlipayClient(config, keys), keys);
    }

    @Override
    public String id() {
        return "alipay";
    }

    @Override
    public String notifyUrl() {
        return config.getNotifyUrl();
    }

    /** 支付宝认这 7 个字符：多一个空格、少一个字符，它都会当成失败然后重投。 */
    @Override
    public String notifyAckBody() {
        return "success";
    }

    @Override
    public CreatedOrder createOrder(CreateOrderCommand command) {
        String amount = Amount.normalize(command.amount());
        CreatedOrder created = client.precreate(command.orderId(), command.subject(),
                amount, config.getTimeoutExpress());
        return new CreatedOrder(created.platformOrderId(), created.qrCode(),
                created.expiresIn(), created.amount());
    }

    @Override
    public PayState query(String orderId, String platformOrderId) {
        String outTradeNo = platformOrderId == null || platformOrderId.isBlank() ? orderId : platformOrderId;
        Map<String, Object> node = client.query(outTradeNo);
        return toPayState(Json.str(node, "trade_status"));
    }

    @Override
    public void close(String orderId, String platformOrderId) {
        client.close(platformOrderId == null || platformOrderId.isBlank() ? orderId : platformOrderId);
    }

    @Override
    public void refund(String orderId, String platformOrderId, String amount) {
        String outTradeNo = platformOrderId == null || platformOrderId.isBlank() ? orderId : platformOrderId;
        String normalized = Amount.normalize(amount);
        client.refund(outTradeNo, normalized, outRequestNo(outTradeNo, normalized), "用户申请退款");
    }

    // ─────────────────────────────────────────────── 回调

    /**
     * 验签 + 商户身份校验。
     *
     * <p>官方要求验签之后还要校验四项，其中两项（订单号存在、金额一致）要看本地订单，
     * 在服务层做；剩下两项（app_id、seller_id 是不是我们）在这一层做。
     */
    @Override
    public boolean verifyNotify(Map<String, String> form) {
        if (form == null || form.isEmpty()) {
            return false;
        }
        if (!AlipaySign.verifyNotify(form, keys)) {
            return false;
        }
        String appId = form.get("app_id");
        if (appId == null || !appId.equals(config.getAppId())) {
            return false;
        }
        String sellerId = form.get("seller_id");
        if (!config.getSellerId().isEmpty()
                && (sellerId == null || !sellerId.equals(config.getSellerId()))) {
            return false;
        }
        return true;
    }

    @Override
    public NotifyInfo parseNotify(Map<String, String> form) {
        String outTradeNo = form.get("out_trade_no");
        String totalAmount = form.get("total_amount");
        String tradeStatus = form.get("trade_status");
        if (outTradeNo == null || outTradeNo.isBlank() || totalAmount == null || totalAmount.isBlank()) {
            return null;
        }
        boolean paid = TRADE_SUCCESS.equals(tradeStatus) || TRADE_FINISHED.equals(tradeStatus);
        boolean closed = TRADE_CLOSED.equals(tradeStatus);
        String paidTime = form.get("gmt_payment");
        if (paidTime == null || paidTime.isBlank()) {
            paidTime = form.get("notify_time");
        }
        return new NotifyInfo(
                outTradeNo,
                totalAmount,
                form.get("trade_no"),
                form.get("trade_no"),
                paidTime,
                form.get("buyer_id") != null ? form.get("buyer_id") : form.get("buyer_logon_id"),
                paid,
                closed,
                form);
    }

    // ─────────────────────────────────────────────── 内部工具

    private static PayState toPayState(String tradeStatus) {
        if (tradeStatus == null) {
            return PayState.UNKNOWN;
        }
        return switch (tradeStatus) {
            case TRADE_SUCCESS, TRADE_FINISHED -> PayState.PAID;
            case "WAIT_BUYER_PAY" -> PayState.UNPAID;
            case TRADE_CLOSED -> PayState.CLOSED;
            default -> PayState.UNKNOWN;
        };
    }

    /**
     * 退款请求号：同一个订单 + 同一个金额 → 同一个请求号 → 支付宝只退一次。
     *
     * <p>这样「重试同一次退款」天然幂等；「退两笔不同金额」用两个不同请求号。
     */
    private static String outRequestNo(String outTradeNo, String amount) {
        String cents = new BigDecimal(amount).movePointRight(2).toPlainString();
        return outTradeNo + "-" + cents;
    }
}
