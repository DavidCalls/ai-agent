# 墨笺 AI 润色优化 — 代码阅读笔记

分支：`feature/ai-polish-optimization`（从 `main` @ `5911b8c` 切出）
仓库：`https://github.com/DavidCalls/Mojian.git`

## 0. 本分支已完成的工作

### 流式输出（已完成，并且修好了三个真 bug）

#### 根因

最初的实现看着没问题，实测一次就报错「模型返回 0，原文没有改动」。
查下来的结论是三个独立的问题叠在一起：

1. **`didReceiveResponse:` 用了 task 级签名，data task 根本不回调它。**
   `NSURLSession` 对 data task 只调
   `URLSession:dataTask:didReceiveResponse:completionHandler:`。
   用 task 级那个签名的后果是：
   - 状态码永远是 0（所以显示「模型返回 0」）
   - 没有 disposition，任务**永远不结束**（所以错误状态界面一直转）
   改成 data task 级签名之后，状态码和收尾都正常了。

2. **纯 JSON 回答没有当成一个整体读。**
   流式回答是一行行 `data:` 帧；服务器如果忽略 `stream` 直接回一整包 JSON，
   那一包没有换行，按行切分的逻辑永远切不出来。
   现在：读到的东西先按帧试，试不出来就整包按 JSON 解析，
   并且把这包文字也照样作为一块送给界面。

3. **错误状态没有真正上报。**
   原来非 2xx 时直接 `completionHandler(NSURLSessionResponseCancel)`，
   于是任务被取消，`didCompleteWithError:` 带着 `NSURLErrorCancelled` 回来，
   而取消是被直接忽略的，错误就永远到不了界面。
   现在错误状态也把 body 读完，把服务器给的原因和真实状态码一起报出来。

#### 现在的实现

- `Sources/TYPolishStream.{h,m}`（Mac）：请求带 `"stream": true`，
  按 `data:` 帧逐块解析，兼容 `delta.content` / `message.content` / 数组分片，
  也兼容服务器忽略 `stream` 直接回一整包 JSON 的情况。
- `windows/internal/polish/`（Windows）：同一套规则，单独成包，
  这样在 Mac 上也能跑它的测试。
- 原生 → 前端新增 `polishChunk` 回调，前端边收边把文字显影出来。

#### 一个容易再犯的坑

`NSURLSession` **不持有**自己的 delegate（是 weak）。
所以 `TYPolishStream` 在请求期间要自己保活，否则第一个字节还没到就没了。
类里用 `selfKeepAlive` 解决了这点。

### 侧边栏可关闭（已完成）

- 原来 `command("outline")` 只会把 `state.sidebar` 设成 `true`，所以只能开不能关。
- 现在改成：**点当前已打开的面板 = 收起，点别的面板 = 切换**。
- 侧边栏右上角新增 × 按钮；`Esc` 也能收起；`Cmd/Ctrl+Shift+O` 切换。
- macOS 的「显示」菜单跟随实际状态更新：
  「显示侧边栏 / 隐藏侧边栏」文字切换，大纲/文档/文件树带勾选状态。

### 界面重做（已完成）

拆成三个新样式表，与原有 `editor.css` 并存：

| 文件 | 内容 |
|---|---|
| `design-system.css` | 设计变量（纸、墨、朱砂）、按钮三档（ghost/soft/solid）、焦点环、四套主题 |
| `sidebar.css` | 侧边栏：朱砂印、页签下划线、当前标题高亮、关闭按钮 |
| `polish.css` | 润色面板：流式显影、笔尖游标、思考中的墨点、差异着色、风格选择器 |

按钮不再是一块平色：主按钮有渐变、顶部内高光、投影，
按下时下沉并加深；次按钮有实体渐变面和描边；
ghost 按钮只在 hover 时浮起一层朱砂雾。

### 润色风格预设（已完成）

七档：默认 / 更简洁 / 更正式 / 更口语 / 更学术 / 更生动 / 只纠错。
以一段提示词追加到 system message 后面，下一轮生效。

