# 声间 Studio 本地版设计

已确认：独立产品页面＋本地 API；外部大模型 API 生成文案，本地 SoulX-Podcast 合成；账号与真实订阅后续接入。

## 交付与边界
- 单机创作工作台，监听 127.0.0.1:7861。独立 FastAPI 应用提供静态 HTML/CSS/JS 和同源 JSON API，复用现有模型模块。
- 两位主播支持文件上传、浏览器录音、试听、填写逐字参考文本、保存音色；FFmpeg 转单声道 WAV，校验大小、时长、静音。
- 普通话、四川话、河南话、粤语分别选择；方言模型未齐全时明确不可用，不模拟成功。
- 外部文案服务使用可配置的 OpenAI 兼容 Chat Completions 地址、模型、Key；设置仅保存在本地，Key 不返回前端。用户可直接手写文案。
- 文案按 S1/S2 分段编辑，提交后冻结任务快照。后台单任务串行推理，状态、阶段、进度、音频与错误保存在 SQLite，刷新可恢复；重启将中断任务标记失败。
- 作品可以试听、下载和重新载入文案；用量展示真实已生成音频时长。无虚假账号、订阅付款或扣费。
- 本地文件与录音不发送给文案供应商。只有用户点击生成文案后才发送输入的话题与写作要求。

## 模块与接口
studio/store.py 管理 SQLite 数据；studio/media.py 校验并转码；studio/llm.py 调外部文案服务；studio/engine.py 串行模型推理；studio/app.py 定义路由；studio/static/ 为独立工作台。

GET /api/bootstrap 返回 voices、jobs、models、settings、stats。
POST /api/voices 接受 multipart file/name/transcript，返回 id/name/transcript/duration/audio_url/builtin。
POST /api/voices/demo 添加自带两位示例音色；DELETE /api/voices/{id} 删除未被运行任务使用的自定义音色。
GET /api/voices/{id}/audio 返回参考 WAV。
POST /api/settings 保存 base_url/model/api_key（空 Key 保留原值，clear_key=true 清除）。
POST /api/script 接受 topic/minutes/style/speaker_names/accents，返回 title/dialogue；dialogue 为 [{speaker:'S1',text:'…'}]。
POST /api/jobs 接受 title/voice_ids/accents/dialogue/seed，返回任务。accents 使用 mandarin/sichuan/henan/cantonese。
GET /api/jobs 返回任务数组；GET /api/jobs/{id} 查询；GET /api/jobs/{id}/audio 下载作品。
任务包含 id/title/status/progress/stage/dialogue/voice_ids/accents/created_at/audio_url/duration/error，状态 queued/running/completed/failed。
models={base:bool,dialect:bool}；settings={base_url,model,has_key}；stats={completed,seconds}。

## 视觉与交互

### 配色体系（Apple 语义令牌）
全部颜色走语义令牌，浅色与暗色只换令牌、不换结构。

- **分组背景反转**：页面取分组灰，卡片取白——这是 Apple 布局"读起来像 Apple"的关键。浅色 `--ground #F2F2F7` / `--surface #FFFFFF`；苹果黑 `--ground #131316`（base）/ `--surface #1D1D20`（elevated），**不是纯黑反转**。
- **文字层级**：`label` / `label-2` / `label-3`。正文与次要文字均 ≥ 4.5:1；`label-3` 只用于装饰性元信息（≥3:1）。
- **强调色只有一个**：Apple systemBlue。浅色 `--tint #007AFF`，玻璃底上的文字另取 `#0057B3`（压在蓝色玻璃上 5.2:1）；暗色 `#4DA3FF`，配深色文字 6.2:1。
- **次要色**：systemTeal，用于主播二身份与状态——浅色 `#00707A`，暗色 `#66D4E0`。
- **hairline 分割线**：`rgba(60,60,67,.13)`，不用 1px 实心灰。
- 环境底色只做中性偏冷渐变供玻璃折射，不做彩色晕染。

### 外观切换
顶栏提供日/月按钮，切换浅色与苹果黑，选择写入 `localStorage`，首次访问跟随系统。`<head>` 内联脚本在首帧前落定 `data-theme`，避免暗色用户看到一次白闪。切换时整页做 340ms 淡入淡出，不做亮度硬跳。

### 两层材质（Liquid Glass）
- **功能层用玻璃，内容层不用**：顶栏、按钮、弹窗、提示条是玻璃；工作台面板、卡片、列表一律不透明白面 + 阴影分层。玻璃上不叠玻璃——顶栏里的按钮改用中性片。
- **玻璃基元 `.gbtn`**：半透明着色底 + `backdrop-filter: saturate(180%) blur(20px)` + 135° 四段渐变边缘光（上左最亮 → 侧面淡 → 右下再亮 → 暗侧描边，形成倒角读感）+ 顶部高光 + 浮起阴影。伪元素用 `z-index:-1`、`isolation:isolate`，保证没有 backdrop-filter 时层叠关系依然成立。
- **折射**：引入 Apple 的 `refraction.js`（vendored 到 `studio/static/`，不引 npm 依赖），用 `data-refract` 把玻璃背后的内容在边缘真正**弯折**。Chromium 走 backdrop 模式（实时跟随滚动）；Safari/Firefox 若无源则退化为普通模糊玻璃。
- 主操作（生成对话 / 生成播客 / 保存）是**蓝色调玻璃胶囊**，强调色加在背景上而非字形上。
- 弹窗是**玻璃弹出层**：外层玻璃 + 内层不透明卡片，页面内容在其后被模糊并折射弯折。
- 降级：`prefers-reduced-transparency` 换不透明填充；`@supports not (backdrop-filter)` 换不透明回退（不是更透的纯色）。

