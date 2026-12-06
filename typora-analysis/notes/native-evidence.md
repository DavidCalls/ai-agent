# Typora 1.12.6 (build 7588) — Evidence Table (native shell)

Target under analysis (read-only, never modified or executed):

| item | value |
|---|---|
| analysed image | `/Users/longjianwei/Desktop/ai-agent/typora-analysis/artifacts/Typora-arm64` |
| sha256 | `43a16419160fe380f639f3b40f19523c9648b271bcadcb148c5c9e9287481279` |
| format / arch | Mach-O 64-bit executable, arm64 (thin slice of `/Applications/Typora.app/Contents/MacOS/Typora`) |
| image base | `0x100000000` |
| segments | `__TEXT` 0x100000000/0xc0000 · `__DATA_CONST` 0x1000c0000/0x18000 · `__DATA` 0x1000d8000/0x14000 · `__LINKEDIT` 0x1000ec000 |
| bundle resources | `/Applications/Typora.app/Contents/Resources` (incl. `TypeMark/`, `Base.lproj/`, `Assets.car`) |

**Legend** — `OBSERVED` = directly read from the artifact/tool output ·
`INFERRED` = derived by reasoning over observations · `UNKNOWN` = not determinable from available data.

REA evidence IDs below are from the Ghidra 12.1.4 provider via the `rea` MCP server
(`open_binary` with `provider_id: "ghidra"`). "file offset" = byte offset inside
`artifacts/Typora-arm64`.

---

## A. Tooling / extraction facts

| # | Conclusion | Evidence | Target | Ref | Status |
|---|---|---|---|---|---|
| A1 | Binary is arm64 Mach-O, sha256 `43a1641…81279` | `tools.rea.open_binary({path:"…/Typora-arm64", provider_id:"ghidra"})` → `{"format":"mach-o","kind":"executable","sha256":"43a1641…"}` | Typora-arm64 | REA `open_binary` | OBSERVED |
| A2 | Segment/section map, image base `0x100000000`, `__objc_methname` @`0x1000a4778` (0x12022 B), `__objc_classname` @`0x1000b74f5`, `__cstring` @`0x100099144` (0xb634 B) | `tools.rea.binary_overview({})` | Typora-arm64 | REA `ev_56064fcdd6453dc90fb12041be4121c769917b64e19700b2c20fdc32932a5952` | OBSERVED |
| A3 | 6411 procedures analysed by Ghidra | `tools.rea.list_procedures({detail:"summary"})` → `coverage.examined=6411` | Typora-arm64 | REA `ev_b6b68944b3b5ed9643a36aa09b79defb299549efbaffc803f6366ce19b5cfffa` | OBSERVED |
| A4 | 236 `_OBJC_CLASS_$_*` symbols; 99 classes in `__objc_classlist`; 14 categories in `__objc_catlist` | `nm -nm Typora-arm64 \| grep _OBJC_CLASS_\$_` ; `otool -ov` | Typora-arm64 | file offsets `0x…`; `work/objc_dump.txt` | OBSERVED |
| A5 | **Method names could not be read from the relative method lists**: `otool` reports `entsize 12 (relative)` and resolves `imp` correctly but computes `name`/`types` addresses as `field_addr + rel` → `0x1000e5958` (inside `__DATA_CONST`, not `__objc_methname`). Independently verified that no single base constant makes `base+name_rel` land on a string boundary inside `__objc_methname` for all 19 entries of `QuickOpenCommands` (0 exact candidates over the 22125 surviving range). | `otool -ov` output + brute-force script `work/…` | Typora-arm64 | `work/objc_dump.txt` lines 1-60 | OBSERVED |
| A6 | Consequently the **method inventory (121 classes / 2055 selectors)** was taken from the disassembler's own symbol labels `-[Class method]:` / `+[Class method]:`, which otool *does* emit correctly | `otool -arch arm64 -tvV artifacts/Typora-arm64` → `work/disasm.txt`; parser `work/parsed.py` | Typora-arm64 | `work/methods.json` | OBSERVED |
| A7 | `otool -ov` + `otool -tvV` resolve *ObjC class refs* and *selector names* on `objc_msgSend` calls (e.g. `bl "_objc_msgSend$registerHandler:handler:"`) | `work/disasm.txt` | Typora-arm64 | grep `objc_msgSend\$` | OBSERVED |
| A8 | `__cstring` → referencing-function map was reconstructed from `adrp`+`add` pairs in the disassembly, joined to the `char*` sites in `__DATA_CONST`/`__DATA` (2191 sites) | `work/strrefs2.py` → `work/strrefs2.txt` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |

