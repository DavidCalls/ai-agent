# Implementation ledger
Ruling: Use an isolated worktree and reuse .venv and model directory via symlinks — preserve the working installation and avoid duplicate downloads.
Ruling: Execute the approved design without another approval loop — the user selected the proposed independent page/local API approach.
Ruling: No cloud speech recognition in this version — user authorized external text generation, not transferring personal voice recordings.
Ruling: Native browser frontend avoids new JS dependencies; same-origin API keeps local setup simple.

## 前端重构（2026-12-12）
Ruling: 保留已确认的配色与三栏布局，只把"平面工具"升级为有材质与层次的音频工作台；不动后端契约。
Ruling: 不引入 refraction.js——台账已定"不新增 JS 依赖"，且整幅顶栏的折射在视觉上不可见；改为实现边缘光与高光，材质成立。
Ruling: 输入框改用 Apple 填充式字段。1px 描边达不到非文本对比度 3:1，靠填充 + 可见标签识别控件，聚焦时才显形描边。
Ruling: 珊瑚橘实心按钮底色由 `#C65339` 压到 `#B9482F`——白字对比度从 4.43 升到 5.21，满足 4.5:1；品牌色 `#C65339` 仍用于描边、徽标与高光。
Ruling: 字号下限提到 11px、字重只用 400/500/600，对齐 Apple 档位；原 9.5/10/10.5px 一律上调。
Ruling: 部分 WebKit 内核在 `showModal()` 时不派发 `open` 事件，因此弹窗聚焦改为 `showModal()` 之后同步聚焦，不依赖该事件。
Ruling: 录音区代码必须能在无 `document`/`window` 的沙箱内执行（tests/recorder-race.cjs），新能力一律放在该区域之外，区内引用区域外函数用 `typeof` 守卫。

新增能力：删除自定义音色、拖拽上传录音、录音计时与电平条、作品音频显示真实时长、⌘↵ 提交、任务状态 aria-live 播报、`aria-busy` 忙碌态、乱码解码统计数字。

## 配色与暗色重构（2026-12-12）
Ruling: 原「米白纸面 + 珊瑚橘色晕」的配色被判定色差脏。改用 Apple 的**分组背景反转**——页面取分组灰 `#F2F2F7`、卡片取白，环境底色只留中性渐变供玻璃折射，撤掉彩色晕染。
Ruling: 配色全部改走 Apple 语义令牌（`--ground`/`--surface`/`--label`/`--separator`/`--tint`…），浅色与暗色只换令牌不换结构，以后加主题不用碰组件规则。
Ruling: 苹果黑按 Apple 的 base/elevated 两级做（`#131316` / `#1D1D20`），不做纯黑反转。深色下珊瑚橘提亮为 `#E9765C` 并配深色文字（6.59:1）。
Ruling: 外观切换放在顶栏日/月按钮，选择存 `localStorage`，首次访问跟随系统；`<head>` 内联脚本在首帧前落定 `data-theme`，避免暗色用户看到一次白闪。
Ruling: 主题切换做 340ms 整页淡入淡出（apple-design：不要亮度硬跳）。
Ruling: 静态资源补 `Cache-Control: no-cache`。此前浏览器启发式缓存会继续提供旧 `app.js` / `style.css`——本地改前端却不生效，踩过一次。
Ruling: 不引入 refraction.js。整幅顶栏的折射在视觉上不可见，且台账已定"不新增 JS 依赖"；改为实现边缘光与高光，材质成立。

动效：新增聚光（光斑跟随指针照亮主播卡片）与外观切换淡入淡出；既有交错入场、按行显现、悬停上浮、边缘流光、乱码解码保留。



## 液态玻璃重构（2026-12-12）
Ruling: 强调色由珊瑚橘改为 Apple systemBlue（#007AFF / #4DA3FF）。次要色由鼠尾草改为 systemTeal。品牌不该自带一个与系统色系无关的色相。
Ruling: 上一轮拒绝引入 refraction.js 的理由是"整幅顶栏的折射看不见"且"不新增 JS 依赖"。本轮改为把玻璃下沉到按钮、弹窗、提示条——这些位置背后有内容，折射看得见。依赖约束用 vendored 文件（复制 `refraction.js` 到 `studio/static/`，附 LICENSE）满足，不进 package.json。
Ruling: 玻璃只用在功能层。面板、卡片、列表保持不透明白面；玻璃上不叠玻璃——顶栏内的按钮改用中性片。
Ruling: 玻璃按钮用 135° 四段边缘光（上左最亮 → 侧面淡 → 右下再亮 → 暗侧描边）。三段渐变在浅色下读不出倒角，加暗侧才成立。
Ruling: 蓝色玻璃上的文字另取一档 `--tint-on-glass`（浅色 #0057B3），压在 .22 蓝调玻璃上 5.23:1；hover 蓝调上限 .30（4.66:1），再深就跌破 4.5。
Ruling: 弹窗改为玻璃弹出层（外层玻璃 + 内层不透明卡片），页面内容在其后被模糊并折射——这是最直观的液态玻璃时刻。
Ruling: 聚光颜色从珊瑚橘改为蓝色调，避免残留旧品牌色。

