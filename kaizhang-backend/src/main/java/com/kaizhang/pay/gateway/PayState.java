package com.kaizhang.pay.gateway;

/**
 * 平台侧的交易状态（各家都归一化成这四种）。
 */
public enum PayState {

    /** 已付款。 */
    PAID,

    /** 还在等用户付款。 */
    UNPAID,

    /** 交易关闭（超时未付、或全额退款）。 */
    CLOSED,

    /** 查不到 / 状态不认识。 */
    UNKNOWN
}
