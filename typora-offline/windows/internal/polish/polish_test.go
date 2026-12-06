// Checks the Windows polish stream rules against the same stub server the
// native test uses.
//
// The Go host carries its own parser, so it needs the same checks: a frame
// split across two writes still becomes one frame, a plain JSON body still
// works, and an error status carries the status code.
//
// Usage: go test ./... (the stub server is started by the test itself)

package polish

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"
)

// stubServer answers like an OpenAI-compatible endpoint.
func stubServer(t *testing.T) *httptest.Server {
	t.Helper()
	mux := http.NewServeMux()

	mux.HandleFunc("/sse", func(w http.ResponseWriter, r *http.Request) {
		body, _ := io.ReadAll(r.Body)
		var asked map[string]any
		json.Unmarshal(body, &asked)
		if asked["stream"] != true {
			t.Errorf("client must request a stream, got %v", asked["stream"])
		}
		w.Header().Set("Content-Type", "text/event-stream")
		w.WriteHeader(http.StatusOK)
		flusher, _ := w.(http.Flusher)
		pieces := []string{"# 春日偶成\n\n", "庭前芍药妖无格，", "池上芙蕖净少情。", "唯有牡丹真国色。"}
		for _, piece := range pieces[:len(pieces)-1] {
			frame, _ := json.Marshal(map[string]any{
				"choices": []any{map[string]any{"delta": map[string]any{"content": piece}}},
			})
			fmt.Fprintf(w, "data: %s\n\n", frame)
			if flusher != nil {
				flusher.Flush()
			}
		}
		// The last frame is written in two pieces on purpose.
		frame, _ := json.Marshal(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{"content": pieces[len(pieces)-1]}}},
		})
		blob := fmt.Sprintf("data: %s\n\n", frame)
		fmt.Fprint(w, blob[:12])
		if flusher != nil {
			flusher.Flush()
		}
		fmt.Fprint(w, blob[12:])
		if flusher != nil {
			flusher.Flush()
		}
		fmt.Fprint(w, ": keep-alive\n\n")
		fmt.Fprint(w, "data: [DONE]\n\n")
		if flusher != nil {
			flusher.Flush()
		}
	})

	mux.HandleFunc("/json", func(w http.ResponseWriter, r *http.Request) {
		io.ReadAll(r.Body)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]any{
			"choices": []any{map[string]any{
				"message": map[string]any{"content": "庭前芍药妖无格，池上芙蕖净少情。"},
			}},
		})
	})

	mux.HandleFunc("/slow", func(w http.ResponseWriter, r *http.Request) {
		io.ReadAll(r.Body)
		w.Header().Set("Content-Type", "text/event-stream")
		w.WriteHeader(http.StatusOK)
		flusher, _ := w.(http.Flusher)
		if flusher != nil {
			flusher.Flush()
		}
		// Never finishes, so the caller's context decides when to stop.
		time.Sleep(5 * time.Second)
	})

	mux.HandleFunc("/status500", func(w http.ResponseWriter, r *http.Request) {
		io.ReadAll(r.Body)
		w.Header().Set("Content-Type", "text/plain")
		w.WriteHeader(http.StatusInternalServerError)
		fmt.Fprint(w, "boom")
	})

	mux.HandleFunc("/status404", func(w http.ResponseWriter, r *http.Request) {
		io.ReadAll(r.Body)
		w.WriteHeader(http.StatusNotFound)
	})

	server := httptest.NewServer(mux)
	t.Cleanup(server.Close)
	return server
}

func TestPolishStreamSSE(t *testing.T) {
	server := stubServer(t)
	var chunks []string
	text, errText := Stream(context.Background(), server.URL+"/sse", "key", "model",
		[]map[string]string{{"role": "user", "content": "润色"}},
		func(chunk string) { chunks = append(chunks, chunk) })
	if errText != "" {
		t.Fatalf("unexpected error: %s", errText)
	}
	if !strings.Contains(text, "庭前芍药妖无格") {
		t.Errorf("missing first line, got %q", text)
	}
	if !strings.Contains(text, "唯有牡丹真国色") {
		t.Errorf("missing the split frame, got %q", text)
	}
	if len(chunks) < 4 {
		t.Errorf("expected at least 4 chunks, got %d", len(chunks))
	}
}