## 液态玻璃改用 Clear 变体 + 工作台外壳（2026-12-12）
Ruling: 上一版玻璃是**毛玻璃**（blur 20px + 底色 .52），看不到背后。改用 Apple 的 Clear 变体：几乎透明（底色 .16）+ 极低模糊（1px）+ 强边缘光。液态玻璃的"液"来自边缘弯折，不来自模糊。
Ruling: Clear 玻璃下折射必须给低模糊（按钮 `data-refract-blur="0.5"`、顶栏 6、弹窗 1.5），否则弯折被模糊吃掉。bezel 加宽到 16–26，色散提到 0.06–0.09。
Ruling: 高光减弱（.26），强高光会把透明面拉回乳白。
Ruling: 三栏底部对齐**不能靠 align-items:stretch 硬拉**——作品列表会无限增长，那时左栏和中栏会被撑成大片空白。改为**工作台外壳**：宽屏且够高时页面不滚，三栏各自独立滚动，底部永远齐平，作品再长也只在自己那栏里滚。窄屏或矮屏退回普通页面流。
Ruling: 右栏里制作面板 `flex:none` 保持自然高度，作品栏 `flex:1 1 auto` + `min-height:220px`——空间不够时收缩后内部滚动，绝不把制作面板挤扁。
Ruling: 口音选择改并排，制作面板从 581px 压到 493px，给作品栏让出空间。

## 液态玻璃真正落地（2026-12-12）
Ruling: 上一轮改令牌但**组件里写死了 `blur(20px)`**，令牌根本没被用上——所以按钮仍然是 20px 模糊的毛玻璃。现在组件全部接到令牌：`--g-blur` / `--g-blur-sm` / `--g-blur-md` / `--glass-blur` / `--popover-blur` / `--popover-blur-sm`，令牌只存半径，饱和度写在用法里。
Ruling: Clear 液态玻璃参数：按钮 blur .5px、顶栏 6px、弹窗 1.5px、提示条 1px；底色只有 16%（中性）/ 22%（蓝调）。折射 blur 与 CSS blur 分开控制——CSS 决定"透"，折射 blur 决定"弯"。
Ruling: 边缘光用 135° 四段渐变（上左最亮 → 侧面淡 → 右下再亮 → 暗侧描边），再加底边**焦散线**（真实玻璃把背景在底边压亮的那道光），高光减弱到 .26。
Ruling: 悬停流光（frontend-motion「流光」）：一道光沿玻璃面 1.15s 滑过。
Ruling: 折射加 `data-refract-magnify`（.03–.04），整面轻微放大，边缘弯折更明显。
Ruling: 滚动条全部改为页面主题色（此前只有三个面板被定制，右栏用的还是系统深色滚动条，浅色页面上是一道黑杠）。11px 细圆角、3px 透明描边、hover 加深，轨道透明；暗色用半透明白。

## 布局改版：纵向步骤流（2026-12-12）
Ruling: 三栏并排 + 栏内独立滚动是错的选择——嵌套滚动条丑，且"作品列表"会长到不可控。改为**上下结构 + 步骤引导**：
- 顶部常驻步骤导航（玻璃），点击直接跳到对应阶段，滚动时自动高亮当前阶段
- 三个阶段纵向排列：① 选好声音 → ② 准备对话 → ③ 开始制作 → 我的作品
- 声音卡并排两张；话题输入占主栏、时长/风格/生成占右栏；对话编辑器吃满整宽（原来挤在中间一栏很难读）
- 作品由长列表改为**卡片网格**（auto-fill minmax(272px,1fr)），越长越成网格，不再是无限长的一列
- 整页只有一条正常滚动条，栏内零滚动条
Ruling: 步骤高亮用"顶部越过导航线"计算，不用 IntersectionObserver——后者在点击跳转后会把高亮抢回上一段。
Ruling: 阶段用 `scroll-margin-top` 让跳转后正好落在导航栏下方。

## 边框与形状（2026-12-12）
Ruling: 阶段之间用贯穿全宽的 1px 直线分隔，是"直棱直角"的来源。改为 Apple 的**分组背景反转**：灰底 + 白色圆角卡片，全宽直线全部消失。
Ruling: 圆角档位整体上调——卡片 22px、声音卡/作品卡 18px、输入 12px、小控件 10px、胶囊 999px（对齐 apple-liquid-glass 的 r-panel/r-card/r-ctrl/r-pill 梯度）。
Ruling: 作品卡改为**内嵌分组**（白卡里的浅色 `--surface-2` 小卡），不再白卡套白卡；悬停才浮起。
Ruling: 空状态与录音区去掉虚线框，改用浅色填充 + 大圆角。
Ruling: 原生 audio 控件用 `::-webkit-media-controls-panel` 收圆并跟随主题。
Ruling: "开始制作"一行改为底对齐（`align-items: end`），提示文案移出网格项，否则按钮比口音选择高一截。

