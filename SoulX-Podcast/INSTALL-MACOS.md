# 本机安装

官方仓库：https://github.com/Soul-AILab/SoulX-Podcast

Mac 适配来源：https://github.com/Soul-AILab/SoulX-Podcast/issues/13
采用 lmdown/SoulX-Podcast 的 soulxpodcast/models/soulxpodcast.py，提交 cc740478df2ba39e5d9f096745a7c4837dde9ec9。

独立环境：`.venv`，Python 3.11。
依赖清单：`requirements-macos.txt`；省略 triton、onnxruntime-gpu，使用 onnxruntime，Gradio 5、huggingface-hub 0.x。

启动：双击 `start-macos.command`，或在终端运行 `bash start-macos.command`。
加载完成后访问 http://localhost:7860 ，终端按 Ctrl+C 停止。
启动脚本为 localhost 配置代理绕过，避免本地自检被系统代理返回 502。

基础模型目录：`pretrained_models/SoulX-Podcast-1.7B`。
社区适配使用 MPS 运行音频模型，语言模型沿用 CPU 路径，因此长文本生成可能较慢。

安装验证：104 个依赖兼容，主要模型及分词器 SHA-256 校验通过；短文本生成 3.12 秒、24 kHz 音频，单次推理约 47 秒。
