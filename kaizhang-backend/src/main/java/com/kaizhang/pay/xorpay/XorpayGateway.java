package com.kaizhang.pay.xorpay;

import java.util.Map;

import com.kaizhang.pay.xorpay.dto.CreateOrderRequest;
import com.kaizhang.pay.xorpay.dto.CreateOrderResult;

/**
 * XorPay 网关接口。
 *
 * <p>抽一层接口是为了让业务层能脱开网络做测试（测试里用假实现），
 * 也方便以后换成别的聚合支付商。
 */
public interface XorpayGateway {

    /** 统一下单，返回二维码内容。 */
    CreateOrderResult createOrder(CreateOrderRequest request);

    /** 按平台订单号查单。 */
    Map<String, Object> queryByAoid(String aoid);

    /** 按商户订单号查单。 */
    Map<String, Object> queryByOrderId(String orderId);

    /** 退款。 */
    void refund(String aoid, String price);
}
