#!/usr/bin/env python3
"""Generate native-bridge.md (narrative + generated API table)."""
import re, ast, json

blocks = []
cur = None
for ln in open('strrefs2.txt', encoding='utf8', errors='replace'):
    if ln.startswith('0x'):
        if cur:
            blocks.append(cur)
        m = re.match(r'^(0x[0-9a-f]+) (.*) @(0x[0-9a-f]+)$', ln.rstrip('\n'))
        try:
            t = ast.literal_eval(m.group(2))
        except Exception:
            t = m.group(2)
        cur = {'addr': m.group(1), 'text': t, 'site': m.group(3), 'fns': []}
    elif ln.startswith('    <- ') and cur:
        cur['fns'] = [f.strip() for f in ln[6:].strip().split(',')]
if cur:
    blocks.append(cur)

api = []
for b in blocks:
    if re.match(r'^[a-zA-Z]+\.[a-zA-Z][A-Za-z0-9]*$', b['text']):
        api.append(b)
api.sort(key=lambda b: b['text'])
groups = {}
for b in api:
    g = b['text'].split('.')[0]
    groups.setdefault(g, []).append(b)

NARRATIVE = """# Typora 1.12.6 (build 7588) — Native ⇄ JavaScript Bridge Contract

Target: `/Users/longjianwei/Desktop/ai-agent/typora-analysis/artifacts/Typora-arm64`
Web layer: `/Applications/Typora.app/Contents/Resources/TypeMark/` (CodeMirror editor, `index.html`)

The native shell does **not** contain the editor. The editor is a web app inside a `WKWebView`.
The native side is a **command bus**: it owns windows, documents, files, preferences and the OS
integration, and it exposes that to the page as a set of named APIs.

---

## 1. Two independent bridges

| # | bridge | direction | transport | classes |
|---|---|---|---|---|
| 1 | **WebKit script message handler** | JS → native | `window.webkit.messageHandlers._setting.postMessage(JSON)` | `WKWebViewWindowController` (preference/welcome/license windows) |
| 2 | **Command bridge** | native → JS, and JS → native via `postMessage`/`callSync` | `evaluateJavaScript:` / `evaluateJavaScriptSync:` + `WKWebViewJavascriptBridge` | `CommandBridge` + 13 `*Commands` classes |

Bridge 1 exists **only** for the auxiliary `WKWebViewWindow`-based windows
(`Preferences`, `Welcome`, `License`). Bridge 2 is the one used by the document editor.

---

## 2. Bridge 1 — WKScriptMessageHandler (`_setting`)

* **Handler name:** `_setting`
  * `__cstring` vmaddr `0x1000a2317` (file offset `0xa2317`)
  * registered in `-[WKWebViewWindowController setupWebview]`; removed in `dealloc` / `windowWillClose:`
* **Entry point:** `-[WKWebViewWindowController userContentController:didReceiveScriptMessage:]`
  * vmaddr `0x100056490` (file offset `0x56490`)
  * the same IMP is also exported as `jsCallback:data:`
  * REA Evidence `ev_4b495e95263d862760ccda57d4da4bc10702ba46cf70460254a62106a153588b`
* **Payload shape** (JSON object, keys observed in the cstring pool):
  * `name` — the command to dispatch (string)
  * `data` — the payload object (string/JSON)
  * `key`, `value` — used by the `put` / `get` setting commands
  * `id` — correlation id echoed back through `jsCallback:data:`
* **Recognised `name` values** (from `__cstring` referenced by the dispatcher):

| `name` | native effect |
|---|---|
| `get` | read a setting |
| `put` | write a setting (`key`, `value`) |
| `openLink` | open a URL (`openURL:relatedTo:anchor:` in `PathCommands`) |
| `openFolder` | open a folder in the library |
| `selectFolderOrFile` | show a folder/file chooser (`selectFolder:onComplete:`) |
| `exitFocusAndTypewriterMode` | leave focus / typewriter mode |
| `updateDebugMode` | toggle WebKit developer extras |
| `updateWindowStyle` | re-apply the titlebar/window style |
| `enableAutoUpdate` | toggle the auto-updater |
| `license.show` | show the license panel |
| `autoUpdateToDev` | switch the update channel to dev |

* **Native → JS in the same windows** (injected scripts):
  * `window._options={%@%@}` — `-[WKWebViewWindowController optionEval]` (vmaddr `0x100055a44`)
  * `window._options.hasLicense=true; window.forceReload();` — `-[WKPreferenceController onFillLicense]`
  * `window._options.hasLicense=false; window.forceReload();` — `-[WKPreferenceController onUnfillLicense]`
  * `window.makeHighlight('%@')` — `-[WKWebViewWindowController showAndHighlight:]`

---

## 3. Bridge 2 — the Command bridge

### 3.1 Object graph

`-[CommandBridge registerJavascriptAPIs]` (vmaddr `0x10000e948`, REA Evidence
`ev_3dd6183062ff4c789b997cb2d5502c270b045a244621c14d21a23525e1485de9`) allocates one
`*Commands` object per API group, each initialised with `initWithBridge:` and stored in an ivar of
`CommandBridge`:

| ivar of `CommandBridge` | class | API namespace |
|---|---|---|
| `_documentCommands` | `DocumentCommands` | `document.*` |
| `_windowCommands` | `WindowCommands` | `window.*` |
| `_controllerCommands` | `ControllerCommands` | `controller.*` |
| `_settingCommands` | `SettingCommands` | `setting.*` |
| `_clipboardCommands` | `ClipboardCommands` | `clipboard.*` |
| `_contextMenuCommands` | `ContextMenuCommands` | `contextMenu.*` |
| `_pathCommands` | `PathCommands` | `path.*` |
| `_libraryCommands` | `LibraryCommands` | `library.*` |
| `_imageCommands` | `ImageCommands` | `images.*` |
| `_menuCommands` | `MenuCommands` | `menu.*` |
| `_quickOpenCommands` | `QuickOpenCommands` | `quickOpen.*` |
| `_touchbarCommands` | `TouchbarCommands` | `touchBar.*` |
| `_wordCommands` | `WordCommands` | `word.*` |

(`CommandsBase` ivars: `_bridge`; `CommandsBase` API: `initWithBridge:`, `setup`, `bridge`,
`webView`, `controller`, `document`, `window`, `selectorForWebScriptName:`, `callMethod:data:`.)

`+[CommandBridge groupForString:]` maps a group token to the owning object. Tokens observed:
`path`, `document`, `setting`, `touchbar`, `menu`, `controller`, `contextMenu`, `library`,
`clipboard`, `images`.

### 3.2 The transport primitives

| native selector | JS name | notes |
|---|---|---|
| `onPostMessage:data:` / `evaluateJavaScriptSync:` | `postMessage` | fire-and-forget native → JS |
| `callSync:` | `callSync` | synchronous native → JS; payload keys `name`, `data`, `method` |

`-[CommandBridge registerHandler:handler:]` / `removeHandler:` / `callHandler:` /
`callHandler:data:` / `callHandler:data:responseCallback:` / `callHandlerWhenReady:data:` are the
`WKWebViewJavascriptBridge` primitives used to implement the typed calls.

`-[WKWebViewJavascriptBridge userContentController:didReceiveScriptMessage:]` (vmaddr `0x100055674`)
is the raw WK side of the bridge; `WebViewJavascriptBridgeBase` (34 methods) implements the
queue/serialise machinery (`_queueMessage:`, `_dispatchMessage:`, `_serializeMessage:pretty:`,
`_deserializeMessageJSON:`, `isWebViewJavascriptBridgeURL:`, `isSchemeMatch:`, `isQueueMessageURL:`,
`isBridgeLoadedURL:`). It is the well-known open-source
`WebViewJavascriptBridge` pattern (custom URL scheme + `WKFlushMessageQueue`).

### 3.3 Native → JS events

`-[CommandBridge triggerEvent:data:from:complete:]` dispatches a DOM event in the page:

```js
var e = document.createEvent('Events');
e.initEvent('%@', true, false);
e.data=%@ || {};
%@.dispatchEvent(e);
(e.data.resultFromFront || '')
```

* `%@` #1 = event name
* `%@` #2 = `data` payload (JSON) — the key `document` is used for document-scoped events
* `%@` #3 = the DOM target (default `document`)

`-[CommandBridge presetScriptOnReady:]` injects
`document.addEventListener('DOMContentLoaded', function () {%@});` — the "on ready" hook.
`presetScriptOnStart:` / `presetScriptOnEnd:` are the matching start/end hooks.

`+[JSEventHelper triggerEvent:forWebView:]` and
`+[JSEventHelper triggerEvent:withArgs:forWebView:]` /
`+[JSEventHelper triggerEvent:withArgs:forObject:forWebView:]` are the static helpers used to fire
events at a specific `WKWebView`.

### 3.4 The web-layer API surface (217 names)

Every name below is a `__cstring` literal that is registered as a JS-callable API. The
"registered by" column gives the `*Commands` class whose `setup` method references it.

"""