---

## B. Window / document architecture

| # | Conclusion | Evidence | Target | Ref | Status |
|---|---|---|---|---|---|
| B1 | Main window controller is `TyWindowController : NSWindowController`, 46 instance methods, 24 ivars (`_fileURL`, `pathTask`, `contentTask`, `emptyPathTask`, `lastSearchKey`, `lastExport`, `_iPicBridge`, `folderChangeNotifier`, `monitorInfo`, …) | `otool -ov` classlist + `otool -tvV` labels | Typora-arm64 | `notes/native-classes.md` §"Window / document shell" | OBSERVED |
| B2 | Editor pane is `DocWebView : WKWebView` (49 methods; ivars `bridge`, `parentWindow`, `contextState`, `_candidateList`, `onDropping`, `_pageHasLoaded`, `_touchBarDelegate`) | same | Typora-arm64 | same | OBSERVED |
| B3 | `DocWebView` has a `WK` category (`DocWebView(WK)`, 15 methods) that builds the `WKWebViewConfiguration` and installs a `WKURLSchemeHandler` | `otool -tvV` labels; `+[DocWebView(WK) defaultConfig]` | Typora-arm64 | `work/methods.json` | OBSERVED |
| B4 | The document page is the bundled `TypeMark/index.html`; the resource root is `TypeMark` | `__cstring` `0x1000a287f` (`'TypeMark'`) and `0x1000a28ab` (`'TypeMark/index.html'`); both referenced by `-[DocWebView(WK) awakeFromNibImpl]` / `-[DocWebView(WK) webView:decidePolicyForNavigationAction:decisionHandler:]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| B5 | `textbundle` is registered as a `WKURLSchemeHandler` (`setURLSchemeHandler:forURLScheme:` call at vmaddr `0x10005b164` inside `+[DocWebView(WK) defaultConfig]`); the handler is `DocWebViewURLHandler` with `webView:startURLSchemeTask:` / `webView:stopURLSchemeTask:` / `+mimeTypeForFileAtPath:` | disassembly at `0x10005b14c-0x10005b168`; the cfstring at `0x1000c7168` → `__cstring 0x10009d675` = `'textbundle'` | Typora-arm64 | `work/disasm.txt` line ≈93770 | OBSERVED |
| B6 | Split/focus modes: `TyWindowController(ViewMode)` implements `toggleSourceMode:`, `toggleFocusMode:`, `toggleTypeWriterMode:`, `toggleOutlinePopover:`, `toggleSidebar`, `toggleFileList`, `toggleFileTree`, `toggleGlobalSearch`, `zoomIn/zoomOut/resetZoom/setZoom:`; `isFocusMode`/`isTypeWriterMode` are read in `-[WKWebViewWindowController exitFocusAndTypewriterMode]` | `otool -tvV` labels; `__cstring` `0x10009d8d7`, `0x10009d8f9` | Typora-arm64 | `work/methods.json`, `work/strrefs2.txt` | OBSERVED |
| B7 | Document model is `Document : NSDocument` (84 methods) with `DocumentController : NSDocumentController` (34 methods) and `DocumentSnap`/`DocumentPath` value objects | `otool -ov` + labels | Typora-arm64 | `notes/native-classes.md` | OBSERVED |
| B8 | `Document` file-type handling uses UTI `net.daringfireball.markdown` and bundle UTI `org.textbundle.package`; `.textbundle` is a supported save format (`fileNameExtensionForType:saveOperation:`) | `__cstring` `0x1000a0c17` referenced by `-[Document autosavingFileType]`, `saveToURL:ofType:forSaveOperation:completionHandler:`, `readFromFileWrapper:ofType:error:]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| B9 | The auxiliary windows (`Preferences`, `Welcome`, `License`) are **web** windows: `WKPreferenceController`, `WelcomeWindowController`, `LicenseWindowController` all derive from `WKWebViewWindowController : NSWindowController` and load `TypeMark/page-dist/setting.html?os=mac%@`, `…/welcome.html?os=mac`, `…/license.html?%@` | `otool -ov` superclass; `__cstring` `0x10009f0b4`, `0x1000a0268`, `0x10009a8c4` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| B10 | `MainMenu.nib` could **not** be decompiled: `ibtool` requires the full Xcode (`xcode-select: error: tool 'ibtool' requires Xcode`). The menu→action mapping below is therefore reconstructed from the action selectors in the binary + `Menu.strings`, not from the nib. | `ibtool --objects Base.lproj/MainMenu.nib` → error | Resources/Base.lproj | shell | UNKNOWN (exact nib hierarchy) |

