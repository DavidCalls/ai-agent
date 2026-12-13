# 开张 · 落地页

「开张」是 AI 部署与运维平台的产品页。纯静态，没有构建步骤。

## 本地看

```bash
cd kaizhang-landing && python3 -m http.server 8000
# 打开 http://127.0.0.1:8000
```

页面用了 ES module，**双击 `index.html` 打不开**（浏览器会拦 `file://` 的 module 请求），必须走 http。

## 结构

| 文件 | 说明 |
|---|---|
| `index.html` | 主页（首屏 → 控制台 → 部署 → 护栏 → 告警 → 接入 → 问答 → 结尾） |
| `PLAN.md` | 页面计划：kind、发牌结果（hero / 配色 / 字体 / 节奏 / 按钮 / 标记）、逐屏计划、voice card、事实来源 |
| `privacy.html` / `terms.html` | 隐私说明与使用条款 |
| `names.json` | 品牌名的查重记录（kit 的规矩：名字要搜过、留档） |
| `favicon.svg` | 三根横条的标记，最后一根是强调色 |
| `assets/` | design-taste-frontend 的界面套件（CSS / JS / 片段）+ 我们自己写的两个 moment |
| `assets/moments/kaizhang-deploy/` | GSAP 场景一：部署的六步在一次滚动里走完 |
| `assets/moments/kaizhang-guardrail/` | GSAP 场景二：三道护栏在一次滚动里过一遍 |
| `vendor/gsap.min.js` / `vendor/ScrollTrigger.min.js` | GSAP 3.15.1，本地加载，无 CDN 依赖 |
| `.taste-skill/` | 收尾门禁的状态与豁免说明 |

## 两个 GSAP 场景怎么写的

它们是 kit 原生的 moment 模块（`data-moment` 挂载，`mount(root, opts, lib)` 默认导出），
不是页面自己的脚本。两条硬规矩：

1. **滚动动效只许长在 moment 区块里。** 全页只有这两个区块跟滚动走，其余部分保持静止
   （首屏入场 + 悬停层）。这是 kit 的 house rule，门的检查器也按这个判。
2. **场景只用 `position: sticky` 停住，不用 GSAP 的 `pin`。** ScrollTrigger 只负责算进度，
   把进度映射到「走到第几步」；时间轴用 `scrub` 跟着滚动走。

没有脚本、开了「减少动效」和手机上，两个场景都直接显示完成态：六步全亮、四盏灯全亮；
横轨画满、三个闸口全亮。

GSAP 的入口在 `index.html` 的 `<head>` 里用普通 `<script>` 引入（UMD 包挂到 `window.gsap`），
两个 moment 模块在挂载时取 `window.gsap` 和 `window.ScrollTrigger`。

## 页面上出现的都是真的

511 个接口（端点索引实测）、5 个运维剧本、3 道护栏、6 步部署（`newsite.mjs` 的六步）、
1Panel v2.6.0、EC256、HTTP-01、`POST /websites`。没有客户名、没有评价、没有我们没量过的数字。

## 收尾门禁

```bash
SKILL=~/.config/opencode/skills/design-taste-frontend
node $SKILL/scripts/copy-lint.mjs index.html --kind software
node $SKILL/scripts/gate.mjs index.html
```

门禁的 FAIL 必须清掉；WARN 逐条看过，要么改，要么在报告里说清为什么留着。
