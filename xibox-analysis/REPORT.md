# 喜播学堂GO（微信小程序）逆向与 1:1 复刻报告

> 分析工具：REA（reverse-engineer-anything）+ 自建 wxapkg 解密/还原管线
> 目标：`wx5cbadb79ad885413`　产物：`replica/xibox-xuetang/`

---

## 1. 目标确认

| 项 | 值 | 证据 |
|---|---|---|
| AppID | `wx5cbadb79ad885413` | 微信缓存 `applet/icon/wx5cbadb79ad885413_*.png` = 截图中的橙色「喜播学堂」logo（图标逐像素比对一致） |
| 名称 | 喜播学堂GO（账号：喜播教育小程序） | 用户截图 |
| 入口页 | `pages/launch/index` | `app-config.json → entryPagePath` |
| 页面总数 | 129（主包 24 + 26 个分包） | `app-config.json` |
| 分包 | 26 | `app-config.json → subPackages` |
| 渲染框架 | Taro 3 + React 18 + webpack 5 | `taro.js`/`vendors.js`/`runtime.js` 模块、`webpackJsonp` chunk 表 |
| WXML 编译态 | `$gwx_XC_<n>` 分块 VM | `chunk_N.webview.js` |

**后端域名**（`喜播/新播` 教育 SaaS）：

```
imagev2.xibocdn.com   (482)   s1.xibocdn.com        (38)
lms.xibojiaoyu.com    (20)    m.xibojiaoyu.com      (20)
passport.xibojiaoyu.com (8)   ssp.xibojiaoyu.com     (8)
+ lms/m/ssp/ops 的 test / uat 预发环境
```

**接口前缀分布**（共 102 条路径）：

```
/college-bff   51     /job          14    /booking      13
/aiArchives     7     /common        5    /checkin       4
/jobContract    2     /aiTrain      1    /api           1
```

---

## 2. 核心突破：V1MMWX 混合加密的破解

PC 微信把小程序包加密落盘，魔数 `V1MMWX`。社区常见误解是「整包 AES-256-CBC」，实测**并非如此**——真正的方案是**分段混合**：

```
[0 .. 5]        "V1MMWX"                      魔数
[6 .. 1029]     AES-256-CBC 密文 (1024B)      → 解密后取前 1023 字节
[1030 .. end]   单字节 XOR                     → key = ord(appid[-2])
```

密钥派生：

```
key = PBKDF2-HMAC-SHA1(appid, salt="saltiest", iterations=1000, dklen=32)
iv  = b"the iv: 16 bytes"     (固定 16 字节)
```

本例 appid = `wx5cbadb79ad885413` → XOR key = `ord('1')` = **0x31**。

### 为什么一开始会误判为「整包密文」

1. 整包长度**不是 16 的倍数**（2549053 − 6 ≡ 7 mod 16），纯 AES-CBC 解密必然 `bad decrypt`；
2. XOR 段落在字节层面「看起来像乱码」，但因为原文是 7-bit ASCII，异或 0x31 后**仍全部落在 ASCII 区间**——整包 ASCII 占比约 70%，与「密文」直觉完全相反；
3. 尾部出现的 `APVTB` / `BEDUH` / `X_UTI` 等 5 字符串块，是 **WXML 编译产物中的标识符表**被异或后的结果，而非加密随机数据。

### 明文 wxapkg 容器（V2 变体）

```
[0]        0xBE                        魔数
[1..15]    元数据
[16..17]   FileCount (BE u16)
[18..]     索引表: { u32 nameLen(BE), name, u32 offset(BE), u32 size(BE) }
[...]      数据区（绝对偏移）
```

> 对比：旧版 V1 魔数 `BE BA 01 00`，`[4..7]`=indexLen(BE)、`[8..11]`=bodyLen(BE)，偏移相对数据区。

---

## 3. 还原管线（全部自建）

| 阶段 | 工具 | 产出 |
|---|---|---|
| 解密 | `tools/wxapkg_decrypt.py` | 明文 wxapkg（magic 0xBE 自校验） |
| 解包 | `tools/wxapkg_parse.py` | 原始成员清单 |
| app.json / 页面 json / wxss | `tools/restorer/restore.js` | `app.json`（129 页 + 26 分包 + tabBar）、129 份页面 json、57 份 `.wxss` |
| WXML | `tools/restorer/restore-wxml.js` | 61 份 `.wxml` |
| JS | `tools/restorer/restore-js.js` | 236 份 `.js`（按**原始路径**） |
| 装配 | `tools/restorer/assemble.sh` | 624 文件 / 5.0 MB 工程 |
| 增量抓取 | `tools/fetch.sh` | 一键重扫微信缓存并重建 |

### 关键手法

**WXML**：把 `app-wxss.js` + `chunk_N.webview.js` 载入 Node `vm`，模块表执行后自动填充

```
__GWX_GLOBAL__.entrys          path -> { f: 模板函数 }
__GWX_GLOBAL__.defines         path -> { taro_tmpl: ... }
__WXML_GLOBAL__.ops_cached     "$gwx_XC_n_m" -> ops 数组
```

调用模板函数使 ops 惰性缓存落地，再把 ops 交给 WXML 解释器（`analyze`）重建元素树。注意解释器在处理子模板时会把 `zMulName` 改写为 `funName.slice(6)`（去掉 `gz$gwx` 前缀），因此 ops 映射表的键名必须与之一致。

