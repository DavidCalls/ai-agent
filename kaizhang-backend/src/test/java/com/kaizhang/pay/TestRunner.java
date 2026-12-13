package com.kaizhang.pay;

import com.kaizhang.pay.alipay.AlipayGatewayTest;
import com.kaizhang.pay.alipay.AlipaySignTest;
import com.kaizhang.pay.http.Json;
import com.kaizhang.pay.service.PayOrderServiceTest;
import com.kaizhang.pay.xorpay.AmountTest;
import com.kaizhang.pay.xorpay.XorpaySignTest;

/**
 * 测试入口：{@code java -cp out/test:out com.kaizhang.pay.TestRunner}
 *
 * <p>这台机器上 Maven 拉不到依赖（TLS 被网络掐断），所以测试自带动手断言，
 * 不依赖 JUnit——跑起来只需要 javac + java。
 */
public final class TestRunner {

    private TestRunner() {
    }

    public static void main(String[] args) {
        int failed = 0;
        failed += run("签名（与 Python 侧交叉验证）", XorpaySignTest::run);
        failed += run("金额规整", AmountTest::run);
        failed += run("回调幂等", PayOrderServiceTest::run);
        failed += run("支付宝 RSA2 签名（与官方 SDK 规则对齐）", AlipaySignTest::run);
        failed += run("支付宝回调验签与幂等", AlipayGatewayTest::run);
        failed += run("JSON 解析", TestRunner::jsonTest);

        if (failed > 0) {
            System.out.println("\n✗ " + failed + " 组测试失败");
            System.exit(1);
        }
        System.out.println("\n✓ 全部测试通过");
    }

    private static int run(String name, Runnable body) {
        try {
            body.run();
            System.out.println("  ✓ " + name);
            return 0;
        } catch (Throwable t) {
            System.out.println("  ✗ " + name + " —— " + t.getMessage());
            return 1;
        }
    }

    private static void jsonTest() {
        var obj = Json.parseObject("{\"status\":\"ok\",\"aoid\":\"abc\",\"expires_in\":7200,"
                + "\"info\":{\"qr\":\"https://qr.alipay.com/x\"},\"ok\":true,\"nil\":null}");
        Assert.assertEquals("status", "ok", Json.str(obj, "status"));
        Assert.assertEquals("aoid", "abc", Json.str(obj, "aoid"));
        Assert.assertEquals("expires_in", 7200, Json.intValue(obj, "expires_in", 0));
        Assert.assertEquals("嵌套的 qr", "https://qr.alipay.com/x", Json.str(Json.obj(obj, "info"), "qr"));
        Assert.assertEquals("true", Boolean.TRUE, obj.get("ok"));
        Assert.assertEquals("null", null, obj.get("nil"));
        Assert.assertEquals("写回去再读", "ok", Json.str(Json.parseObject(Json.write(obj)), "status"));
        // 引号和中文不能被写坏
        var tricky = Json.parseObject("{\"name\":\"开张 \\\"标准版\\\"\"}");
        Assert.assertEquals("转义引号", "开张 \"标准版\"", Json.str(tricky, "name"));
    }
}