TAIL = """
---

## 4. Known JS snippet templates embedded natively

| template | used by |
|---|---|
| `if (window.File.editor && !File.isLocked) { File.editor.selection.selectPhrase(); File.editor.UserOp.backspaceHandler(File.editor, null, 'delSelection'); }` | `-[TyWindowController(Op) opDeleteScope:]` |
| `if (window.File.editor && !File.isLocked) { File.editor.selection.selectWord(false, true); File.editor.UserOp.backspaceHandler(File.editor, null, 'delSelection'); }` | `-[TyWindowController(Op) opDeleteWord:]` |
| `File.editor.library.openFileCommand(File.editor.contextMenu.getContextTarget())` | `-[ContextMenuCommands(Files) openFile:]` |
| `File.editor.library.openFileInNewWindowCommand(...)` | `-[ContextMenuCommands(Files) openFileInNewWindow:]` |
| `File.editor.library.copyFullPathCommand(...)` | `-[ContextMenuCommands(Files) copyFullPath:]` |
| `File.editor.library.revealFileInFinderCommand(...)` | `-[ContextMenuCommands(Files) revealFileInFinder:]` |
| `File.editor.library.newFileCommand(...)` | `-[ContextMenuCommands(Files) newFileInLibraryView:]` |
| `File.editor.library.renameFileCommand(...)` | `-[ContextMenuCommands(Files) renameFileInLibraryView:]` |
| `File.editor.library.newFolderCommand(...)` | `-[ContextMenuCommands(Files) newFolderInLibraryView:]` |
| `File.editor.library.deleteFileCommand(...)` | `-[ContextMenuCommands(Files) trashFile:]` |
| `File.editor.library.showFilePropertyCommand(...)` | `-[ContextMenuCommands(Files) showFileProperty:]` |
| `File.editor.library.duplicateFileCommand(...)` | `-[ContextMenuCommands(Files) duplicateFileInLibraryView:]` |
| `File.editor.imgEdit.copyToTargetFolderAction()` | `-[ContextMenuCommands(Edit) copyImgToTarget:]` |
| `File.editor.imgEdit.copyToTargetFolderAction(true)` | `-[ContextMenuCommands(Edit) moveImgToTarget:]` |
| `File.option && (File.option.remapUnicodePunctuation = true/false)` | `-[TyApplicationDelegate setRemapPunctuation:onStart:]` |
| `window.File.editor && File.editor.beforeSpellChecking()` / `afterSpellChecking()` | `-[DocWebView(WK) checkSpelling:]` |
| `window.clientHandlerOnPresentationMoved()` | native → JS layout callback |

## 5. Editor (CodeMirror) hosting — how the page is loaded

* `-[DocWebView awakeFromNib]` / `-[DocWebView(WK) awakeFromNibImpl]` build the `WKWebView`
  configuration: `defaultConfig` sets `allowFileAccessFromFileURLs`, `backspaceKeyNavigationEnabled`,
  `developerExtrasEnabled` (from the `WebKitDeveloperExtras` setting), `noMagnification`.
* The bundle resource root is `TypeMark` (`__cstring` `0x1000a287f`); the document page is
  `TypeMark/index.html` (`0x1000a28ab`).
* `-[DocWebView(WK) webView:decidePolicyForNavigationAction:decisionHandler:]` rewrites
  navigation to `TypeMark/index.html`.
* `textbundle://` is registered as a `WKURLSchemeHandler` (`DocWebViewURLHandler`) so the web layer
  can read the assets of a `.textbundle` package.
* Spelling: `-[DocWebView(WK) checkSpelling:]` brackets the native spell check with
  `window.File.editor && File.editor.beforeSpellChecking()` / `afterSpellChecking()`.
* JS errors are logged as `[Bridge] error on exec js (%@): %@`
  (`-[DocWebView(WK) evaluateJavaScriptImpl:]`).

## 6. Reverse direction summary (JS → native), grouped

| direction | mechanism |
|---|---|
| preference window JS → native | `window.webkit.messageHandlers._setting.postMessage(JSON{name,data,key,value,id}})` → `-[WKWebViewWindowController userContentController:didReceiveScriptMessage:]` |
| editor JS → native | `postMessage` / `callSync` primitives on `CommandBridge` → `callHandler:data:responseCallback:` on `WKWebViewJavascriptBridge` |
| native → editor JS | `evaluateJavaScript:` / `evaluateJavaScriptSync:` / `callHandler:` on `WKWebViewJavascriptBridge`, plus DOM `dispatchEvent` via `triggerEvent:data:from:complete:` |

See `native-evidence.md` for the evidence table backing each claim.
"""

out = [NARRATIVE]
for g in sorted(groups):
    out.append(f"### 3.4.{list(sorted(groups)).index(g)+1} `{g}.*`  ({len(groups[g])} names)\n")
    out.append("| API name | `__cstring` vmaddr | registered by |")
    out.append("|---|---|---|")
    for b in sorted(groups[g], key=lambda x: x['text']):
        reg = "; ".join(sorted({f for f in b['fns'] if 'setup' in f or 'initWithBridge' in f})) or (b['fns'][0] if b['fns'] else "")
        out.append(f"| `{b['text']}` | `{b['addr']}` | {reg} |")
    out.append("")
out.append(TAIL)

open('../notes/native-bridge.md', 'w').write("\n".join(out))
print("wrote native-bridge.md; groups:", len(groups), "apis:", len(api))