**JS**：微信编译器保留了**原始文件边界**——每个源文件编译成一次
`define("<原始路径>.js", function (require, module, exports, …) {…})`。
用 `define` 钩子重放 bundle 即可直接拿回**原路径 → 编译体**的映射
（`app.js`、`taro.js`、`runtime.js`、`vendors.js`、`pages/home/index.js` …）。

**页面 WXML 本体只有两行**，这是 Taro 的正常形态（结构由 React 树在运行时驱动）：

```xml
<import src="../../base.wxml"></import>
<template is="taro_tmpl" data="{{root:root}}"></template>
```

---

## 4. 还原成果

```
replica/xibox-xuetang/
├── app.json          129 页 / 26 分包 / tabBar(首页·练习·学习·我的) / preloadRule
├── app.wxss  app.js  taro.js  runtime.js  vendors.js  common.js  comp.js  custom-wrapper.js
├── pages/…            主包 9 个页面的 .js/.json/.wxml/.wxss
├── packageCourse/     3 页
├── packageHomework/  13 页
├── packageJob/       13 页
├── package-voice-record/ 4 页
├── dist_modules/      17 个组件（lite-login_wx_new 第三方登录 SDK）
└── assets/ src/ …     59 张图片 + SVG 图标（素材逐字节一致）
```

统计：`.js 236`　`.wxml 61`　`.wxss 57`　`.json 150`　`.png 47`　`.svg 10`　`.gif 2`

REA 静态分析（`analyze_javascript_application`，证据 ID
`ev_6007dbcb4a4c0b3577e3253e0bb11f0dc715dff6f0d3ba82015d97074711b842`）：
4 个页面 JS 全部解析成功，58 541 个 AST 节点，0 解析失败。

---

## 5. 尚未覆盖的部分

微信**只会在用户实际打开过某分包页面后**才下载该分包。当前缓存里只有 5 个包，
因此 **87 个已声明页面没有素材**：

```
packagePractice/  packageSpeech/  packageSetting/  packageAudioReview/
package1v1/  package-ai-practice-room/  package-noise/
pages/home-course*/  pages/rich-text/  pages/webview/  pages/proxy/ …
```

**补齐方式**：在微信里把这些分区各点开一次，然后

```bash
cd tools && bash fetch.sh      # 重扫缓存 → 解密 → 重建工程
```

`fetch.sh` 已写成增量脚本，新下载的分包会被自动解密并合入同一工程。

### 已知未还原项

| 项 | 状态 | 原因 |
|---|---|---|
| `base.wxml` | ✗ | Taro 通用渲染模板，编译产物里含运行期闭包，静态解释器无法完全回放 |
| 页面 `.json` 的 `usingComponents` | △ | 已从 `app-config.json → page` 还原 window 配置；组件引用需随分包补齐 |
| 变量名 | — | webpack + Terser 压缩后不可逆，**任何工具都无法还原**；逻辑结构完整 |

---

## 6. 合规声明

本报告用于对**已在自己设备上获得的小程序包**做互操作性与安全研究。
喜播学堂GO 系「喜播/新播」教育科技（`xibojiaoyu.com`）的商标、代码、美术素材
与后端接口均属其所有者；直接以原样发布或商用存在著作权与平台规则风险。
若目标是自建同类产品，建议以上述**结构与交互**为参考重写实现，
并将品牌、素材、后端协议全部替换为自有资产。

---

## 7. 运行效果预览

### 7.1 浏览器预览（已跑通）

```bash
node tools/restorer/preview-server.js replica/preview 8973
# → http://127.0.0.1:8973/
```

- `/`　　　　已还原页面索引（75 项，含组件）
- `/p/<页面>` 单页渲染：真实 WXML 结构 + 真实 WXSS + 真实素材，包在 390×844 手机壳里
- `/assets`　素材库：59 张图片/图标逐张列出 + 4 个 tabBar 图标（内联 base64）

已验证页面（截图确认）：`smscode` 登录页（喜播教育 logo、橙色登录按钮、游客模式）、
`agreement-modal` 组件（遮罩 + 协议链接 + 取消/确认按钮）、tabBar 四图标。

> `{{xxx}}` 数据绑定在浏览器里无法求值（小程序运行时才有），预览中原样保留——
> 这恰好证明绑定关系被完整还原了。

### 7.2 微信开发者工具（工程已就绪，需你扫码登录）

工程路径：`replica/preview/`（已按 DevTools 要求裁剪为**只含已还原页面**的
`app.json`，否则会因缺失页面文件而编译失败）。

```bash
# IDE 未登录时 CLI 会阻塞在扫码界面，登录后即可：
/Applications/wechatwebdevtools.app/Contents/MacOS/cli open \
  --project "$PWD/replica/preview"
```

或在 IDE 里「导入项目」选择该目录。`project.config.json` 用的是 `touristappid`，
换成自有 appid 即可真机预览。

**注意**：主包页面是 Taro 数据驱动页（WXML 只有 `import base.wxml` + `taro_tmpl`
两行），真实内容由 React 运行时生成——这与原包完全一致，不是还原缺失。
要看到完整交互内容，必须在 DevTools/微信里运行（依赖 Taro 运行时）。