## 流光光谱（2026-12-12）
Ruling: 边缘流光原来整圈都是 `--tint`（纯蓝），太单一。改为**光谱扫过**：珊瑚 → 琥珀 → 青 → 蓝，正好和折射的色散（dispersion）呼应——光穿过玻璃边缘会散出颜色。
Ruling: 颜色用独立的 `--beam-*` 令牌，不复用强调色令牌，这样流光是"光的物理现象"，与"品牌强调"是两件事。
Ruling: 运行态边框不再染成蓝色（`--tint`），改回中性 `--separator-2`，由流光本身表达"正在跑"。
Ruling: 主操作悬停的流光同样带光谱，不是一道白光。

## 合成质量：接回原生 API 的采样参数（2026-12-12）
Ruling: 原生 API 暴露了一整套采样参数（temperature / top_k / top_p / repetition_penalty / seed），工作室链路一个都没有、seed 还写死 42。原生默认 temperature 0.6，而写死的 seed 让每一期共用同一套语调，听几期就出戏。
- `studio/app.py` 的 JobInput 补齐 temperature(0.1–2.0) / top_k / top_p / repetition_penalty，seed 改为可选
- `soulxpodcast/utils/infer_utils.py` 的 `process_single_input` 增加可选 `sampling_params`（默认行为不变）
- `studio/engine.py` 按任务参数构造 SamplingParams，默认 temperature 0.75（比原生 0.6 略高，偏表现力）
- 未指定 seed 时每期随机一颗，写进任务记录可复现
Ruling: 写稿提示词是"AI味"的真正源头——合成模型只负责把文案念出来，文案写成书面语或长段落，念出来必然平。提示词重写：每段 20–45 字、说人话、用标点驱动语气、两人真正在对话（追问/附和/抬杠）、情绪有起伏、标题具体。
Ruling: 单段超过 90 字会让模型赶着念完、语调变平——写稿校验与提交校验都拦，编辑器里实时显示每段字数并在超长时标黄。
Ruling: 参考音频先做电平归一化（highpass 70Hz + loudnorm -20dBFS）。浏览器录音普遍电平低、带低频隆隆声，直接喂给克隆模型，出来的声音又闷又没起伏。
Ruling: 界面加「表现力」下拉：克制 0.55 / 自然 0.75 / 生动 0.95 / 放飞 1.15。

## 下拉控件（2026-12-12）
Ruling: `select` 全局 `width:100%` 在 flex 容器里把并排的按钮压没了。表现力下拉移进口音组（同一 grid），生产行变成 3 个下拉 + 状态 + 按钮。
Ruling: 下拉控件重做：统一 40px 高、独立圆角 12px、透明描边、hover 填充加深、focus 走焦点环，箭头换成更细的 13px 图标。

## 自绘玻璃下拉（2026-12-12）
Ruling: 原生 `<select>` 的弹层完全不受控，跟整体玻璃质感对不上。改为自绘下拉：原生 select 退居数据载体（`aria-hidden` + `tabindex=-1`），界面由 `.picker` 接管。
- 关闭态：42px 高、13px 圆角、填充随主题，箭头展开时旋转 180°
- 弹出层：液态玻璃（backdrop-filter + 135° 边缘光 + 高光层 + 投影），淡入缩放 .2s
- 空间不够自动向上弹
- 选中项用强调色底 + 右侧圆点；键盘 ↑↓ / Enter / Esc / Tab 全支持
- 用 MutationObserver 跟随原生 select 的选项变化，所以 renderModels / renderVoices 不用改

## 写稿 502 的真因（2026-12-12）
Ruling: 新写稿提示词上线后写稿稳定 502，错误信息只说"格式无效"，查不到真因。实测 MiniMax-M3.1-Flash 是 adaptive thinking 模型：`output_tokens: 2500` 里 `thinking_tokens: 2499`——预算被思考块吃光，正文一个字都没输出，JSON 必然是半截。
- `max_tokens` 2500 → 8000（思考 ~2000 tokens + 正文 ~1500 tokens）
- 错误信息分层：JSON 截断给"内容不完整，可能超出长度上限被截断"；校验类 ValueError 原样透出，不再被通用兜底吞掉
- 该模型不支持关闭 thinking（`thinking: {type: "disabled"}` 返回 400，提示 requires adaptive thinking）