### 控件
- 表单控件采用填充式字段：靠浅填充 + 可见标签识别，不依赖达不到 3:1 的描边；聚焦时才出现实色描边与焦点环。
- 图标一律为内联描边 SVG（无字符代替图标），同组内要么全有要么全无。
- 强调色加在背景而非字形上。
- 每个可点控件都有按下反馈（`scale(.96~.98)`，120–160ms）。
- 破坏性操作（删除音色、删除段落）使用 danger 角色色。

### 动效
- 首屏交错入场：面板 fade-up 依次 60/140/220ms；主标题按行从下往上升起。
- 悬停上浮：卡片 2px + 阴影加深；聚光：光斑跟随指针照亮主播卡片；乱码解码用于作品数与累计时长。
- 制作中：制作面板边缘流光（conic-gradient + mask），表达"正在跑"。
- 弹窗：14px 上移 + 0.965 缩放进入；遮罩模糊淡入。
- 外观切换：整页 340ms 淡入淡出。
- 进场用 `--ease-out cubic-bezier(.32,.72,0,1)`，离场更快更轻。
- `prefers-reduced-motion: reduce` 时全部动画与过渡降为瞬时，元素仍完整可见，聚光关闭。

### 可达性
- 文本对比度全部 ≥ 4.5:1；非文本控件 ≥ 3:1；字号下限 11px；字重仅用 400/500/600。
- 弹窗：打开时焦点移入，关闭时焦点回到触发元素；Esc 可关闭。
- 任务状态变化通过 `aria-live` 播报；按钮进行中标记 `aria-busy`。
- 移动端触控目标 ≥ 44×44px。
- 响应式断点：375 / 760 / 1180 / 1500px。
- 无装饰性仪表数据，所有统计均来自真实作品。

### 缓存
本地工作台的前端是就地改的。静态资源必须发 `Cache-Control: no-cache`，否则浏览器启发式缓存会继续提供旧 `app.js` / `style.css`。

## 合成质量
成片好不好听，主要由三件事决定：文案、采样参数、参考音频。链路必须给这三件事都留出调节口。

### 采样参数（对齐原生 API）
原生 API 暴露 `temperature / top_k / top_p / repetition_penalty / seed`，工作室链路必须同样可调，不能写死。
- temperature 默认 0.75（原生默认 0.6，略偏表现力）；界面给四档：克制 0.55 / 自然 0.75 / 生动 0.95 / 放飞 1.15
- top_k 100、top_p 0.9、repetition_penalty 1.25，与原生一致
- seed 不写死：每期随机并记进任务记录，可复现；写死会让每期共用同一套语调

### 写稿提示词
情感来自文案的节奏与标点，合成模型只负责念出来。提示词必须要求：每段 20–45 字、说人话、用标点驱动语气、两人真正在对话、情绪有起伏、标题具体。
单段超过 90 字会让模型赶着念完、语调变平——写稿与提交都拦，编辑器实时显示每段字数。

### 参考音频
上传的录音先做 `highpass 70Hz + loudnorm(-20 LUFS)`：浏览器录音普遍电平低、带低频隆隆声，直接喂克隆模型会又闷又没起伏。

### 段间拼接
模型每段末尾自带的静音长短不一（实测 100–620ms），直接拼起来节奏忽长忽短。做法是每段先裁掉多余首尾静音（保留 60ms 起音、80ms 收尾），再统一补 160ms 间隔，每段首尾 5ms 淡入淡出去爆音。

### 长度上限
文案服务的 `max_tokens` 必须给足：思考模型会先花掉两千多 token（adaptive thinking 不可关闭），预算给少了正文会被截断成半截 JSON，表现为 502。

## 验证

真实上传 WAV 与浏览器录音格式转码；损坏文件/静音/超限拒绝；缺 Key 明确提示；外部服务无效 JSON 不覆盖用户稿件；任务并发串行、重启恢复、数据库持久化、Key 脱敏；使用示例音色走一次真实本地合成和浏览器下载。外部供应商真实调用需用户配置自己的 Key。

前端行为另有 `tests/recorder-race.cjs`：抽取 `app.js` 中录音相关代码在无 `document`/`window` 的沙箱内执行，验证录音竞态（迟到的回调不得覆盖已选文件或停止更新的录音轨道）。录音区代码不得引用 `document`、`window`、`console` 或计时器以外的浏览器全局。

浏览器实测：浅色 / 苹果黑双主题、375 / 390 / 760 / 1180 / 1440 断点、`prefers-reduced-motion` 与 `prefers-reduced-transparency`、弹窗焦点进出、⌘↵ 提交、边缘流光、聚光、真实本地合成全链路。