### 顺手修的 bug（已完成）

- `polishedRaw()` 原来靠嗅探模型输出（`/\n\n/` 命中就当结构化）来决定是否补空行，
  单段落润色容易多插空行。现在按目标类型（标题/引用/段落）决定排版。

### 测试（已完成）

润色链路此前零测试，现在有四层，全部接进 `tests/smoke.sh`：

| 测试 | 覆盖 |
|---|---|
| `tests/polish_stream_test.m` | 原生 SSE 读取规则：delta/message/数组分片、注释行、`[DONE]`、坏 JSON、跨包拼接 |
| `tests/polish_stream_e2e_test.m` | 真的连一个本地服务器：流式、纯 JSON、500、404、请求里带了 `stream:true` |
| `tests/polish_stub_server.py` | 上面两个测试用的本地假服务器 |
| `tests/app_polish_test.m` | **跑真正的 app**：对着假服务器点一次润色，确认界面收到的是分块文字 |
| `windows/internal/polish/polish_test.go` | Windows 端同一套规则 |

`tests/app_polish_test.m` 是关键的一层：它跑的是打包出来的 app，
走菜单触发润色，然后读页面报告的状态，确认 `chunks >= 2` 且有文字。
没有这一层，前面的单元测试全绿也照样可能整个链路是断的。

页面的 `debugState()` 里也加了一段润色状态（`chunks` / `chars` / `error` / `done`），
方便排查，也是上面那个测试读的东西。

---

## 1. 代码结构


```
typora-offline/
├── Sources/                       Mac 宿主（Objective-C / Cocoa + WKWebView）
│   ├── main.m                     入口
│   ├── TYAppDelegate.{h,m}        应用生命周期、菜单、文件对话框
│   ├── TYWindowController.{h,m}   主窗口；内含 AI 润色的 HTTP 调用
│   ├── TYProduct.{h,m}            产品名「墨笺」与窗口标题
│   └── TYSetting.{h,m}            NSUserDefaults 读写封装
├── Resources/Editor/              编辑器前端（Mac / Windows 共用）
│   ├── index.html                 页面骨架 + 菜单 + 润色面板 DOM
│   ├── editor.js   (1799 行)      全部前端逻辑
│   ├── markdown.js  (967 行)      Markdown 解析/渲染
│   ├── editor.css   (696 行)
│   └── vendor/                    katex、mermaid
├── windows/main.go  (659 行)      Windows 宿主（Go + WebView2）
├── tests/                         markdown.test.js、smoke.sh、open_md.sh、title_test.m
├── build.sh / build-windows.sh    打包脚本
└── evidence/                      对照截图
```

## 2. AI 润色现状（已实现，功能完整）

### 2.1 前端 `Resources/Editor/editor.js`

