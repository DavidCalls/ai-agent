# 声间 Studio · 本地播客创作台

在本地跑通「双人中文播客」的完整链路：**写稿 → 克隆声音 → 合成 → 试听成片**。

- 写稿：外部大模型 API（OpenAI / Anthropic 兼容），只在你点「生成对话」时才发送话题
- 合成：本地 SoulX-Podcast，参考音频克隆音色，支持普通话与方言模型
- 全部在本机跑，只监听 `127.0.0.1`，API Key 只存本地 SQLite，不进浏览器

> ⚠️ **clone 下来不能直接跑。** 模型权重约 8GB 被排除在版本库外，Python 依赖和 FFmpeg 也要自己装。
> 完整步骤见下面「安装与运行」。

## 位置

这是 [SoulX-Podcast](https://github.com/Soul-AILab/SoulX-Podcast) 里的一个子应用，
和 `api/`、`cli/`、`webui.py` 平级：

```
SoulX-Podcast/
  studio/            本应用（FastAPI + 原生 HTML/CSS/JS，无前端框架）
    app.py           路由与静态服务
    engine.py        串行推理、采样参数、段间节奏归一
    llm.py           写稿：提示词、校验、错误分层
    media.py         上传校验与电平归一
    store.py         SQLite 持久化
    static/          前端
  tests/             16 项行为测试 + 录音竞态沙箱测试
  docs/superpowers/  规格与实现台账
  soulxpodcast/      基础模型代码（相对上游改了两处，见下）
```

## 相对上游 SoulX-Podcast 改了两处

1. **设备自动选择**（CUDA → MPS → CPU）——原代码硬编码 `.cuda()`，在 Apple Silicon 上跑不起来
2. **`process_single_input` 可传入采样参数**——让「表现力」这类调节真正传到底层

上游的历史保留在本仓库根目录的 `.git-SoulX-Podcast-backup/`（不入库）。

## 安装与运行

### 资源需求

| 项 | 大小 | 必须？ |
|---|---|---|
| Python 依赖（torch 等） | ~2.5GB | 必须 |
| 基础模型 `SoulX-Podcast-1.7B` | ~4GB | 必须 |
| 方言模型 `SoulX-Podcast-1.7B-dialect` | ~4GB | 可选，不用方言就跳过 |
| FFmpeg | 系统安装 | 必须（录音转码） |

### 四步

```sh
cd SoulX-Podcast

# 1) Python 依赖
#    Apple Silicon / macOS 用 requirements-macos.txt（onnxruntime-gpu 在 Mac 装不了）
#    Linux + CUDA 用 requirements.txt
pip install -r requirements-macos.txt      # 或 -r requirements.txt
pip install -r studio/requirements.txt     # FastAPI / uvicorn / httpx / soundfile

# 2) 模型权重（约 8GB，不在版本库里）
pip install -U huggingface_hub
huggingface-cli download --resume-download Soul-AILab/SoulX-Podcast-1.7B \
  --local-dir pretrained_models/SoulX-Podcast-1.7B
# 需要方言再下这个
huggingface-cli download --resume-download Soul-AILab/SoulX-Podcast-1.7B-dialect \
  --local-dir pretrained_models/SoulX-Podcast-1.7B-dialect

# 3) FFmpeg
brew install ffmpeg          # macOS
# sudo apt install ffmpeg   # Debian / Ubuntu

# 4) 启动
bash start-studio.command
# 或手动：
#   export PYTORCH_ENABLE_MPS_FALLBACK=1
#   python -m uvicorn studio.app:app --host 127.0.0.1 --port 7861
```

打开 http://localhost:7861 。

### 几个要注意的

- **首次合成会加载模型**，几秒到几十秒；之后常驻内存
- **写稿 API Key 在界面里配**（文案 API 设置），只存在本机 `studio_data/studio.sqlite3`，不写入代码库
- **不需要写稿服务也能用**：文案可以自己在「准备对话」里逐段手写
- macOS 的详细说明见 [`INSTALL-MACOS.md`](../INSTALL-MACOS.md)（含 MPS 注意事项与性能预期）
- 上游原始的 WebUI 仍在 `webui.py`，与本应用互不影响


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

详细规格见 [设计文档](../docs/superpowers/specs/2026-12-12-podcast-studio-design.md)，
实现决策与踩过的坑见 [台账](../docs/superpowers/plans/studio-ledger.md)。

## 前端

原生 HTML/CSS/JS，无框架无构建。视觉遵循 Apple 的分层原则：

- **功能层**（顶栏、按钮、弹窗、提示条、下拉）用 Liquid Glass：半透明 + 边缘光 + 高光 + 折射（`refraction.js` 用 SVG 位移滤镜把背后内容在边缘真实弯折）
- **内容层**（面板、卡片、列表）保持不透明，靠阴影分层
- 浅色 / 苹果黑双主题，跟随系统也可手动切换
- 键盘可达、对比度全部 ≥ 4.5:1、触控目标 ≥ 44px、支持 `prefers-reduced-motion` / `prefers-reduced-transparency`

`studio/static/refraction.js` 来自 apple-liquid-glass 技能包，MIT 许可，许可证见同目录 `refraction.LICENSE`。

## 测试

```sh
.venv/bin/python -m unittest discover -s tests -v   # 16 项行为测试
node tests/recorder-race.cjs studio/static/app.js # 录音竞态（无 DOM 的沙箱）
```

## 不入库的东西

`studio_data/` 存着私人录音与 API Key，`outputs/` 是生成的成片，模型目录约 8GB——三者都已在 `.gitignore` 里。
