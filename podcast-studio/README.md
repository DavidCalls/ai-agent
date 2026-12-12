# 声间 Studio · 本地播客创作台

在本地跑通「双人中文播客」的完整链路：**写稿 → 克隆声音 → 合成 → 试听成片**。

- 写稿：外部大模型 API（OpenAI / Anthropic 兼容），只在你点「生成对话」时才发送话题
- 合成：本地 SoulX-Podcast，参考音频克隆音色，支持普通话与方言模型
- 全部在本机跑，只监听 `127.0.0.1`，API Key 只存本地 SQLite，不进浏览器

![三个阶段](docs/superpowers/specs/2026-12-12-podcast-studio-design.md)

## 目录

```
studio/            应用本体（FastAPI + 原生 HTML/CSS/JS，无前端框架）
  app.py           路由与静态服务
  engine.py        串行推理、采样参数、段间节奏归一
  llm.py           写稿：提示词、校验、错误分层
  media.py         上传校验与电平归一
  store.py         SQLite 持久化
  static/          前端
tests/             16 项行为测试 + 录音竞态沙箱测试
docs/superpowers/  规格与实现台账
patches/           对 SoulX-Podcast 基础仓库的改动
```

## 依赖与安装

需要一份 SoulX-Podcast 本体（含模型），放在仓库外或同级目录：

```sh
git clone https://github.com/Soul-AILab/SoulX-Podcast.git
cd SoulX-Podcast

# 打上本项目的补丁：MPS 设备适配 + 可传入的采样参数
git apply /path/to/ai-agent/podcast-studio/patches/0001-soulxpodcast-mps-and-sampling-params.patch

# 按 SoulX-Podcast 原生说明装依赖并下载模型
# 基础模型 pretrained_models/SoulX-Podcast-1.7B
# 方言模型 pretrained_models/SoulX-Podcast-1.7B-dialect
```

补丁做了两件事：

1. **设备自动选择**（CUDA → MPS → CPU）——原代码硬编码 `.cuda()`，在 Apple Silicon 上跑不起来
2. **`process_single_input` 可传入采样参数**——让「表现力」这类调节真正传到底层

## 运行

```sh
cd SoulX-Podcast
pip install -r /path/to/ai-agent/podcast-studio/studio/requirements.txt
cp /path/to/ai-agent/podcast-studio/studio -r .
bash /path/to/ai-agent/podcast-studio/start-studio.command
```

打开 http://localhost:7861 。

## 用法

1. **选好声音**：两位主播各上传或录制一段 2–60 秒的干净音频，填写逐字稿（建议 10–20 秒）。录音会自动做电平归一化。
2. **准备对话**：填话题，可让模型写，也可自己逐段写。**单段超过 90 字会被拦下**——模型会赶着念完，语调变平。
3. **开始制作**：选口音和表现力，提交后本地合成。作品可试听、下载，或载入文案继续改。

### 表现力

对应合成时的采样温度：克制 0.55 / 自然 0.75 / 生动 0.95 / 放飞 1.15。数值越高语调起伏越大，念快了容易含糊。每期任务用不同的随机种子（记在任务里可复现），否则每期的语调会一模一样。

## 为什么成片听起来像真人

好听的播客取决于三件事，链路必须给这三件事都留调节口：

| | 做法 | 为什么 |
|---|---|---|
| **文案** | 每段 20–45 字、口语化、用标点驱动语气、两人真正在对话 | 合成模型只负责**念出来**；文案写成书面语，念出来必然是 AI 味 |
| **采样参数** | temperature / top_k / top_p / repetition_penalty / seed 全部可调 | 写死 seed 会让每期共用同一套语调，听几期就出戏 |
| **参考音频** | `highpass 70Hz + loudnorm(-20 LUFS)` | 浏览器录音普遍电平低、带低频隆隆声，直接喂克隆模型会又闷又没起伏 |
| **段间拼接** | 裁掉多余首尾静音，再统一补 160ms 间隔 | 模型自带的静音长短不一（实测 100–620ms），节奏不稳听着又赶又顿 |

详细规格见 [设计文档](docs/superpowers/specs/2026-12-12-podcast-studio-design.md)，实现决策与踩过的坑见 [台账](docs/superpowers/plans/studio-ledger.md)。

## 前端

原生 HTML/CSS/JS，无框架无构建。视觉遵循 Apple 的分层原则：

- **功能层**（顶栏、按钮、弹窗、提示条、下拉）用 Liquid Glass：半透明 + 边缘光 + 高光 + 折射（`refraction.js` 用 SVG 位移滤镜把背后内容在边缘真实弯折）
- **内容层**（面板、卡片、列表）保持不透明，靠阴影分层
- 浅色 / 苹果黑双主题，跟随系统也可手动切换
- 键盘可达、对比度全部 ≥ 4.5:1、触控目标 ≥ 44px、支持 `prefers-reduced-motion` / `prefers-reduced-transparency`

`studio/static/refraction.js` 来自 [apple-liquid-glass](https://github.com/) 技能包，MIT 许可，许可证见同目录 `refraction.LICENSE`。

## 测试

```sh
.venv/bin/python -m unittest discover -s tests -v   # 16 项行为测试
node tests/recorder-race.cjs studio/static/app.js # 录音竞态（无 DOM 的沙箱）
```

## 不入库的东西

`studio_data/` 存着私人录音与 API Key，`.gitignore` 已排除。模型目录同样排除。
