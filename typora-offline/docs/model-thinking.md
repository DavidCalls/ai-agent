# 模型思考开关

适用于软件当前使用的 OpenAI 兼容 Chat Completions 接口。根据模型名与服务地址选择协议，不向全部接口盲目添加同一个参数；不展示返回中的推理字段。

| 模型 / 接口 | 处理 |
| --- | --- |
| DeepSeek V3/V4/Flash | `thinking.type=disabled` |
| Qwen 3/4、Plus/Max/Turbo 混合模型 | `enable_thinking=false` |
| 支持关闭的 GLM、豆包 | `thinking.type=disabled` |
| 支持 none 的 GPT 型号 | `reasoning_effort=none` |
| Gemini 2.5 Flash | `reasoning_effort=none` |
| OpenRouter 兼容网关 | `reasoning.enabled=false` |
| MiniMax M3 / M2.7 / M2.5（含 highspeed） | `thinking.type=disabled` + `reasoning_split=true` |
| MiniMax M4、M3.1 Flash | 不发请求，提示更换支持非思考的型号 |
| Claude Sonnet 5.5 兼容接口 | `thinking.type=between_tools`（本软件无工具调用） |
| 其他识别到的可关闭 Claude 兼容型号 | `thinking.type=disabled` |
| 已知强制思考型号 | 不发请求，提示更换支持非思考的型号 |
| 未识别型号 / 自定义代理 | 显示未识别，不声称已关闭；不乱传专用参数 |

规则及已知例外在 `Resources/Editor/model-policies.json`。Mac 与 Windows 从同一文件生成嵌入配置，使用同一组 16 个用例检查参数与拒绝行为。供应商后续新增型号或代理改变协议时，需要更新规则。原生 Anthropic Messages、原生 Gemini GenerateContent 不属于当前 Chat Completions 协议范围。

核对文档：

- [DeepSeek 思考模式](https://api-docs.deepseek.com/guides/thinking_mode/)
- [Qwen 深度思考](https://help.aliyun.com/zh/model-studio/deep-thinking)
- [OpenAI reasoning](https://developers.openai.com/api/docs/guides/reasoning)
- [Gemini OpenAI 兼容思考设置](https://aistudio.google.com/docs/openai#thinking)
- [GLM 思考模式](https://docs.z.ai/guides/capabilities/thinking-mode)
- [豆包思考模式](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh)
- [Claude 各型号的支持与限制](https://platform.claude.com/docs/en/build-with-claude/thinking-troubleshooting)
- [OpenRouter reasoning](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens)
- [MiniMax M3.1 Flash 思考限制](https://platform.minimax.io/docs/m-plan/openclaw)
