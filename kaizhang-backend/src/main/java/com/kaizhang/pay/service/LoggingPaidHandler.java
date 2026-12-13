package com.kaizhang.pay.service;

import java.util.Map;

/**
 * 默认的「已支付」处理：只打日志。
 *
 * <p>接入方请实现自己的 {@link PaidHandler}（Spring 里加一个 {@code @Component} 实现即可，
 * 会覆盖掉这个默认实现），把「开通套餐 / 发货 / 加额度」写在这里。
 */
public class LoggingPaidHandler implements PaidHandler {

    @Override
    public void onPaid(OrderRecord order, Map<String, String> detail) {
        System.out.println("[开张收款] 【默认发货钩子】订单 " + order.getOrderId()
                + " 已支付，金额 " + order.getPrice() + "，渠道流水 " + detail.get("transaction_id")
                + " —— 请实现自己的 PaidHandler");
    }
}
