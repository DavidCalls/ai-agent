// Mojian for Windows. The page is the same editor used on macOS.
// WebView2 (Edge) is required; Windows 11 already includes it.

package main

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
	"unsafe"

	"github.com/jchv/go-webview2"
	"golang.org/x/sys/windows"

	"mojianwin/internal/polish"
)

type settings struct {
	LastOpenedFile string `json:"lastOpenedFile"`
	Theme          string `json:"theme"`
	FontSize       int    `json:"fontSize"`
	AIBase         string `json:"aiBase"`
	AIKey          string `json:"aiKey"`
	AIModel        string `json:"aiModel"`
}

type host struct {
	view   webview2.WebView
	mu     sync.Mutex
	cfg    settings
	path   string
	folder string
	polish context.CancelFunc
	serial int
}

func main() {
	addr := serveEditor()
	h := &host{}
	h.cfg = loadSettings()
	if h.cfg.Theme == "" {
		h.cfg.Theme = "paper"
	}
	if h.cfg.FontSize == 0 {
		h.cfg.FontSize = 18
	}
	w := webview2.NewWithOptions(webview2.WebViewOptions{
		Debug:     false,
		AutoFocus: true,
		WindowOptions: webview2.WindowOptions{
			Title:  "墨笺",
			IconId: 1,
			Width:  1100,
			Height: 780,
			Center: true,
		},
	})
	if w == nil {
		fmt.Fprintln(os.Stderr, "没有打开窗口。请安装 Microsoft Edge WebView2 运行库。")
		os.Exit(1)
	}
	defer w.Destroy()
	h.view = w
	// 这段脚本在文档解析前就注入，documentElement 可能还没有，
	// 所以宿主标记要等文档就绪后再补一次。页面自己也会判断一次，
	// 两边都做，谁先到都算数。
	w.Init(`(function(){
		window.webkit={messageHandlers:{mojian:{postMessage:function(body){var text=JSON.stringify(body);var send=function(){if(typeof window.mojianBridge==="function"){window.mojianBridge(text);return;}setTimeout(send,40);};send();}}}};
		var mark=function(){if(document.documentElement){document.documentElement.dataset.host="windows";}};
		mark();
		if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",mark);}else{mark();}
	})();`)
	_ = w.Bind("mojianBridge", h.onBridge)
	w.Navigate(addr + "/index.html")
	w.Run()
}

func serveEditor() string {
	dir := editorDir()
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	go func() {
		_ = http.Serve(ln, http.FileServer(http.Dir(dir)))
	}()
	return "http://" + ln.Addr().String()
}

func editorDir() string {
	exe, err := os.Executable()
	base := "."
	if err == nil {
		base = filepath.Dir(exe)
	}
	candidates := []string{
		filepath.Join(base, "Editor"),
		filepath.Join(base, "..", "Resources", "Editor"),
	}
	for _, candidate := range candidates {
		if _, err := os.Stat(filepath.Join(candidate, "index.html")); err == nil {
			return candidate
		}
	}
	return filepath.Join(base, "Editor")
}

func configPath() string {
	dir, err := os.UserConfigDir()
	if err != nil {
		dir = os.TempDir()
	}
	folder := filepath.Join(dir, "Mojian")
	_ = os.MkdirAll(folder, 0o755)
	return filepath.Join(folder, "settings.json")
}

func loadSettings() settings {
	var cfg settings
	data, err := os.ReadFile(configPath())
	if err != nil {
		return cfg
	}
	_ = json.Unmarshal(data, &cfg)
	return cfg
}

func (h *host) saveSettings() {
	h.mu.Lock()
	defer h.mu.Unlock()
	data, err := json.MarshalIndent(h.cfg, "", "  ")
	if err != nil {
		return
	}
	_ = os.WriteFile(configPath(), data, 0o600)
}

