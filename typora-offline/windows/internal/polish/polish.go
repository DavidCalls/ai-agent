// Streaming chat completion for an OpenAI-compatible endpoint.
//
// Two wire formats are supported and detected from the response headers and
// the first bytes of the body:
//
//   - Server-Sent Events — `Content-Type: text/event-stream`, lines of
//     `data: {...}` terminated by a blank line, ending with `data: [DONE]`.
//   - Plain JSON — the whole body is one chat-completion object.
//
// Streaming is requested first (`"stream": true`). Servers that ignore the
// flag still work, because the same parser handles a plain JSON body.
//
// Every chunk is delivered to the caller as it arrives, so the editor can
// paint the text while the model is still writing.

// Package polish reads a chat completion from an OpenAI-compatible endpoint.
//
// It lives apart from the window host so it can be tested on any platform.
package polish

import (
	"bufio"
	"bytes"
	"context"
	_ "embed"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"time"
)

// polishStream reads a completion and calls onText for every piece that
// arrives. It returns the full text, or an error message when the request
// fails. The error message is written for the reader, not for a log.
var polishHTTPClient = func() *http.Client {
	transport := http.DefaultTransport.(*http.Transport).Clone()
	transport.TLSHandshakeTimeout = 10 * time.Second
	transport.ResponseHeaderTimeout = 30 * time.Second
	return &http.Client{Transport: transport, Timeout: 180 * time.Second}
}()

//go:embed model-policies.json
var modelPoliciesJSON []byte

type Policy struct {
	Model  string         `json:"model"`
	Host   string         `json:"host"`
	Params map[string]any `json:"params"`
	Error  string         `json:"error"`
	Note   string         `json:"note"`
}

var modelPolicyConfig = func() struct {
	Rules        []Policy `json:"rules"`
	FallbackNote string   `json:"fallbackNote"`
} { var config struct {
	Rules        []Policy `json:"rules"`
	FallbackNote string   `json:"fallbackNote"`
}; if err := json.Unmarshal(modelPoliciesJSON, &config); err != nil {
	panic(err)
}; return config }()

func modelPolicy(endpoint, model string) Policy {
	parsed, _ := url.Parse(endpoint)
	host := ""
	if parsed != nil {
		host = parsed.Hostname()
	}
	for _, rule := range modelPolicyConfig.Rules {
		matches := true
		for _, pair := range [][2]string{{rule.Host, host}, {rule.Model, model}} {
			if pair[0] == "" {
				continue
			}
			matched, _ := regexp.MatchString("(?i)"+pair[0], pair[1])
			if !matched {
				matches = false
				break
			}
		}
		if matches {
			return rule
		}
	}
	return Policy{Params: map[string]any{}, Note: modelPolicyConfig.FallbackNote}
}
func ThinkingNote(endpoint, model string) string {
	policy := modelPolicy(endpoint, model)
	if policy.Error != "" {
		return policy.Error
	}
	return policy.Note
}
func requestBody(endpoint, model string, messages []map[string]string) map[string]any {
	body := map[string]any{"model": model, "messages": messages, "stream": true}
	for key, value := range modelPolicy(endpoint, model).Params {
		body[key] = value
	}
	return body
}

func Stream(ctx context.Context, endpoint, key, model string, messages []map[string]string, onText func(string), onProgress ...func(string)) (string, string) {
	if policy := modelPolicy(endpoint, model); policy.Error != "" {
		return "", policy.Error
	}
	body, err := json.Marshal(requestBody(endpoint, model, messages))
	if err != nil {
		return "", "润色请求没有组好，原文没有改动。"
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(body))
	if err != nil {
		return "", "润色请求没有组好，原文没有改动。"
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "text/event-stream")
	if key != "" {
		req.Header.Set("Authorization", "Bearer "+key)
	}

	res, err := polishHTTPClient.Do(req)
	if err != nil {
		if ctx.Err() != nil {
			return "", "润色超时，原文没有改动。"
		}
		return "", "模型没有连上，原文没有改动。"
	}
	defer res.Body.Close()

	if res.StatusCode < 200 || res.StatusCode >= 300 {
		data, _ := io.ReadAll(io.LimitReader(res.Body, 1<<20))
		return "", HTTPError(data, res.StatusCode)
	}

	if len(onProgress) > 0 && onProgress[0] != nil {
		onProgress[0]("waiting")
	}
	// The body is read line by line whatever the server called the content
	// type. A streamed answer arrives as "data:" lines; a plain answer is
	// one JSON object, which has no "data:" prefix and is kept aside.
	text, plain, errText, streamed := readEventStream(ctx, res.Body, onText)
	if errText != "" {
		return text, errText
	}
	if !streamed {
		// Nothing looked like a frame, so the body was probably one plain
		// JSON answer.
		whole := textFromBody([]byte(plain))
		if whole == "" {
			return "", "模型没有返回文字，原文没有改动。"
		}
		if onText != nil {
			onText(whole)
		}
		return whole, ""
	}
	if text == "" {
		return "", "模型没有返回文字，原文没有改动。"
	}
	return text, ""
}

