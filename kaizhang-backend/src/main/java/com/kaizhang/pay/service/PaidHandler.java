package com.kaizhang.pay.service;

import java.util.Map;

/**
 * 「订单已支付」之后的业务动作钩子。
 *
 * <p>这就是接入方真正要写的地方：开通套餐、发货、加额度……默认实现只打日志，
 * 请替换成你自己的实现（并且保证幂等——回调会被重投 6 次）。
 */
public interface PaidHandler {

    void onPaid(OrderRecord order, Map<String, String> detail);
}