func (h *host) onBridge(raw string) {
	var body struct {
		Name string         `json:"name"`
		Data map[string]any `json:"data"`
	}
	if json.Unmarshal([]byte(raw), &body) != nil {
		return
	}
	if body.Data == nil {
		body.Data = map[string]any{}
	}
	switch body.Name {
	case "ready":
		h.openPath(h.cfg.LastOpenedFile)
	case "openFile":
		path := pickPath(false, "打开", "")
		if path != "" {
			h.openPath(path)
		}
	case "save":
		h.writeMarkdown(asString(body.Data["markdown"]), false)
	case "saveAs":
		h.writeMarkdown(asString(body.Data["markdown"]), true)
	case "openPath":
		h.openPath(asString(body.Data["path"]))
	case "listFolder":
		folder := asString(body.Data["path"])
		if folder == "" {
			folder = h.folder
		}
		h.call("setFiles", listFolder(folder, asBool(body.Data["articles"])))
	case "pickImage":
		path := pickPath(false, "插入图片", "")
		if path != "" {
			h.call("insertImage", path)
		}
	case "pastePlain":
		h.call("insertText", clipboardText())
	case "copy":
		setClipboardText(asString(body.Data["text"]))
	case "openURL":
		openURL(asString(body.Data["url"]))
	case "theme":
		h.mu.Lock()
		h.cfg.Theme = asString(body.Data["theme"])
		h.mu.Unlock()
		h.saveSettings()
	case "aiConfig":
		h.pushAI()
	case "saveAI":
		h.mu.Lock()
		if base := strings.TrimSpace(asString(body.Data["base"])); base != "" {
			h.cfg.AIBase = base
		}
		if model := strings.TrimSpace(asString(body.Data["model"])); model != "" {
			h.cfg.AIModel = model
		}
		if key := asString(body.Data["key"]); key != "" {
			h.cfg.AIKey = key
		}
		h.mu.Unlock()
		h.saveSettings()
		h.pushAI()
	case "testAI":
		h.testAI(body.Data)
	case "polishCancel":
		h.cancelPolish()
	case "polish":
		h.startPolish(asInt(body.Data["id"]), polishMessages(body.Data))
	}
}

// testAI checks that the endpoint, the key and the model work. The values
// in the form are used, so a check can run before anything is saved.
func (h *host) testAI(data map[string]any) {
	base := strings.TrimSpace(asString(data["base"]))
	model := strings.TrimSpace(asString(data["model"]))
	key := strings.TrimSpace(asString(data["key"]))
	h.mu.Lock()
	if base == "" {
		base = h.cfg.AIBase
	}
	if model == "" {
		model = h.cfg.AIModel
	}
	if key == "" {
		key = h.cfg.AIKey
	}
	h.mu.Unlock()

	go func() {
		ok, message := polish.Check(base, key, model)
		h.call("aiTestResult", map[string]any{"ok": ok, "model": model, "message": message})
	}()
}

func (h *host) pushAI() {
	h.mu.Lock()
	payload := map[string]any{"base": h.cfg.AIBase, "model": h.cfg.AIModel, "hasKey": h.cfg.AIKey != "", "thinkingNote": polish.ThinkingNote(h.cfg.AIBase, h.cfg.AIModel)}
	h.mu.Unlock()
	h.call("setAI", payload)
}

func (h *host) openPath(path string) {
	markdown := ""
	folder := defaultFolder()
	if path != "" {
		info, err := os.Stat(path)
		if err != nil || info.IsDir() || info.Size() > 20<<20 {
			path = ""
		} else if data, err := os.ReadFile(path); err == nil && !bytes.Contains(data[:min(len(data), 4096)], []byte{0}) {
			markdown = string(data)
			folder = filepath.Dir(path)
		} else {
			path = ""
		}
	}
	h.path = path
	h.folder = folder
	h.mu.Lock()
	h.cfg.LastOpenedFile = path
	theme := h.cfg.Theme
	font := h.cfg.FontSize
	h.mu.Unlock()
	h.saveSettings()
	h.call("load", map[string]any{
		"path":     path,
		"folder":   folder,
		"markdown": markdown,
		"files":    listFolder(folder, false),
		"theme":    theme,
		"fontSize": font,
	})
}