| 位置 | 内容 |
|---|---|
| `state` 顶部 | `polishJob / polishTarget / polishText / polishOrigin / polishPrevious / polishHistory / polishPending / polishRound / polishTurns` |
| `polishTarget()` L726 | 三种作用域：`source`（源码模式选区）、`block`（选中段落/标题/引用）、`document`（全文） |
| `polishedRaw()` L754 | 把润色结果按目标类型重新包回 Markdown（标题加 `#`、引用加 `>`） |
| `POLISH_SYSTEM` L772 | 系统提示词，要求返回 `<<<MARKDOWN>>>` + `<<<NOTES>>>` 两段 |
| `unwrapPolish()` L774 | 剥 `<think>` 块、剥 ```` ```markdown ```` 围栏 |
| `splitPolish()` L782 | 切分 `<<<MARKDOWN>>>` / `<<<NOTES>>>` |
| `diffSequences()` | LCS 差异算法（行级 + 字符级） |
| `renderDiffHTML()` / `charDiffHTML()` | 差异着色渲染 |
| `notesFromDiff()` L~890 | 模型没给 NOTES 时，从 diff 反推调整说明 |
| `trimPolishHistory()` L910 | 历史裁剪：最多 6 轮、总长 ≤ 14000 字 |
| `sendPolish()` L956 | 组装 messages → `post("polish", {id, messages})` |
| `beginPolish()` L~990 | 首轮：发送「请润色下面的 Markdown」 |
| `continuePolish()` | 后续轮：追加用户指令 |
| `applyPolish()` L~1010 | 回写原文，带「原文已变化则不替换」的保护 |
| `polishResult` L1678 | 接收 native 返回，更新轮次、diff、NOTES |

面板 DOM 在 `index.html` L~96-140：状态栏、模型配置表单、轮次线程、继续输入框、替换原文 / 再试一次。

### 2.2 Mac 宿主 `Sources/TYWindowController.m`

| 方法 | 行 | 内容 |
|---|---|---|
| `polishSessionReady` | 601 | `ephemeralSessionConfiguration`，request 超时 60s、resource 90s |
| `cancelPolish` | 609 | 用 `polishSerial` 自增做取消/串行控制 |
| `chatURLFromBase:` | 616 | 只允许 http/https |
| `finishPolish:error:text:` | 627 | 回 JS `window.mojian.polishResult({id, text|error})` |
| `polishMessagesFromData:fallbackText:` | 633 | 校验 role ∈ {system,user,assistant} |
| `startPolish:` | 655 | 组 body `{model, messages}`，总长上限 48000 |
| `polishErrorMessage:status:` | 713 | 404 特判、解析 `error.message`、截断 180 字 |
| `polishTextFromJSON:` | 736 | 兼容 `content` 为 string 或 array-of-parts |
| `handlePolishResponse:...` | 757 | 状态码 / 超时 / 空返回处理 |

配置存 `NSUserDefaults`：`aiBase` / `aiKey` / `aiModel`。

### 2.3 Windows 宿主 `windows/main.go`

同构实现：`polishMessages()` L281、`startPolish()` L~314、`chatURL()` L384、
`requestPolish()` L393、`polishHTTPError()` L436。配置在 `h.cfg`。

### 2.4 双端一致性

两端都实现了同一套协议，因此**任何润色行为的改动都必须同时改 Objective-C 和 Go**，否则 Mac / Windows 行为分叉。这是本次优化最大的结构性约束。

## 3. 可优化点（按收益/风险排序）

### P0 — 正确性与稳健性

1. **无流式输出**：整段返回，用户要等模型全部生成完才看到结果。
   长文润色（接近 16000 字上限）体感最差。
   → 改 `stream: true` + SSE 解析，两端都要做；前端可边收边显示。

2. **首轮把整段原文塞进 user message，后续每轮都重发全文**
   `trimPolishHistory` 只裁历史，但**当前稿**始终在最后一条 assistant 消息里，
   加上 `POLISH_SYSTEM` 和历史，越到后面请求体越接近 2×全文。
   16000 字上限 + 14000 字历史 ≈ 32000 字 ≈ 接近 48000 上限，
   再多一轮就可能撞上限被拒。
   → 改为「只发增量指令 + 上一稿」或「只发 diff 摘要」，或把 `max_tokens`/上限调高并做真正的预算控制。

3. **没有重试**：网络抖动 / 5xx 直接失败，只给「模型没有连上」。
   → 加指数退避重试（仅对可重试错误：超时、5xx、429）。

4. **`polishTask` 单槽**：连续两次润色会 cancel 前一个任务，靠 `polishSerial` 兜底，
   但 `finishPolish:` 里 `serial == 0` 的判断让「取消后误回调」静默丢失——
   这部分逻辑正确，但**缺少用户可见的「已取消」反馈**。

5. **密钥明文存 `NSUserDefaults`**：`aiKey` 直接落盘。
   → 至少移到 Keychain（Mac），Windows 用 DPAPI。这是安全项，不改功能。

### P1 — 体验

6. **没有润色风格选择**：只有一套 system prompt。
   → 加「简洁 / 正式 / 口语 / 学术 / 翻译」等预设，作为 system prompt 前缀或独立参数。

7. **没有选区/全文以外的范围**：比如「只润色当前章节」「润色选中的句子」。
   已有 `block` 作用域，可以再细分。

8. **NOTES 依赖模型输出**：模型不给就用 diff 反推（`notesFromDiff`），
   反推质量一般（只看首 6 条差异）。
   → 可把 diff 摘要也喂回模型，让它写 NOTES；或把 `notesFromDiff` 的阈值调优。

9. **`polishedRaw` 的结构判断靠正则**：
   ```js
   var structured = /(^|\n)#{1,6}\s|(^|\n)[>*\-]\s|(^|\n)\d+\.\s|\n\n/.test(cleaned);
   ```
   模型返回里只要有一个空行就判定为「结构化」，然后整段前后拼 `\n\n`。
   对单段落润色容易多插空行。
   → 按 `target.kind` 决定是否补空行，而不是看模型输出长什么样。

10. **diff 算法是 O(n·m) LCS**：行级 + 字符级都调过阈值（400000 / 40000），
    超阈值退化成整段 del+ins。可以换 Myers diff，O(ND) 且大段相似时快很多。

### P2 — 工程

11. **两端重复实现**：ObjC 和 Go 各写一遍润色逻辑，已经有分叉风险
    （比如 Go 端 `polishMessages` 的 role 过滤、错误文案与 ObjC 是否完全一致需要核对）。
    → 把「组 prompt / 解析响应 / 错误映射」下沉到 `Resources/Editor` 之外的共享描述，
    或至少加一份跨端行为对照测试。

12. **缺测试**：`tests/` 里只有 markdown / smoke / title 测试，润色链路无测试。
    → 加一组「假模型服务」测试：起一个本地 HTTP stub 模拟 OpenAI 兼容接口，
    覆盖首轮 / 续轮 / 应用 / 取消 / 错误各分支，Mac 与 Windows 各跑一遍。

## 4. 建议的落地顺序

```
阶段 1（不改变架构，先拿收益）
  · 流式输出（SSE）+ 前端增量显示
  · 重试与超时分级
  · polishedRaw 空行策略修正
  · 补测试：本地 stub 模型服务