// readEventStream consumes a body line by line and returns the joined text.
//
// It also returns the lines that did not look like frames, and reports
// whether the body looked like a stream at all. A body that never produced a
// frame is probably one plain JSON answer.
func readEventStream(ctx context.Context, body io.Reader, onText func(string)) (string, string, string, bool) {
	reader := bufio.NewReaderSize(body, 64*1024)
	var joined strings.Builder
	var plain strings.Builder
	sawFrame := false

	for {
		line, err := reader.ReadString('\n')
		if len(line) > 0 {
			trimmed := strings.TrimRight(line, "\r\n")
			switch {
			case trimmed == "":
				// End of frame; nothing to do.
			case strings.HasPrefix(trimmed, ":"):
				// Keep-alive comment.
			case trimmed == "data: [DONE]":
				return joined.String(), plain.String(), "", true
			case strings.HasPrefix(trimmed, "data:"):
				sawFrame = true
				payload := strings.TrimSpace(strings.TrimPrefix(trimmed, "data:"))
				if payload != "" {
					if text := chunkText(payload); text != "" {
						joined.WriteString(text)
						if onText != nil {
							onText(text)
						}
					}
				}
			default:
				// Not a frame: keep the line, it may be a plain JSON body.
				plain.WriteString(line)
			}
		}
		if err != nil {
			if err == io.EOF {
				// The caller may have given up while the answer was still
				// coming in.
				if ctx != nil && ctx.Err() != nil {
					return joined.String(), plain.String(), "润色超时，原文没有改动。", sawFrame
				}
				return joined.String(), plain.String(), "", sawFrame
			}
			if ctx != nil && ctx.Err() != nil {
				return joined.String(), plain.String(), "润色超时，原文没有改动。", sawFrame
			}
			return joined.String(), plain.String(), "模型没有连上，原文没有改动。", sawFrame
		}
	}
}

// polishChunkText extracts the assistant text from one SSE payload. The
// payload is either a stream chunk (`delta.content`) or a whole completion
// object (`message.content`).
func chunkText(payload string) string {
	var object map[string]any
	if err := json.Unmarshal([]byte(payload), &object); err != nil {
		return ""
	}
	choices, ok := object["choices"].([]any)
	if !ok || len(choices) == 0 {
		return ""
	}
	choice, ok := choices[0].(map[string]any)
	if !ok {
		return ""
	}
	if delta, ok := choice["delta"].(map[string]any); ok {
		if text := contentText(delta["content"]); text != "" {
			return text
		}
	}
	if message, ok := choice["message"].(map[string]any); ok {
		if text := contentText(message["content"]); text != "" {
			return text
		}
	}
	return contentText(choice["text"])
}

// polishContentText reads content that is either a plain string or an array
// of `{text: ...}` parts.
func contentText(content any) string {
	switch value := content.(type) {
	case string:
		return value
	case []any:
		var joined strings.Builder
		for _, part := range value {
			if piece, ok := part.(map[string]any); ok {
				if text, ok := piece["text"].(string); ok {
					joined.WriteString(text)
				}
			}
		}
		return joined.String()
	}
	return ""
}

// polishTextFromBody extracts the assistant text from a plain JSON body.
func textFromBody(data []byte) string {
	var object map[string]any
	if err := json.Unmarshal(data, &object); err != nil {
		return ""
	}
	choices, ok := object["choices"].([]any)
	if !ok || len(choices) == 0 {
		return ""
	}
	choice, ok := choices[0].(map[string]any)
	if !ok {
		return ""
	}
	message, ok := choice["message"].(map[string]any)
	if !ok {
		return contentText(choice["text"])
	}
	return contentText(message["content"])
}

// HTTPError builds the message for an error status. It reads the body when
// the server explained what went wrong.
func HTTPError(data []byte, status int) string {
	if status == http.StatusNotFound {
		return fmt.Sprintf("接口不存在（%d）。请填写完整接口地址，程序会原样请求。原文没有改动。", status)
	}
	var parsed map[string]any
	if json.Unmarshal(data, &parsed) == nil {
		if errObj, ok := parsed["error"].(map[string]any); ok {
			if msg, ok := errObj["message"].(string); ok && msg != "" {
				return fmt.Sprintf("模型没有完成润色（%d）：%s 原文没有改动。", status, trimRunes(msg, 180))
			}
		}
		if msg, ok := parsed["message"].(string); ok && msg != "" {
			return fmt.Sprintf("模型没有完成润色（%d）：%s 原文没有改动。", status, trimRunes(msg, 180))
		}
	}
	plain := strings.TrimSpace(string(data))
	if plain != "" && len(plain) < 200 {
		return fmt.Sprintf("模型没有完成润色（%d）：%s 原文没有改动。", status, plain)
	}
	return fmt.Sprintf("模型返回 %d，原文没有改动。", status)
}

// trimRunes shortens a message without cutting a rune in half.
func trimRunes(text string, limit int) string {
	runes := []rune(text)
	if len(runes) <= limit {
		return text
	}
	return string(runes[:limit]) + "…"
}

// Check runs the shortest possible request and reports whether the
// endpoint, the key and the model work.
//
// The message is written for the reader, not for a log.
func Check(base, key, model string) (bool, string) {
	base = strings.TrimSpace(base)
	key = strings.TrimSpace(key)
	model = strings.TrimSpace(model)
	if base == "" {
		return false, "先填写接口地址。"
	}
	lower := strings.ToLower(base)
	if !strings.HasPrefix(lower, "http://") && !strings.HasPrefix(lower, "https://") {
		return false, "接口地址不对，要以 http:// 或 https:// 开头。"
	}
	if key == "" {
		return false, "先填写密钥。"
	}
	if model == "" {
		return false, "先填写模型名。"
	}

	ctx, cancel := context.WithTimeout(context.Background(), 60*time.Second)
	defer cancel()
	var answer strings.Builder
	reply, errText := Stream(ctx, base, key, model,
		[]map[string]string{{"role": "user", "content": "只回答两个字：你好"}},
		func(chunk string) { answer.WriteString(chunk) })
	if errText != "" {
		return false, errText
	}
	text := strings.TrimSpace(reply)
	if text == "" {
		return false, "模型没有返回文字，换一个模型名试试。"
	}
	// The answer is cut short, so a long reply does not fill the window.
	if len([]rune(text)) > 40 {
		text = string([]rune(text)[:40]) + "…"
	}
	return true, "连接正常。模型回答：" + text
}