---

## C. Menu structure

| # | Conclusion | Evidence | Target | Ref | Status |
|---|---|---|---|---|---|
| C1 | Menu titles are localized via `Menu.strings` (**295 keys**) applied by ObjC categories `NSMenu(AGi18n)`, `NSMenuItem(AGi18n)`, `NSTextField(AGi18n)`, `NSButton(AGi18n)`, `NSSegmentedControl(AGi18n)`, `NSWindow(AGi18n)`, `NSObject(AGi18n)` — all with `localizeFromNib` | `otool -ov` `__objc_catlist` (14 categories, 7 `AGi18n` ones) ; `plutil -convert json -o - Base.lproj/Menu.strings` → 295 keys | Typora-arm64 + Resources | `work/objc_dump.txt`, `notes/native-strings.md` §1 | OBSERVED |
| C2 | The menu **actions** are implemented as ObjC categories on `TyWindowController`: `(Op)` 78 methods, `(Edit)` 42, `(Files)` 29, `(Export)` 36, `(ViewMode)` 24, `(Window)` 18, `(ImageExport)` 7, `(Search)` 9 | `otool -tvV` labels `-[TyWindowController(Op) opHeader1:]` etc. | Typora-arm64 | `notes/native-classes.md` | OBSERVED |
| C3 | `MenuCommands : CommandsBase` (10 methods) resolves/enables menu items at runtime: `+itemForKey:under:`, `findMenuItem:`, `nullash:`, `updateMenuItem:for:`, `updateMenu:`, `updateZoomImageMenu:`, `updateTableMenu:`; `+[I18nUtils getLocalizedMenuItem:]` does the `Menu.strings` lookup | `otool -tvV` labels; `__cstring` refs to `+[MenuCommands itemForKey:under:]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| C4 | The web layer also drives menus: `menu.updateMenu` is a registered JS API (handled by `MenuCommands setup`); the native→JS call is `-[MenuCommands updateMenu:]` | `__cstring` `0x1000a2963` ← `-[MenuCommands setup]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| C5 | Context menus are built natively in `ContextMenuCommands` (76) + `(Edit)` (49) + `(Files)` (26) and pushed to JS via `contextMenu.setItems` | labels; `__cstring` `0x10009b9af` ← `-[ContextMenuCommands setup]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| C6 | `TyApplicationDelegate` (91 methods) owns app-level menu items via ivars `_exportMenuItem`, `_smartyPantsMenuItem`, `_allowMagnification`, `_importImageMenuItem`, `_sourceCodeMenuItem`, `_levelUpItem`, `_levelDownItem`, `_clearFormatItem`, `_welcomePanelItem`, `_licensePanelItem`, `_pandoc`, `_preferences`, `_menuObserver` | `otool -ov` ivars; labels | Typora-arm64 | `work/ivars.json` | OBSERVED |

---

## D. Preferences

| # | Conclusion | Evidence | Target | Ref | Status |
|---|---|---|---|---|---|
| D1 | `Setting : NSObject` (36 methods) is the defaults façade: `+sharedInstance`, `get:`, `getBool:`, `getDouble:`, `getInteger:`, `get:withDefault:`, `put:for:`, `putTmp:for:`, `remove:`, `setKey:withValue:`, `getInstanceKey`, `getUserId`, `getAppVersion`, `getLocale`, `systemDarkMode`, `shouldUseDarkTheme`, `curTheme`, `saveWithoutAskOnSwitchFile` | `otool -ov` + labels | Typora-arm64 | `notes/native-classes.md` | OBSERVED |
| D2 | `Setting` is a **per-instance** store (ivar `_instanceKey`) layered over `NSUserDefaults standardUserDefaults` (calls at vmaddr `0x10000bb8c`, `0x10000bca4`, `0x10000e2cc`) | `otool -tvV` (`Objc class ref: _OBJC_CLASS_$_NSUserDefaults`, `bl _objc_msgSend$standardUserDefaults`) | Typora-arm64 | `work/disasm.txt` | OBSERVED |
| D3 | The exact set of defaults keys is enumerated in `notes/native-strings.md` §2 (24 keys). They are observed as `__cstring` literals referenced by `Setting`/`SettingCommands`/`TyApplicationDelegate`/`DocumentController`. | `work/strrefs2.txt` filtered on those functions | Typora-arm64 | `notes/native-strings.md` §2 | OBSERVED |
| D4 | The **settings exposed to the web layer** are pushed as a JS prologue by `+[SettingCommands _preSetupScript]` / `+[SettingCommands _preSetupScriptExtra]` (the latter is the `"hidePrintPageMarginX: 1,"` style extra snippet) which build `window._options = {…}` | `__cstring` `0x10009e505` (`'window._options = {\n'`) ← `-[SettingCommands preSetupScript]`; `__cstring` `0x10009e0cf` (`'hidePrintPageMarginX: 1,'`) ← `+[SettingCommands _preSetupScriptExtra]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| D5 | Settings named in that prologue: `hasUpdate`, `useMirrorInCN`, `autoUpdateToDev`, `indentFirstLine`, `hideBrAndLineBreak`, `ignoreLineBreak`, `smartQuote`, `smartDash`, `SmartyPantsOnRendering`, `remapPunctuation`, `zoomFactor`, `always_show_wordcount`, `wordCountDelimiter`, `allow_image_upload`, `WebKitDeveloperExtras` | `work/strrefs2.txt` filtered on `SettingCommands _preSetupScript` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| D6 | The native **Preferences window** is a web page (`TypeMark/page-dist/setting.html?os=mac%@`), not a native pane; the only native pane is the *image* group (`image-setting-group`) opened by `-[TyApplicationDelegate openPreferenceForImages:]` | `__cstring` `0x10009f0b4` ← `-[WKPreferenceController pageURL]`; `0x10009d11c` ← `-[TyApplicationDelegate openPreferenceForImages:]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |

---

## E. Native ⇄ JS bridge

| # | Conclusion | Evidence | Target | Ref | Status |
|---|---|---|---|---|---|
| E1 | The only WKScriptMessageHandler name is **`_setting`** | `tools.rea.search_strings({pattern:"_setting"})` → `0x1000a2317` | Typora-arm64 | REA `ev_d371cc877733d1300b009e4001dc9ee5ae700edd26e589f881c83e89edcf0f46` | OBSERVED |
| E2 | The web layer uses it as `window.webkit.messageHandlers._setting.postMessage` (4 occurrences) | `grep -rhoE "webkit\.messageHandlers\.[A-Za-z0-9_.]*" TypeMark/` | Resources/TypeMark | shell | OBSERVED |
| E3 | JS→native entry point: `-[WKWebViewWindowController userContentController:didReceiveScriptMessage:]` @ vmaddr `0x100056490` (alias `jsCallback:data:`) | `tools.rea.analyze_function({procedure:"0x100056490"})`; `otool -tvV` labels | Typora-arm64 | REA `ev_4b495e95263d862760ccda57d4da4bc10702ba46cf70460254a62106a153588b` | OBSERVED |
| E4 | That dispatcher reads the message keys `name`, `data`, `key`, `value`, `id` and switches on `name` ∈ {`get`,`put`,`openLink`,`openFolder`,`selectFolderOrFile`,`exitFocusAndTypewriterMode`,`updateDebugMode`,`updateWindowStyle`,`enableAutoUpdate`,`license.show`,`autoUpdateToDev`} | `__cstring` refs to `-[WKWebViewWindowController userContentController:didReceiveScriptMessage:]`: `0x100099abaa`(`name`), `0x100099abaf`(`data`), `0x10009d0ff`(`key`), `0x10009d0f9`(`value`), `0x100099699`(`id`), `0x10009e604`(`get`), `0x1000a1472`(`put`), `0x1000a1e53`(`openLink`), `0x1000a2396`(`selectFolderOrFile`), `0x1000a23a9`(`openFolder`), `0x1000a23b4`(`exitFocusAndTypewriterMode`), `0x1000a23cf`(`updateDebugMode`), `0x1000a23df`(`updateWindowStyle`), `0x1000a2385`(`enableAutoUpdate`), `0x100099b63`(`license.show`), `0x1000995ac`(`autoUpdateToDev`) | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| E5 | `-[CommandBridge registerJavascriptAPIs]` @ `0x10000e948` creates the 13 `*Commands` objects via `initWithBridge:` | `tools.rea.analyze_function({procedure:"0x10000e948"})`; disasm shows `Objc class ref: MenuCommands/SettingCommands/ClipboardCommands/ContextMenuCommands/ImageCommands/ControllerCommands/LibraryCommands/PathCommands` + `bl "_objc_msgSend$initWithBridge:"` | Typora-arm64 | REA `ev_3dd6183062ff4c789b997cb2d5502c270b045a244621c14d21a23525e1485de9` (and parent `ev_790994e320fdad92f5226e28daa828e77ac0aa02ed465f6057a6289ccb32b467`) | OBSERVED |
| E6 | `+[CommandBridge groupForString:]` maps group tokens → owning object: `path`, `document`, `setting`, `touchbar`, `menu`, `controller`, `contextMenu`, `library`, `clipboard`, `images` | `__cstring` refs to `-[CommandBridge groupForString:]`: `0x100099435`, `0x10009aabd`, `0x10009abcd`, `0x10009abd5`, `0x10009abde`, `0x10009abee`, `0x10009abf4`, `0x10009abfa`, `0x10009ac02`, `0x10009ac0c` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| E7 | Native→JS event mechanism is a DOM `Events` dispatch: `var e = document.createEvent('Events'); e.initEvent('%@', true, false); e.data=%@ \|\| {}; %@.dispatchEvent(e); (e.data.resultFromFront \|\| '')` | `__cstring` `0x10009aac6` ← `-[CommandBridge triggerEvent:data:from:complete:]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| E8 | The "ready" hook injects `document.addEventListener('DOMContentLoaded', function () {%@});` | `__cstring` `0x10009ab69` ← `-[CommandBridge presetScriptOnReady:]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| E9 | The two script primitives are `postMessage` and `callSync`; `callSync:` payload keys are `name`, `data`, `method` | `+[CommandBridge webScriptNameForSelector:]` → `__cstring` `0x10009ac13`(`postMessage`), `0x10009ac1f`(`callSync`); `-[CommandBridge callSync:]` → `0x10009abaa`(`name`), `0x10009abaf`(`data`), `0x10009abb4`(`method`) | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| E10 | **217** JS API names are registered (full table in `notes/native-bridge.md` §3.4), grouped as `document.*`, `window.*`, `controller.*`, `setting.*`, `clipboard.*`, `contextMenu.*`, `path.*`, `library.*`, `images.*`, `menu.*`, `quickOpen.*`, `touchBar.*`, `word.*`, `globalSearch.*`, `export.*`, `editor.*`, `logger.*`, … | `work/jsapi.txt` (generated from `work/strrefs2.txt`) | Typora-arm64 | `notes/native-bridge.md` | OBSERVED |
| E11 | The bridge implementation is the open-source `WebViewJavascriptBridge` pattern: `WebViewJavascriptBridgeBase` (34 methods) + `WKWebViewJavascriptBridge` (25) + `WebViewJavascriptBridge` (19) with `WKFlushMessageQueue`, `_queueMessage:`, `_dispatchMessage:`, `_serializeMessage:pretty:`, `_deserializeMessageJSON:` | `otool -ov`/`-tvV` labels; `__cstring` `0x1000a6ab2` (`T@"NSMutableDictionary",&,N,V_messageHandlers`), `0x1000a8cbe` (`addScriptMessageHandler:name:`) | Typora-arm64 | `work/methods.json` | OBSERVED |
| E12 | `__bridge__` is the namespace used for native JS alert/confirm/input panels | `tools.rea.search_strings({pattern:"__bridge__"})` → `0x10009abbb` ← `-[CommandBridge webView:runJavaScriptTextInputPanelWithPrompt:…]` | Typora-arm64 | REA `ev_06958002928979a1f181f7a3608614929b5e2804f7022d35f5b83050d52e520c` | OBSERVED |
| E13 | The web layer's own entry point into the page is `window.File.<group>.<method>`: the native `__cstring` pool contains **8** `window.File.editor` fragments and **112** `File.editor.*` API fragments, and the bundled page references `window.File.editor` / `window.File.isLocked` / `window.File.isMacOrMacNode` | `grep -c "window\.File\.editor" __cstring.txt` → 8 ; `grep -oE "window\.File\.[A-Za-z0-9_.]*" TypeMark/` | Typora-arm64 + Resources/TypeMark | `work/cstrings.txt` | OBSERVED |

---

## F. File handling, export, search (ripgrep)

| # | Conclusion | Evidence | Target | Ref | Status |
|---|---|---|---|---|---|
| F1 | The bundled ripgrep is selected by arch: `TypeMark/lib/bin/arm/rg` (arm64) / `TypeMark/lib/bin/x64/rg` | `__cstring` `0x1000a2995` / `0x1000a29ad` ← `-[TyWindowController(Search) prepTask:]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| F2 | REA xref chain for the arm64 path: string `0x1000a2995` ← data `0x1000cfe78` | `tools.rea.xrefs({address:"0x1000a2995"})` → `["0x1000cfe78"]` | Typora-arm64 | REA xrefs (session ev_…; see note in F6) | OBSERVED |
| F3 | The ripgrep task is spawned by `-[TyWindowController(Search) prepTask:]` @ vmaddr `0x10005d5b4` (category `TyWindowController(Search)`, 9 methods) | `tools.rea.analyze_function({procedure:"0x10005d5b4"})`; `otool -tvV` label | Typora-arm64 | REA `ev_d110d90055092e3f3c4b1e56952df980e21cde3caecc6d1da58e98f60d30138a` | OBSERVED |
| F4 | Exact rg argv fragments (from `__cstring` referenced by the search methods): `-m` `2`, `--max-filesize` `2M`, `.*`, `-H`, `-U`, `--json`, `--no-messages`, `-g`, `--iglob`, `*%@*`, `0K`, `--files` | `work/strrefs2.txt` lines for `0x1000a2a22`(`-m`), `0x1000a2a25`(`2`), `0x1000a2a27`(`--max-filesize`), `0x1000a2a36`(`2M`), `0x1000a2a39`(`.*`), `0x1000a2a3c`(`-H`), `0x1000a2a3f`(`-U`), `0x1000a2a42`(`--json`), `0x1000a2a49`(`--no-messages`), `0x1000a2a57`(`-g`), `0x1000a2a5a`(`--iglob`), `0x1000a2a62`(`*%@*`), `0x1000a2a67`(`0K`), `0x1000a2a6a`(`--files`) | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| F5 | Search results are pushed to JS as `globalSearch.onSearchUpdate` with payload keys `pathMatch` / `emptyFilePathMatch`, and errors as `globalSearch.onErrorMsg` (`OnError: %@`) | `tools.rea.search_strings({pattern:"globalSearch."})` → `0x1000a29c5`, `0x1000a2a0a`; `__cstring` `0x1000a29e1`(`pathMatch`), `0x1000a29eb`(`emptyFilePathMatch`) | Typora-arm64 | REA `ev_500cea734702b01c8b39d1330f65bf20c049a5ba9fbebdb7e568eb37d4ce9369` | OBSERVED |
| F6 | The **exact argv ordering** and the meaning of the `0K` literal are not fully recoverable: `preTask:` composes the argument vector programmatically (the literal `0K` is likely two adjacent literals `"0"` + `"K"` merged in `__cstring`). | `work/strrefs2.txt` (only literal fragments observed) | Typora-arm64 | — | INFERRED / UNKNOWN (exact argv) |
| F7 | Subprocess execution is done by `SpawnTask` (`init`, `launch:`, `stringFrom:`, `onData:`, `onError:`, `terminateAsync`), and `NSTask(timeout)` category adds `waitUntilExitWithTimeout:` | `otool -tvV` labels; `otool -ov` catlist | Typora-arm64 | `work/methods.json` | OBSERVED |
| F8 | Export paths: `TyWindowController(Export)` (36 methods) implements `exportHTML_:` / `exportHTML` / `exportHTMLWithoutStyles:` / `_exportPDF:` / `wkExportToPDF:` / `exportPDF:` / `printFile:` / `exportWithOption:` / `exportWithPandoc:` / `runSaveModal:withOption:withCallback:`; `TyExport` (8) holds the export-option model (`+defaultOptionFor:`, `+loadExportItems`, `+optionsForExport:`, `+updateOption:withValue:for:`, `+updateExportMenu`) | labels; `__cstring` `paper.marginTop`/`marginLeft`/`marginRight`/`marginBottom`/`margin`/`paper.custom` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| F9 | Pandoc integration is a separate `PandocBridge` (23 methods) that spawns `NSTask` (`detectPandocPath` runs `--version`, `importFile:toDocument:onComplete:` uses `--wrap=none`) | labels; `__cstring` `0x1000a269e`(`--version`), `0x1000a26ef`(`--wrap=none`) ← `-[PandocBridge …]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| F10 | Auto-save / open / save: `Document : NSDocument` implements `readFromData:ofType:error:`, `dataOfType:error:`, `readFromFileWrapper:ofType:error:`, `saveToURL:ofType:forSaveOperation:completionHandler:`, `autosavingFileType`, `convertToTextBundle:`, `convertToSingleMarkdown:`, `refreshContentFromDisk`, `syncChange:`, `syncToSelf` | labels | Typora-arm64 | `work/methods.json` | OBSERVED |
| F11 | Recent-file / folder menus are rebuilt in `DocumentController` (`menuWillOpen:`, `buildRecentFileMenuItem:withTag:`, `buildFullRecentMenuTitle:`, `clearRecentFilesMenu:`, `maximumRecentDocumentCount`) with the defaults keys `recentFolder`, `pinnedFolder`, `noRecentFiles` | labels; `__cstring` refs | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |
| F12 | `ipic://` is used to launch the **external** iPic application, not as an in-app scheme handler | `tools.rea.search_strings({pattern:"ipic://"})` → `0x1000a35d6`; xref → `0x1000d1278` ← `+[iPicUploadHelper launchiPic]` | Typora-arm64 | REA `ev_334a25e1a28c482ee24cdc1d0fa045ff69a350e8f1dc13986187069be875e98f` | OBSERVED |
| F13 | In-app pseudo-origins `http://typora-app/` and `http://typora-theme/` are registered by `-[TyApplicationDelegate setupProxy]` and served by `WebViewProxy`/`WebViewProxyURLProtocol` using predicate matchers (`scheme MATCHES[cd] %@`, `host MATCHES[cd] %@`, `host MATCHES[cd] %@ AND path MATCHES[cd] %@`) | `__cstring` `0x1000a06f8`(`typora-app`), `0x1000a072a`(`http://typora-app/`), `0x1000a073d`(`typora-theme`), `0x1000a074a`(`http://typora-theme/`) ← `-[TyApplicationDelegate setupProxy]`; `0x10009986e`,`0x100099884`,`0x100099898` ← `+[WebViewProxy …]` | Typora-arm64 | `work/strrefs2.txt` | OBSERVED |