func (h *host) writeMarkdown(markdown string, forceAs bool) {
	path := h.path
	if forceAs || path == "" {
		suggested := "未命名.md"
		if path != "" {
			suggested = filepath.Base(path)
		}
		path = pickPath(true, "保存", suggested)
		if path == "" {
			return
		}
	}
	if err := os.WriteFile(path, []byte(markdown), 0o644); err != nil {
		return
	}
	h.path = path
	h.folder = filepath.Dir(path)
	h.mu.Lock()
	h.cfg.LastOpenedFile = path
	h.mu.Unlock()
	h.saveSettings()
	h.call("markSaved", nil)
}

func (h *host) cancelPolish() {
	h.mu.Lock()
	if h.polish != nil {
		h.polish()
		h.polish = nil
	}
	h.serial = 0
	h.mu.Unlock()
}

func polishMessages(data map[string]any) []map[string]string {
	var messages []map[string]string
	if raw, ok := data["messages"].([]any); ok {
		for _, item := range raw {
			entry, ok := item.(map[string]any)
			if !ok {
				continue
			}
			role, content := asString(entry["role"]), asString(entry["content"])
			if role != "system" && role != "user" && role != "assistant" {
				continue
			}
			if content == "" {
				continue
			}
			messages = append(messages, map[string]string{"role": role, "content": content})
		}
	}
	if len(messages) > 0 {
		return messages
	}
	text := strings.TrimSpace(asString(data["text"]))
	if text == "" {
		return nil
	}
	return []map[string]string{
		{"role": "system", "content": "你是 Markdown 编辑。每一轮都按指定标记返回润色后的 Markdown 和本轮调整。不要输出 HTML，不要输出思考过程。"},
		{"role": "user", "content": text},
	}
}

func (h *host) startPolish(serial int, messages []map[string]string) {
	h.mu.Lock()
	if h.polish != nil {
		h.polish()
	}
	h.serial = serial
	base, key, model := h.cfg.AIBase, h.cfg.AIKey, h.cfg.AIModel
	ctx, cancel := context.WithTimeout(context.Background(), 60*time.Second)
	h.polish = cancel
	h.mu.Unlock()
	if serial <= 0 {
		return
	}
	h.call("polishProgress", map[string]any{"id": serial, "phase": "connecting", "model": model})
	total := 0
	for _, message := range messages {
		total += len([]rune(message["content"]))
	}
	if total == 0 {
		h.finishPolish(serial, "没有可润色的文字。", "")
		return
	}
	if total > 48000 {
		h.finishPolish(serial, "对话太长了，请重新打开润色。原文没有改动。", "")
		return
	}
	url := chatURL(base)
	if url == "" || strings.TrimSpace(key) == "" || strings.TrimSpace(model) == "" {
		h.finishPolish(serial, "needConfig", "")
		return
	}
	go func() {
		reply, errText := polish.Stream(ctx, url, key, model, messages, func(chunk string) {
			h.streamPolish(serial, chunk)
		}, func(phase string) {
			h.mu.Lock()
			current := h.serial
			h.mu.Unlock()
			if current == serial {
				h.call("polishProgress", map[string]any{"id": serial, "phase": phase})
			}
		})
		h.finishPolish(serial, errText, reply)
	}()
}

// streamPolish sends one incremental chunk to the editor while the model is
// still writing.
func (h *host) streamPolish(serial int, chunk string) {
	if chunk == "" {
		return
	}
	h.mu.Lock()
	current := h.serial
	h.mu.Unlock()
	if serial == 0 || serial != current {
		return
	}
	h.call("polishChunk", map[string]any{"id": serial, "chunk": chunk})
}

