package com.kaizhang.pay.service;

import java.util.Collection;

/**
 * 订单存储。
 *
 * <p><b>生产环境请换成数据库实现</b>：order_id 上建唯一索引，
 * 状态翻转（PAYING → PAID）放在一条事务里，靠唯一索引 + 条件更新保证只发一次货。
 * 这里的内存实现只够本地跑通和单测用——进程一重启订单就没了。
 */
public interface OrderStore {

    OrderRecord find(String orderId);

    void save(OrderRecord record);

    Collection<OrderRecord> all();
}