func TestPolishStreamPlainJSON(t *testing.T) {
	server := stubServer(t)
	var chunks []string
	text, errText := Stream(context.Background(), server.URL+"/json", "key", "model",
		[]map[string]string{{"role": "user", "content": "润色"}},
		func(chunk string) { chunks = append(chunks, chunk) })
	if errText != "" {
		t.Fatalf("unexpected error: %s", errText)
	}
	if !strings.Contains(text, "庭前芍药妖无格") {
		t.Errorf("plain answer lost the text, got %q", text)
	}
	if len(chunks) == 0 {
		t.Errorf("the plain answer should still be delivered as a chunk")
	}
}

func TestPolishStreamErrorStatus(t *testing.T) {
	server := stubServer(t)
	_, errText := Stream(context.Background(), server.URL+"/status500", "key", "model",
		[]map[string]string{{"role": "user", "content": "润色"}}, nil)
	if errText == "" {
		t.Fatalf("expected an error")
	}
	if !strings.Contains(errText, "500") {
		t.Errorf("the message should carry the status, got %q", errText)
	}
	if strings.Contains(errText, "返回 0") {
		t.Errorf("the status must not be zero, got %q", errText)
	}
}

func TestPolishStreamNotFound(t *testing.T) {
	server := stubServer(t)
	_, errText := Stream(context.Background(), server.URL+"/status404", "key", "model",
		[]map[string]string{{"role": "user", "content": "润色"}}, nil)
	if errText == "" {
		t.Fatalf("expected an error")
	}
	if !strings.Contains(errText, "404") {
		t.Errorf("the message should carry the status, got %q", errText)
	}
}

func TestPolishStreamTimeout(t *testing.T) {
	server := stubServer(t)
	ctx, cancel := context.WithTimeout(context.Background(), 50*time.Millisecond)
	defer cancel()
	_, errText := Stream(ctx, server.URL+"/slow", "key", "model",
		[]map[string]string{{"role": "user", "content": "润色"}}, nil)
	if errText == "" {
		t.Fatalf("expected an error when the request is cancelled")
	}
	t.Logf("timeout message: %s", errText)
}

func TestDeepSeekNonThinkingRequest(t *testing.T) {
	body := requestBody("https://api.deepseek.com/v1/chat/completions", "deepseek-v4-pro", nil)
	thinking, ok := body["thinking"].(map[string]any)
	if !ok || thinking["type"] != "disabled" {
		t.Fatalf("thinking was not disabled: %v", body)
	}
	if body["stream"] != true {
		t.Fatal("streaming must remain enabled")
	}
	other := requestBody("https://example.test/chat/completions", "other-model", nil)
	if _, ok := other["thinking"]; ok {
		t.Fatal("provider-specific option leaked to another API")
	}
}

func TestSharedModelPolicies(t *testing.T) {
	raw, err := os.ReadFile("../../../tests/model_policy_cases.json")
	if err != nil {
		t.Fatal(err)
	}
	var cases []struct {
		Endpoint string         `json:"endpoint"`
		Model    string         `json:"model"`
		Params   map[string]any `json:"params"`
		Blocked  bool           `json:"blocked"`
	}
	if err = json.Unmarshal(raw, &cases); err != nil {
		t.Fatal(err)
	}
	for _, item := range cases {
		t.Run(item.Model, func(t *testing.T) {
			policy := modelPolicy(item.Endpoint, item.Model)
			if item.Blocked {
				if policy.Error == "" {
					t.Fatal("forced-thinking model was not blocked")
				}
			} else {
				actual, _ := json.Marshal(policy.Params)
				expected, _ := json.Marshal(item.Params)
				if string(actual) != string(expected) {
					t.Fatalf("params: got %s want %s", actual, expected)
				}
			}
		})
	}
}