func (h *host) finishPolish(serial int, errText, reply string) {
	h.mu.Lock()
	current := h.serial
	h.mu.Unlock()
	if serial == 0 || serial != current {
		return
	}
	payload := map[string]any{"id": serial}
	if errText != "" {
		payload["error"] = errText
	} else {
		payload["text"] = reply
	}
	h.call("polishResult", payload)
}

func (h *host) call(fn string, payload any) {
	script := "window.mojian&&window.mojian." + fn + "(" + jsValue(payload) + ")"
	h.view.Dispatch(func() { h.view.Eval(script) })
}

func jsValue(v any) string {
	if v == nil {
		return "undefined"
	}
	data, err := json.Marshal(v)
	if err != nil {
		return "null"
	}
	text := string(data)
	text = strings.ReplaceAll(text, "<", `\u003c`)
	text = strings.ReplaceAll(text, "\u2028", `\u2028`)
	text = strings.ReplaceAll(text, "\u2029", `\u2029`)
	return text
}

func chatURL(base string) string {
	text := strings.TrimSpace(base)
	lower := strings.ToLower(text)
	if text == "" || (!strings.HasPrefix(lower, "https://") && !strings.HasPrefix(lower, "http://")) {
		return ""
	}
	return text
}

func listFolder(folder string, articles bool) []map[string]any {
	out := []map[string]any{}
	if folder == "" {
		return out
	}
	parent := filepath.Dir(folder)
	if parent != folder && !articles {
		out = append(out, map[string]any{"name": "..", "path": parent, "dir": true})
	}
	entries, err := os.ReadDir(folder)
	if err != nil {
		return out
	}
	dirs := []map[string]any{}
	files := []map[string]any{}
	allowed := map[string]bool{"md": true, "markdown": true, "txt": true, "png": true, "jpg": true, "jpeg": true, "gif": true, "webp": true, "svg": true}
	docs := map[string]bool{"md": true, "markdown": true, "txt": true}
	for _, entry := range entries {
		name := entry.Name()
		if strings.HasPrefix(name, ".") {
			continue
		}
		full := filepath.Join(folder, name)
		if entry.IsDir() {
			if !articles {
				dirs = append(dirs, map[string]any{"name": name, "path": full, "dir": true})
			}
			continue
		}
		ext := strings.ToLower(strings.TrimPrefix(filepath.Ext(name), "."))
		if articles && !docs[ext] {
			continue
		}
		if !articles && !allowed[ext] {
			continue
		}
		files = append(files, map[string]any{"name": name, "path": full, "dir": false})
	}
	sort.Slice(dirs, func(i, j int) bool {
		return strings.ToLower(dirs[i]["name"].(string)) < strings.ToLower(dirs[j]["name"].(string))
	})
	sort.Slice(files, func(i, j int) bool {
		return strings.ToLower(files[i]["name"].(string)) < strings.ToLower(files[j]["name"].(string))
	})
	out = append(out, dirs...)
	out = append(out, files...)
	if len(out) > 400 {
		return out[:400]
	}
	return out
}

func defaultFolder() string {
	home, err := os.UserHomeDir()
	if err != nil {
		return "."
	}
	docs := filepath.Join(home, "Documents")
	if info, err := os.Stat(docs); err == nil && info.IsDir() {
		return docs
	}
	return home
}

func asString(v any) string {
	text, _ := v.(string)
	return text
}

func asBool(v any) bool {
	flag, _ := v.(bool)
	return flag
}

