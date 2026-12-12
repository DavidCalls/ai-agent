"""Only explicitly supplied writing instructions go to the text provider."""

import re
import json
from urllib.parse import urlsplit
import httpx

ACCENTS = {"mandarin", "sichuan", "henan", "cantonese"}


def valid_url(value):
    p = urlsplit(value)
    if (
        p.scheme not in ("http", "https")
        or not p.hostname
        or p.username
        or p.password
        or p.query
        or p.fragment
    ):
        raise ValueError("请输入有效的 HTTP(S) 文案服务地址。")
    try:
        p.port
    except ValueError:
        raise ValueError("服务地址端口无效。") from None
    return value.rstrip("/")


def validate_dialogue(value):
    if not isinstance(value, list) or not 1 <= len(value) <= 24:
        raise ValueError("文案需要 1–24 段对话。")
    clean = []
    for turn in value:
        if (
            not isinstance(turn, dict)
            or turn.get("speaker") not in ("S1", "S2")
            or not isinstance(turn.get("text"), str)
            or not turn["text"].strip()
        ):
            raise ValueError("每段文案需要 S1 或 S2 和非空文本。")
        if "[S" in turn["text"] or "<|" in turn["text"]:
            raise ValueError("请勿在正文中填写说话人或方言控制标记。")
        text = re.sub(r"\s+", " ", turn["text"]).strip()
        # 一段太长，模型会赶着念完，语调会平掉。
        if len(text) > 90:
            raise ValueError("单段台词请控制在 90 字以内，长句会让语气变平。")
        clean.append({"speaker": turn["speaker"], "text": text})
    if sum(len(t["text"]) for t in clean) > 1800:
        raise ValueError("文案最多 1800 字。")
    return clean


# 写作提示词。情感主要来自文案的节奏与标点——合成模型只是把它念出来，
# 写成书面语或长段落，念出来必然是"AI味"。
WRITING_SYSTEM = """你是一对真实的中文播客搭档，也是很会写口语对话的编剧。
仅返回 JSON 对象：{"title":"标题","dialogue":[{"speaker":"S1","text":"台词"},{"speaker":"S2","text":"台词"}]}

写稿硬规则（违反会让成片听起来很假）：
1. 每段台词 1–2 句、20–45 字。全篇不超过 24 段。
2. 说人话。像真人张嘴说话，不要像文章或播报稿。
   少用"首先/其次/总之/值得注意的是"这类书面连接词，多用"其实""你说""我跟你讲"。
3. 用标点驱动语气。该惊讶用"？"，该强调用"！"，停顿用"……"。
   语气词（啊、吧、呢、嘛）可以有，但别每句都加。
4. 两个人要真的在对话，不是各说各话：要有追问、附和、抬杠、插嘴、
   被打断后换个说法、观点被推翻。同一个人不要连着说超过两段。
5. 情绪要有起伏：开头一句话就抓住人，中间有一个具体的场景或冲突，
   结尾落在一句让人回味的话上，而不是总结陈词。
6. 不要写"本期我们讨论""综上所述"这类节目词，不要写小标题、分点、
   颜文字、网络热词和英文缩写。
7. 标题 6–16 字，具体、像真实节目的名字，不要"深度解析"这种标题党。

正文不要出现说话人标记（S1/S2）或任何控制标记。"""


def generate(settings, instructions):
    system = WRITING_SYSTEM
    try:
        base_url = valid_url(settings["base_url"])
        anthropic = urlsplit(base_url).path.endswith(("/anthropic", "/anthropic/v1"))
        user_message = {
            "role": "user",
            "content": json.dumps(instructions, ensure_ascii=False),
        }
        if anthropic:
            endpoint = base_url + (
                "/messages" if base_url.endswith("/v1") else "/v1/messages"
            )
            headers = {
                "x-api-key": settings["api_key"],
                "anthropic-version": "2023-06-01",
            }
            payload = {
                "model": settings["model"],
                # 思考模型会先花掉一大截预算（实测 thinking 就要 2000+ tokens），
                # max_tokens 给少了正文会被截断成半个 JSON。
                "max_tokens": 8000,
                "system": system,
                "messages": [user_message],
            }
        else:
            endpoint = base_url + "/chat/completions"
            headers = {"Authorization": "Bearer " + settings["api_key"]}
            payload = {
                "model": settings["model"],
                "messages": [{"role": "system", "content": system}, user_message],
                "response_format": {"type": "json_object"},
            }
        with httpx.Client(timeout=90, trust_env=False) as client:
            response = client.post(endpoint, headers=headers, json=payload)
            response.raise_for_status()
            if len(response.content) > 256 * 1024:
                raise ValueError()
            body = response.json()
            if anthropic:
                content = "".join(
                    block["text"]
                    for block in body["content"]
                    if block.get("type") == "text"
                )
            else:
                content = body["choices"][0]["message"]["content"]
            # Accept one fenced JSON object, never hidden reasoning or arbitrary prose.
            fenced = re.fullmatch(
                r"\s*```(?:json)?\s*(.*?)\s*```\s*", content, re.DOTALL | re.IGNORECASE
            )
            if fenced:
                content = fenced.group(1)
            parsed = json.loads(content)
            dialogue = validate_dialogue(parsed["dialogue"])
            title = parsed.get("title", "播客文案")
            if not isinstance(title, str) or not title.strip() or len(title) > 160:
                raise ValueError()
            return {"title": title.strip(), "dialogue": dialogue}
    except httpx.HTTPStatusError as error:
        status = error.response.status_code
        if status in (401, 403):
            message = "文案服务身份验证失败，请检查 API Key 和模型权限。"
        elif status == 429:
            message = "文案服务额度不足或请求过于频繁，请稍后重试。"
        else:
            message = "文案服务返回错误，请检查地址和模型配置后重试。"
        raise ValueError(message) from None
    except httpx.TimeoutException:
        raise ValueError("文案服务响应超时，请稍后重试。") from None
    except httpx.RequestError:
        raise ValueError("无法连接文案服务，请检查地址和网络。") from None
    except json.JSONDecodeError:
        raise ValueError(
            "文案服务返回的内容不完整（可能超出长度上限被截断），请缩短篇幅后重试。"
        ) from None
    except ValueError:
        # 校验原因原样透出，用户才知道到底是哪一条不满足
        raise
    except Exception:
        raise ValueError(
            "文案服务请求失败或返回格式无效，请检查地址、模型、Key 后重试。"
        ) from None
