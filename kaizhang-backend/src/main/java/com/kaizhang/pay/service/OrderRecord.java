package com.kaizhang.pay.service;

import java.time.Instant;

/**
 * 一笔订单。
 *
 * <p>状态只有三个：PAYING（已下单未支付）、PAID（已支付）、REFUNDED（已退款）。
 * 回调会被重投 6 次，所以「PAID」这个翻转必须是幂等的——见 {@link #markPaid}。
 */
public class OrderRecord {

    public enum State {
        PAYING, PAID, REFUNDED, CLOSED
    }

    private final String orderId;
    /** 平台侧单号：XorPay 的 aoid / 支付宝的 out_trade_no（下单时还没有 trade_no）。 */
    private volatile String aoid;
    private final String name;
    private final String price;
    private final String orderUid;
    /** 下单时拿到的二维码内容。只有下单接口给，查询接口不给，所以要自己留着。 */
    private volatile String qr;
    private volatile State state = State.PAYING;
    private volatile String transactionId;
    private volatile String bankType;
    private volatile String buyer;
    private volatile String paidPrice;
    private volatile String paidTime;
    private volatile Instant createdAt = Instant.now();
    private volatile Instant paidAt;

    public OrderRecord(String orderId, String aoid, String name, String price, String orderUid) {
        this.orderId = orderId;
        this.aoid = aoid;
        this.name = name;
        this.price = price;
        this.orderUid = orderUid;
    }

    /**
     * 标记为已支付。
     *
     * @return true 表示「这一次真的翻转了状态」（也就是这次才该发货）；
     *         false 表示重复回调，调用方不要再发货。
     */
    public synchronized boolean markPaid(String paidPrice, String paidTime,
                                          String transactionId, String bankType, String buyer) {
        if (state == State.PAID || state == State.REFUNDED) {
            return false;
        }
        this.state = State.PAID;
        this.paidPrice = paidPrice;
        this.paidTime = paidTime;
        this.transactionId = transactionId;
        this.bankType = bankType;
        this.buyer = buyer;
        this.paidAt = Instant.now();
        return true;
    }

    /**
     * 标记为已关闭（支付宝的 TRADE_CLOSED：超时未付、或全额退款）。
     *
     * <p>已经付过的不动——那说明是全额退款，状态该由退款流程改成 REFUNDED。
     *
     * @return true 表示「这一次真的翻转了状态」
     */
    public synchronized boolean markClosed() {
        if (state != State.PAYING) {
            return false;
        }
        this.state = State.CLOSED;
        return true;
    }

    /**
     * 补上平台侧单号（支付宝的 trade_no 要等付款成功回调才有）。
     *
     * <p>已经有值就不覆盖——先到的那个才是准的。
     */
    public synchronized void attachPlatformOrderId(String platformOrderId) {
        if (platformOrderId != null && !platformOrderId.isBlank() && (aoid == null || aoid.isBlank())) {
            this.aoid = platformOrderId;
        }
    }

    public synchronized boolean markRefunded() {
        if (state != State.PAID) {
            return false;
        }
        this.state = State.REFUNDED;
        return true;
    }

    public String getOrderId() {
        return orderId;
    }

    public String getAoid() {
        return aoid;
    }

    public String getName() {
        return name;
    }

    public String getPrice() {
        return price;
    }

    public String getOrderUid() {
        return orderUid;
    }

    public String getQr() {
        return qr;
    }

    public void setQr(String qr) {
        this.qr = qr;
    }

    public State getState() {
        return state;
    }

    public boolean isPaid() {
        return state == State.PAID || state == State.REFUNDED;
    }

    public String getTransactionId() {
        return transactionId;
    }

    public String getBankType() {
        return bankType;
    }

    public String getBuyer() {
        return buyer;
    }

    public String getPaidPrice() {
        return paidPrice;
    }

    public String getPaidTime() {
        return paidTime;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getPaidAt() {
        return paidAt;
    }

    /** 存盘用的键值视图。 */
    public java.util.Map<String, Object> toMap() {
        return FileOrderStore.view(this);
    }

    /** 从存盘的键值视图还原。 */
    public static OrderRecord fromMap(java.util.Map<String, Object> m) {
        String orderId = String.valueOf(m.get("orderId"));
        OrderRecord r = new OrderRecord(
                orderId,
                (String) m.get("aoid"),
                (String) m.get("name"),
                (String) m.get("price"),
                (String) m.get("orderUid"));
        r.setQr((String) m.get("qr"));
        r.transactionId = (String) m.get("transactionId");
        r.bankType = (String) m.get("bankType");
        r.buyer = (String) m.get("buyer");
        r.paidPrice = (String) m.get("paidPrice");
        r.paidTime = (String) m.get("paidTime");
        String state = (String) m.get("state");
        if ("PAID".equals(state)) {
            r.state = State.PAID;
        } else if ("REFUNDED".equals(state)) {
            r.state = State.REFUNDED;
        }
        return r;
    }
}
