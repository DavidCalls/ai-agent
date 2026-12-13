# 开张 · 收款服务（XorPay 支付宝当面付）

对接 [XorPay](https://xorpay.com/doc/) 的 **支付宝当面付**：`pay_type=alipay`。
PC 网页生成二维码 → 用户用支付宝扫 → 回调到我们这边 → 发货。

- 语言：Java 17，**零第三方依赖**（只用 JDK 自带的 `HttpServer` / `HttpClient`）
- 金额全程字符串，不碰 `double` / `float`
- **app secret 只在服务端**，任何接口响应和日志里都不会出现它

> **为什么不用 Spring Boot**：这台机器上 Maven 拉不到依赖——阿里云镜像 TLS 握手被网络掐断，
> 换 Maven Central 后 Maven 自己的老 `SSLSocket` 通路依然被掐（同一台机器上 `curl` 和
> `java.net.http` 都通，只有 Maven 的传输层不通）。与其交付一份在这里编译不了的代码，
> 不如用 JDK 自带的 HTTP 服务写成零依赖的：现在就能编译、跑测试、验证签名。
> 想要 Spring Boot 的话，`xorpay/` 和 `service/` 两个包是框架无关的，搬过去即可。

---

## 零、已经验证过的部分（用真实账号跑通了）

| 环节 | 结果 |
|---|---|
| 签名 | 与官方文档的同一组参数在 Python 侧算出来做交叉验证，Java 单测直接断言 |
| 真实下单 | `POST /api/pay/orders` → 拿到 `aoid` 和支付宝二维码链接 |
| 回调验签 | 用 Python 独立算出的签名打回服务端 → 200，订单翻成 `PAID`，`transaction_id` / `bank_type` 都取到 |
| 幂等 | 同一笔回调重复打 3 次，全部 200，**发货钩子只被调用 1 次** |
| 错误映射 | 拿假 aid 打真实接口 → 正确回 `aid_not_exist` + 「去后台确认 appid 拼写」 |

> ⚠️ 验证过程中踩到的两个真坑，都已修掉：
> 1. **密钥从截图上读错了一位**（截图末尾是 `…0166d8`，实际是 `…0166d6d8`）。
>    正确做法是去后台页面读 DOM，不要从截图里认——写错一位就是 `sign_error`。
> 2. **收到的签名多一个尾部换行就整单丢失**。代理/网关偶尔会带一个换行进来，
>    严格逐字节比较会判失败 → 回调被忽略 → 用户付了钱却没发货。
>    现在比较前会修剪收到的签名两头的空白。

---

## 一、先把账号开起来（这一步要花钱，你自己来）

XorPay 支持个人开通，不需要营业执照。开通费和费率：

| 项 | 金额 | 说明 |
|---|---|---|
| 开通费 | **¥100 一次性** | 不退 |
| 微信/支付宝官方费 | 线下 0.38% / 线上 0.6% | 从收款金额里扣 |
| XorPay 平台费 | 1.2% / 1% / 0.8% / 0.6% | 体验版/基础版/标准版/高级版，**从账户余额扣** |
| 套餐费 | ¥0 / ¥10 / ¥30 / ¥60 每月 | 按版本 |
| 结算 | T+1 工作日到银行卡 | 资金不经 XorPay，不是二清 |
| 个人限额 | 微信单笔 2W / 单日 5W；**支付宝单笔 1K / 单日 5W** | 个体户或公司无限额 |

> ⚠️ 两件事容易踩：
> 1. **平台费是从余额里扣的**，余额不足会直接 `fee_error`，收款就失败。
> 2. **权限 30 天不用会被回收**，闲置渠道记得去后台点一下「续期/签约状态」。

开通入口：<https://xorpay.com/main> → 注册 → 实名 → 进件。
办公照片拍居住或办公地即可；微信审核几分钟，支付宝几小时；任一渠道进件成功即视为开通。
后台拿到 **appid（aid）** 和 **app secret**：<https://xorpay.com/main#/conf>

---

## 二、配置

用环境变量注入，别把 secret 写进仓库：

```bash
export XORPAY_AID=你的appid
export XORPAY_SECRET=你的app_secret
export XORPAY_NOTIFY_URL=https://你的域名/api/pay/notify   # 必须是公网可达
export XORPAY_ADMIN_TOKEN=你自己生成的随机串              # 退款接口的令牌，不配则退款接口关闭
```

编译和运行（只要 JDK 17+，不需要 Maven）：

```bash
./build.sh     # 编译到 out/
./test.sh      # 跑测试（签名 / 金额 / 回调幂等 / JSON）
./run.sh       # 起服务，默认 8080
./run.sh --check   # 只检查配置对不对，不起服务
```

编译产物也可以打成 jar：

```bash
jar --create --file kaizhang-backend.jar --main-class com.kaizhang.pay.Main -C out/main .
java -jar kaizhang-backend.jar
```

---

## 三、接口

### 1. 创建订单（前端调这个）

```http
POST /api/pay/orders
Content-Type: application/json

{ "name": "开张 · 标准版", "price": "50.00", "orderId": "202612130001", "orderUid": "a@b.com" }
```

```json
{
  "orderId": "202612130001",
  "aoid": "dfa20e231xf64069a615ecfme0m27x26",
  "name": "开张 · 标准版",
  "price": "50.00",
  "state": "PAYING",
  "qr": "https://qr.alipay.com/baxbe6067atdzqfdxjcq20ff",
  "transactionId": null,
  "bankType": null,
  "paidTime": null
}
```

**前端拿 `qr` 渲染二维码**（任何 QR 库都行），或者在手机端直接跳这个地址拉起支付宝 App。
> 如果用的是「聚合A」通道，跳转前要加前缀才能拉起 App：
> `alipays://platformapi/startapp?appId=20000067&url=<qr 的 URL 编码>`

同一个 `orderId` 重复调用不会重复下单，直接返回原订单。

### 2. 支付回调（XorPay 调我们）

```http
POST /api/pay/notify
Content-Type: application/x-www-form-urlencoded

aoid=...&order_id=...&pay_price=50.00&pay_time=...&more=...&detail={...}&sign=...
```

固定返回 `ok`（HTTP 200）。

### 3. 查订单

```http
GET  /api/pay/orders/{orderId}          # 读本地
POST /api/pay/orders/{orderId}/confirm   # 兜底：主动去 XorPay 查一次
```

### 4. 退款（管理接口）

```http
POST /api/pay/orders/{orderId}/refund
X-Admin-Token: <XORPAY_ADMIN_TOKEN>
Content-Type: application/json

{ "price": "50.00" }
```

一个订单最多退 50 次，累计不超过原金额；订单得是 `success` 状态。

---

## 四、前端怎么用（PC 页面的完整链路）

```js
// 1) 下单：只传商品名、金额、订单号。app secret 不出服务端。
const res = await fetch('/api/pay/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: '开张 · 标准版',
    price: '50.00',            // 字符串，两位小数
    orderId: '202612130001',   // 唯一
    orderUid: 'a@b.com',
  }),
});
const order = await res.json();
if (!res.ok) {
  // 后端已经把 status / message / action 填好了，直接展示 action
  showError(`${order.message} —— ${order.action}`);
} else {
  renderQr(order.qr);          // 任何 QR 库都能渲染这个字符串
}

// 2) 轮询状态（回调可能因为网络问题收不到，所以前端要能自己确认）
const timer = setInterval(async () => {
  const r = await fetch(`/api/pay/orders/${order.orderId}`, { method: 'GET' });
  const s = await r.json();
  if (s.state === 'PAID') { clearInterval(timer); onPaid(); }
  if (s.state === 'REFUNDED') { clearInterval(timer); onRefunded(); }
}, 3000);
```

手机端不想显示二维码时，直接跳 `order.qr` 拉起支付宝 App：

```js
// 聚合A 通道要加前缀
location.href = `alipays://platformapi/startapp?appId=20000067&url=${encodeURIComponent(order.qr)}`;
```

---

## 五、回调为什么必须幂等（最容易出事的地方）

XorPay 收不到 HTTP 200 就会按 **1 / 2 / 4 / 16 / 64 / 300 分钟**重投 **6 次**。
同一笔订单的回调会被处理很多遍，所以：

- 验签 → 幂等 → 金额核对，顺序不能反；
- 状态翻转（`PAYING → PAID`）和发货动作，只在**第一次**回调时执行一次；
- 回调里 `pay_price`、`pay_time` 必须用**收到的原始字符串**参与验签，重新格式化（把 `50.0` 改成 `50.00`）会导致验签失败。

本项目用 `OrderRecord.markPaid()` 返回 `true/false` 来区分「第一次」和「重复」，
只有 `true` 才调 `PaidHandler.onPaid()`。单测 `PayOrderServiceTest` 覆盖了这条。

**接你自己的业务**：实现 `PaidHandler` 接口加一个 `@Component`，默认的 `LoggingPaidHandler` 会被覆盖：

```java
@Component
public class MyPaidHandler implements PaidHandler {
    @Override
    public void onPaid(OrderRecord order, Map<String, String> detail) {
        // 开套餐 / 发货 / 加额度——记得自己保证幂等
        subscriptionService.activate(order.getOrderUid(), order.getName());
    }
}
```

---

## 五、签名（核心）

参数值按固定顺序**纯字符串**拼接 → UTF-8 → MD5 → 32 位小写十六进制。
不包含参数名、不包含 `+` 号、不做 URL 编码。

| 接口 | 拼接顺序 |
|---|---|
| 统一下单 / 收银台 | `name + pay_type + price + order_id + notify_url + secret` |
| 条码支付 | `name + pay_type + price + order_id + notify_url + barcode + secret` |
| 订单查询 query2 | `order_id + secret` |
| 退款 | `price + secret` |
| 回调验签 | `aoid + order_id + pay_price + pay_time + secret` |

`XorpaySignTest` 里的期望值是用官方文档的同一组参数在 Python 侧算出来的，
两边实现必须一致——签名的每个字对不上，订单就下不了。

---

## 六、报错怎么查

出问题时先看返回里的 `status` 字段。服务端已经把「什么意思 + 下一步做什么」填好了：

```json
{ "error": "xorpay_error", "status": "fee_error",
  "message": "XorPay 账户余额不足",
  "action": "去 xorpay.com 充值——平台手续费是从余额里扣的，不是从官方渠道费里扣" }
```

| status | 含义 | 怎么办 |
|---|---|---|
| `fee_error` | XorPay 余额不足 | 去 xorpay.com 充值（平台费从余额扣） |
| `sign_error` | 签名错误 | 核对拼接顺序、secret 有没有空格、price 是不是两位小数字符串、MD5 是否小写 |
| `missing_argument` | 缺参数 | 检查 name/pay_type/price/order_id/notify_url/sign |
| `pay_type_error` | 支付类型错 | 只能是 native/jsapi/alipay/cashier/wechat_barcode/alipay_barcode |
| `order_exist` | 同 order_id 参数不同 | 换 order_id |
| `order_expire` | 订单过期 | 换 order_id 重新下单 |
| `alipay_api_error` + `ACQ.ACCESS_FORBIDDEN` | 支付宝没签约 | 去支付宝 App 签约 |
| `alipay_api_error` + `aop.invalid-app-auth-token` | 授权过期 | 后台「支付宝资料 → 第 3 步」重新扫码授权 |
| `order_error` | 退款订单不是 success | 确认已支付再退 |
| `price_error` | 退款超原金额 | 检查累计退款 |

---

## 七、上生产前要做的

1. `OrderStore` 换成数据库实现：**`order_id` 上建唯一索引**，状态翻转放在事务里。
   现在这个内存实现进程一重启订单就没了。
2. `notify_url` 必须是公网可达的 HTTPS 地址；服务要常驻（回调会重投 6 次，最晚 300 分钟后还有一投）。
3. `XORPAY_SECRET` 只在服务端环境变量里；任何前端代码、日志、异常信息里都不能出现。
4. 退款接口务必配上 `XORPAY_ADMIN_TOKEN`，并接上你的登录鉴权——现在只有一个静态令牌。
5. 加个定时任务扫「超过 10 分钟还是 PAYING」的订单，主动调 `/confirm` 兜底。
6. `alipay` 单笔限额个人身份只有 1K——要做大额收款得用个体户或公司主体。

---

## 八、目录

```
kaizhang-backend/
├── build.sh / test.sh / run.sh
└── src/
    ├── main/java/com/kaizhang/pay/
    │   ├── Main.java             # 入口：读环境变量、装配、起服务
    │   ├── api/                  # 对外的接口（方法+路径+参数 → 响应），框架无关
    │   ├── config/Config.java    # aid / secret / notify_url / admin_token
    │   ├── http/                 # HTTP 服务（com.sun.net.httpserver）+ 极简 JSON
    │   ├── service/              # 下单、回调、查单、退款 + 订单存储 + 发货钩子
    │   └── xorpay/               # 客户端、签名、金额、错误码表、DTO
    └── test/java/com/kaizhang/pay/
        ├── TestRunner.java       # 测试入口（自带断言，不依赖 JUnit）
        ├── xorpay/               # 签名交叉验证、金额规整
        └── service/              # 回调幂等
```

**框架无关的部分**：`xorpay/`（签名、金额、客户端、错误码）和 `service/`（下单、回调、查单、退款）
都不碰任何框架，直接搬到 Spring Boot 里就能用；`api/` 和 `http/` 是这次为了零依赖自己写的薄层。
