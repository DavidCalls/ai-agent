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
        PAYING, PAID, REFUNDED
    }

    private final String orderId;
    private final String aoid;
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
}
