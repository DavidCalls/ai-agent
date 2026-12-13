# 开张 · 落地页计划

**第 1 行 · kind**：`software`（SaaS / 开发者工具 / AI）
**第 2 行 · deal**：

- hero：`collage`（`deal.mjs --type software --has ui`）— 文字在左，产品控制台窗口在右六列，被画框的右缘和下缘切掉，左下角压一张审计回执小卡
- palette：`white-link-blue`（Sheet and biro）— 白底 + 单一蓝强调色，为 SaaS 与开发者工具做的一组
- type：`geist`（Geist + Geist Mono）— 精确、平、快，给开发者工具、AI 和基础设施
- radius：`sharp`（开发者工具用尖角）
- buttons：`solid`
- mark：`stack`（三根横条，像刚挂上门板的招牌）
- nav：`nav-split`（**重发**：这一页没有照片，nav-mega 的图片卡放不下，改成 nav-split 不带面板）
- footer：`footer-dark`
- close：`close-type`
- rhythm：`dark-band`（控制台那一屏承载最强的画面，用 `.ground-inverse`）
- grounds：`sky` 作画框的亮底，`topglow` 只裹住导航与首屏
- moments：两个自己写的 GSAP 场景 —— `kaizhang-deploy`（部署六步）、`kaizhang-guardrail`（三道护栏）；页面 8 屏，长页配两个
- effect：无

**Voice**：`technical-dry`（copy-registers.md 2）
**Pairs**：准，不冷；确定，不响
**Person**：买家得到的用「你」，我们做的事用「我们」；产品本身在功能句里当主语
**Sentences**：大多 12 到 28 字；每个区块有一句长的，负责解释
**Humour**：首屏、护栏、接入三处都没有
**House words**：面板、剧本、护栏、客户空间、审计链；每次都写这几个词
**Never**：不拿形容词自夸，不玩产品名的双关，不摆一排数字

**sections**：

| # | id | 一个想法 | 画面 | 屏 |
|---|---|---|---|---|
| 0 | hero | 写完只是开始 | 控制台窗口（自己的 `.kz-win`，多云资源列表）+ 审计回执小卡 | 1 |
| 1 | `console` | 产品本体：云资源、凭据、审计链在一个窗口里 | app-frame：列表（kit `ui-win`）+ 打开项（kit `ui-term`） | 1 |
| 2 | `deploy` | AI 部署的 6 步 | **GSAP 场景一**：左六步、右站点状态灯 | 1 |
| 3 | `guardrail` | AI 的三道护栏 | **GSAP 场景二**：一条横轨三个拦截点 | 1 |
| 4 | `hosting` | 主机商的 AI 告警 | kit `chat` 片段（客户问 → 平台答，带来源） | 1 |
| 5 | `api` | API 接入 | kit `code` 片段（TS SDK 调用） | 1 |
| 6 | `faq` | 接入前你要问的五件事 | 全部展开，无折叠 | 1 |
| 7 | close | 申请接入开张 API | footer.closing | 1 |

**两个 GSAP 场景怎么跑**：不用 sticky 停住，场景在**自己的那一屏里**搭起来——这一屏从屏幕下方
滚上来的时候，六步一行行点亮、四盏灯一盏盏亮（场景一），横轨从左画到右、三个闸口依次亮起
（场景二）。ScrollTrigger 只负责把滚动进度映射到「走到第几步」，`scrub: 0.5` 跟着滚动走。
不 pin（kit 的规矩：场景只用 `position: sticky`，而这一屏不占位），所以也不留 sticky 的空位。

**只动颜色，不动文字的灰度**：文字一旦被压暗，对比度就不合格（首轮门禁就是这么挂的），
所以进度走的是一个 CSS 变量 `--kz-c`，颜色在两套都合规的色之间插值：步骤的左边框和序号从
灰变蓝，状态灯的边框和底色从灰变蓝，文字始终是墨色或合规的灰。

**事实来源**（全部真实，无编造）：5 个运维剧本、3 道护栏、6 步部署、3 个云厂商
（阿里云 / 腾讯云 / 七牛云）、EC256 证书、HTTP-01 挑战。

**对外口径**：只讲多云。1Panel 是内部适配器（工具层最厚的一层，511 个端点），整页不出现——
理由写在设计文档 §2.1：把商品和实现绑死，等于把自己降级成某个工具的插件。

**不能编的东西**：客户名、评价、案例数、成功率、任何统计。页面上一个都没有。
