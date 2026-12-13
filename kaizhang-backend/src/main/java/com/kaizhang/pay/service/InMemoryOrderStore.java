package com.kaizhang.pay.service;

import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 内存版订单存储（本地开发/单测用）。
 *
 * <p>上生产请换成数据库实现，理由见 {@link OrderStore}。
 */
public class InMemoryOrderStore implements OrderStore {

    private final Map<String, OrderRecord> byOrderId = new ConcurrentHashMap<>();

    @Override
    public OrderRecord find(String orderId) {
        return orderId == null ? null : byOrderId.get(orderId);
    }

    @Override
    public void save(OrderRecord record) {
        byOrderId.put(record.getOrderId(), record);
    }

    @Override
    public Collection<OrderRecord> all() {
        return List.copyOf(byOrderId.values());
    }
}