阶段 2（结构收敛）
  · 统一 prompt 组装与响应解析（消除 ObjC/Go 双写分叉）
  · 请求体预算控制（真正的 token 预算，而不是字符数上限）

阶段 3（能力扩展）
  · 润色风格预设
  · 范围细分（章节 / 句子）
  · 密钥迁移 Keychain / DPAPI
```

## 5. 注意

- `build.sh` 依赖 Xcode 命令行工具的 `clang`，Windows 侧依赖 Go 1.23。
- 打包机上的模型密钥在系统偏好设置里，不进安装包。
- `evidence/` 里是本机对照截图，不随安装包分发。

### 5.1 构建产物必须随每次提交上传

这是本仓库的既定约定，`.gitignore` 已经把它写死了：

```gitignore
build/*
!build/Mojian-*.app/
!build/Mojian-*.app/**
!build/Mojian-Windows-x64-*/
!build/Mojian-Windows-x64-*/**
!build/Mojian-Windows-x64-*.zip
```

即 `build/` 默认忽略，但白名单放行 `.app` 和 `Windows-x64` 目录。

**因此：每次提交都必须包含重新构建的产物。**

改代码时按这个顺序做：

```bash
# 1. 改代码
# 2. 重新构建两个平台
./build.sh            # → build/Mojian-1.0.0.app
./build-windows.sh    # → build/Mojian-Windows-x64-1.0.0/
# 3. 连同产物一起提交
git add -A
git commit -m "..."
```

注意事项：

- `Mojian.exe` 每次重新编译字节都会变（Go 的 build id 不同），
  这是正常的，不要当成意外改动 revert 掉。
- macOS 的 `.app` 里包含二进制和 `Resources/`，改动前端或宿主都要重新构建。
- 两端产物都要更新，避免仓库里的安装包与源码不一致。
- `evidence/` 仍在忽略列表里，对照截图不随安装包分发。