---

## G. Residual unknowns / blockers

| item | detail | status |
|---|---|---|
| G1 | `MainMenu.nib` hierarchy (exact item order, separators, `submenu` nesting, shortcut key equivalents) | UNKNOWN — `ibtool` needs full Xcode; only the 295 `Menu.strings` titles and the action selectors are known |
| G2 | Relative method-list name/type offsets | UNRESOLVED in LLVM `otool`; method names recovered from disassembler labels instead |
| G3 | Exact ripgrep argv vector (ordering, quoting, `0K` literal) | INFERRED only |
| G4 | `Assets.car` (icons) and the CodeMirror editor internals | not analysed (not native) |
| G5 | REA session lifetime | the `rea` MCP session is retired between MCP calls; every REA query batch must re-run `open_binary` first. Also the `ghidra` provider drops the ObjC `ivars`/`superclass` typing (it names functions `DocWebViewURLHandler::webView:startURLSchemeTask:`), so class metadata was taken from `otool` | tool limitation |
| G6 | `WindowCommands`/`SettingCommands` `selectorForWebScriptName:` | the exact native-selector→JS-name mapping table was not enumerated (only `postMessage`/`callSync` for `CommandBridge` were observed) | UNKNOWN (partial) |

---

## H. Reproducing this analysis

```bash
cd /Users/longjianwei/Desktop/ai-agent/typora-analysis/work

# 1. ObjC metadata (classlist, categories, ivars)
otool -ov ../artifacts/Typora-arm64 > objc_dump.txt

# 2. Disassembly with ObjC symbol labels + selector-annotated call sites
otool -arch arm64 -tvV ../artifacts/Typora-arm64 > disasm.txt
python3 parsed.py        # -> methods.json, msgsend_calls.json
python3 strrefs2.py      # -> strrefs2.txt  (string -> referencing function)
python3 gen_classes.py   # -> ../notes/native-classes.md
python3 gen_bridge.py    # -> ../notes/native-bridge.md

# 3. REA / Ghidra (must re-open in the same MCP call batch)
#    tools.rea.open_binary({path:".../Typora-arm64", provider_id:"ghidra"})
#    tools.rea.binary_overview({})
#    tools.rea.analyze_function({procedure:"0x100056490"})
```

No part of the target was executed; the app was never launched.