func asInt(v any) int {
	switch n := v.(type) {
	case float64:
		return int(n)
	case int:
		return n
	default:
		return 0
	}
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

type openfilename struct {
	StructSize      uint32
	Owner           uintptr
	Instance        uintptr
	Filter          *uint16
	CustomFilter    *uint16
	MaxCustomFilter uint32
	FilterIndex     uint32
	File            *uint16
	MaxFile         uint32
	FileTitle       *uint16
	MaxFileTitle    uint32
	InitialDir      *uint16
	Title           *uint16
	Flags           uint32
	FileOffset      uint16
	FileExtension   uint16
	DefExt          *uint16
	CustData        uintptr
	Hook            uintptr
	TemplateName    *uint16
	Reserved        uintptr
	ReservedDword   uint32
	FlagsEx         uint32
}

func clipboardText() string {
	user32 := windows.NewLazySystemDLL("user32.dll")
	kernel32 := windows.NewLazySystemDLL("kernel32.dll")
	if r, _, _ := user32.NewProc("OpenClipboard").Call(0); r == 0 {
		return ""
	}
	defer user32.NewProc("CloseClipboard").Call()
	handle, _, _ := user32.NewProc("GetClipboardData").Call(13)
	if handle == 0 {
		return ""
	}
	ptr, _, _ := kernel32.NewProc("GlobalLock").Call(handle)
	if ptr == 0 {
		return ""
	}
	defer kernel32.NewProc("GlobalUnlock").Call(handle)
	return windows.UTF16PtrToString((*uint16)(unsafe.Pointer(ptr)))
}

func setClipboardText(text string) {
	utf, err := windows.UTF16FromString(text)
	if err != nil {
		return
	}
	kernel32 := windows.NewLazySystemDLL("kernel32.dll")
	user32 := windows.NewLazySystemDLL("user32.dll")
	mem, _, _ := kernel32.NewProc("GlobalAlloc").Call(0x0002, uintptr(len(utf)*2))
	if mem == 0 {
		return
	}
	ptr, _, _ := kernel32.NewProc("GlobalLock").Call(mem)
	if ptr == 0 {
		return
	}
	dest := unsafe.Slice((*uint16)(unsafe.Pointer(ptr)), len(utf))
	copy(dest, utf)
	kernel32.NewProc("GlobalUnlock").Call(mem)
	if r, _, _ := user32.NewProc("OpenClipboard").Call(0); r == 0 {
		return
	}
	user32.NewProc("EmptyClipboard").Call()
	user32.NewProc("SetClipboardData").Call(13, mem)
	user32.NewProc("CloseClipboard").Call()
}

func openURL(raw string) {
	lower := strings.ToLower(raw)
	if !strings.HasPrefix(lower, "https://") && !strings.HasPrefix(lower, "http://") && !strings.HasPrefix(lower, "mailto:") {
		return
	}
	verb, _ := windows.UTF16PtrFromString("open")
	file, _ := windows.UTF16PtrFromString(raw)
	windows.NewLazySystemDLL("shell32.dll").NewProc("ShellExecuteW").Call(0, uintptr(unsafe.Pointer(verb)), uintptr(unsafe.Pointer(file)), 0, 0, 1)
}

func pickPath(save bool, title, suggested string) string {
	buf := make([]uint16, 32768)
	if suggested != "" {
		copied, err := windows.UTF16FromString(suggested)
		if err == nil {
			copy(buf, copied)
		}
	}
	filter, _ := windows.UTF16FromString("Markdown 与图片\x00*.md;*.markdown;*.txt;*.png;*.jpg;*.jpeg;*.gif;*.webp\x00\x00")
	titlePtr, _ := windows.UTF16PtrFromString(title)
	defExt, _ := windows.UTF16PtrFromString("md")
	ofn := openfilename{
		Filter:  &filter[0],
		File:    &buf[0],
		MaxFile: uint32(len(buf)),
		Title:   titlePtr,
		Flags:   0x00080000 | 0x00000800,
		DefExt:  defExt,
	}
	if save {
		ofn.Flags |= 0x00000002
	} else {
		ofn.Flags |= 0x00001000
	}
	ofn.StructSize = uint32(unsafe.Sizeof(ofn))
	proc := windows.NewLazySystemDLL("comdlg32.dll").NewProc("GetOpenFileNameW")
	if save {
		proc = windows.NewLazySystemDLL("comdlg32.dll").NewProc("GetSaveFileNameW")
	}
	r, _, _ := proc.Call(uintptr(unsafe.Pointer(&ofn)))
	if r == 0 {
		return ""
	}
	return windows.UTF16ToString(buf)
}
