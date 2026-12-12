# 声间 Studio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox syntax for tracking.

**Goal:** 在独立页面完成两位主播录音、外部 API 写稿、本地合成和作品保存。
**Architecture:** 同源 FastAPI + 原生 HTML/CSS/JS，SQLite 持久化，单线程队列复用 Mac 适配 SoulX-Podcast；Key 仅服务端保存。
**Tech Stack:** Python 3.11, FastAPI, HTTPX, SQLite, FFmpeg, browser MediaRecorder。
**Spec:** docs/superpowers/specs/2026-12-12-podcast-studio-design.md

## Global Constraints
- 单机创作工作台，监听 127.0.0.1:7861。
- 两位主播；本地音频不发送外部；只有写稿请求发送话题和要求。
- 同一时间只运行一次推理；无真实订阅支付；不伪装生成成功。

## Task 1: 持久化、验证和 API
Files: studio/store.py, studio/media.py, studio/llm.py, studio/engine.py, studio/app.py, tests/test_studio.py。
- [ ] 先添加 unittest + FastAPI TestClient 行为测试：保存音色后重建 app 仍存在，缺 Key 返回明确错误，非法 S3 文案拒绝，未知/未装方言拒绝，Key 不回传。
- [ ] 执行 `.venv/bin/python -m unittest discover -s tests`，观察缺少 studio 模块导致功能未实现。
- [ ] 实现 create_app(data_dir, runner) 工厂。生产 runner 延迟加载模型，测试 runner 注入确定性短 WAV 以验证任务状态和持久化，不替代最终真实模型验证。
- [ ] 验证真实 FFmpeg 音频转码、损坏上传、文件大小与时长上限、静音拒绝；任务冻结 voice 和文案快照。
- [ ] 完整执行行为测试；外部 HTTP 调用通过本地兼容测试服务器验证请求和错误解析，凭据不出现在响应中。

## Task 2: 创作工作台
Files: studio/static/index.html, studio/static/style.css, studio/static/app.js。
- [ ] 按设计 API 实现三列响应式界面、音色上传/录音/试听/逐字稿、外部写稿设置、逐段编辑、口音选择、合成状态与历史。
- [ ] 所有 DOM 用户内容使用 textContent，录音失败/权限拒绝清晰提示；录音停下后停止全部麦克风轨道；不将 Key 存 localStorage。
- [ ] 在真实浏览器验证上传、编辑、保存设置缺 Key 路径、示例音色、提交任务、进度、下载、刷新恢复与移动布局。

## Task 3: 本地运行与真实验证
Files: start-studio.command, STUDIO.md, studio/requirements.txt。
- [ ] 停止原 Gradio 服务释放模型内存，再启动单工作进程工作台。
- [ ] 使用自带音色创建真实任务，验证 WAV 为非静音 24 kHz，可在页面播放、下载。
- [ ] 方言模型 SHA-256 校验齐全后执行一段方言任务验证。
- [ ] 运行测试和语法检查；代码审查修复发现；记录外部文案 API 尚需用户配置 Key。
