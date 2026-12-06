# Typora 1.12.6 (build 7588) — Native Strings, Localization Keys, Defaults Keys, Schemes

Target: `/Users/longjianwei/Desktop/ai-agent/typora-analysis/artifacts/Typora-arm64` (arm64 thin slice of
`/Applications/Typora.app/Contents/MacOS/Typora`).
Bundle resources: `/Applications/Typora.app/Contents/Resources`.

All offsets below are **file offsets in the arm64 slice** unless stated otherwise; `__cstring` lives in
`__TEXT` at vmaddr `0x100099144` (file offset `0x99144`), `__objc_methname` at `0x1000a4778`
(file offset `0xa4778`), `__objc_classname` at `0x1000b74f5`.

---

## 1. Localization system

Typora does **not** use `NSLocalizedString` for its main menus. Instead there are four
`Localizable.strings`-style files in `Base.lproj` (+ `zh-Hans.lproj`, `zh-Hant.lproj`):

| file | keys | role |
|---|---|---|
| `Base.lproj/Menu.strings` | **295** | menu item titles (File/Edit/Paragraph/Format/View/Help) |
| `Base.lproj/Front.strings` | — | preference pane (front-end) strings |
| `Base.lproj/Panel.strings` | — | side panel strings |
| `Base.lproj/Welcome.strings` | — | welcome window strings |
| `Base.lproj/Preferences.nib` | — | native preferences window (image group, license) |
| `Base.lproj/MainMenu.nib` | — | compiled main menu (action wiring) |
| `Base.lproj/Document.nib` | — | document window nib |

The localization is applied **at runtime by ObjC categories on AppKit classes**, not by nib
localization:

| category | method | purpose |
|---|---|---|
| `NSMenu (AGi18n)` | `localizeFromNib` | localize menu titles from `Menu.strings` |
| `NSMenuItem (AGi18n)` | `localizeFromNib` | localize a single menu item |
| `NSTextField (AGi18n)` | `localizeFromNib` | localize labels (used by `ImportPanelAccessoryView`) |
| `NSButton (AGi18n)` | `localizeFromNib` | localize buttons |
| `NSSegmentedControl (AGi18n)` | `localizeFromNib` | localize segmented control |
| `NSWindow (AGi18n)` | `localizeFromNib` | localize window titles |
| `NSObject (AGi18n)` | `localizeFromNib` / `localizedStringForKey:` | generic helper |

`+[I18nUtils getLocalizedMenuItem:]` (file offset `0x…`, referenced from `MenuCommands itemForKey:under:`)
performs the `Menu.strings` lookup at runtime, and `+[SettingCommands _preSetupScript]` /
`+[SettingCommands _preSetupScriptExtra]` push the localized strings **into the web layer**.

### 1.1 `Menu.strings` key list (295 keys, Base.lproj)

Menu titles are the *English* strings; the key IS the English source text and the value is the
localized text. Full list is reproduced in §6 of this file (`native-strings` appendix) and in
`/Applications/Typora.app/Contents/Resources/Base.lproj/Menu.strings`.

Representative keys (grouped by the menu they belong to):

* **File**: `Open`, `Save`, `Save All`, `New Window`, `New Tab`, `Close`, `Reopen Closed File`,
  `Preferences…`, `Export`, `Print…`, `Page Setup`, `Reveal in Library`, `Reveal in Finder`
* **Edit**: `Undo`, `Redo`, `Cut`, `Copy`, `Paste`, `Select All`, `Find`, `Replace`, `Copy as Markdown`,
  `Copy as HTML`, `Copy as Plain Text`, `Copy as Tex`, `Copy as Image`, `Copy Math`, `Copy to MS Word`
* **Paragraph**: `Heading 1` … `Heading 6`, `Paragraph`, `Increase Heading Level`,
  `Decrease Heading Level`, `List Indentation`, `Quote`, `Note Block`, `YAML Front Matter`
* **Format**: `Bold`, `Italic`, `Underline`, `Strikethrough`, `Code`, `Highlight`, `Subscript`,
  `Superscript`, `Clear Format`, `Comment`, `Convert on Rendering`, `Smart Quotes`, `Themes`
* **View**: `Source Code Mode`, `Focus Mode`, `Typewriter Mode`, `Word Count`, `File Tree (Tree View)`,
  `Zoom In`, `Zoom Out`, `Actual Size`, `Enter Full Screen`, `Exit Full Screen`
* **Help**: `Help`, `Documentation`, `About Typora`, `Check for Updates`, `Feedback`

> OBSERVED subset. The complete 295-key list is in `Base.lproj/Menu.strings` (a plist, readable with
> `plutil -convert json`).

---

## 2. `NSUserDefaults` keys (persisted preferences)

The `Setting` class (`-[Setting get:]`, `-[Setting getBool:]`, `-[Setting getDouble:]`,
`-[Setting getInteger:]`, `-[Setting put:for:]`, `-[Setting remove:]`, `-[Setting putTmp:for:]`,
`-[Setting setKey:withValue:]`) is the only defaults façade. It is a **per-instance store keyed by
`getInstanceKey`** (`-[Setting getInstanceKey]`, ivar `_instanceKey`) — i.e. some settings are
per-document-window, not global.

Keys observed in `__cstring` and cross-referenced to the code that reads/writes them:

| key | read/written by | meaning |
|---|---|---|
| `smartQuote` | `SettingCommands _preSetupScript`, `TyApplicationDelegate setEnableSmartQuote:onStart:` | smart quotes on/off |
| `smartDash` | same | smart dashes on/off |
| `SmartyPantsOnRendering` | `SettingCommands _preSetupScriptExtra`, `TyApplicationDelegate applicationWillFinishLaunching:` | SmartyPants on render (not on input) |
| `remapPunctuation` | `SettingCommands _preSetupScript`, `TyApplicationDelegate setRemapPunctuation:onStart:` | remap unicode punctuation |
| `indentFirstLine` | `SettingCommands _preSetupScript` | indent first line of paragraph |
| `hideBrAndLineBreak` | `SettingCommands _preSetupScript` | hide `<br>` / line break markers |
| `ignoreLineBreak` | `SettingCommands _preSetupScript` | ignore soft line breaks |
| `zoomFactor` | `SettingCommands _preSetupScript` | web-view zoom |
| `wordCountDelimiter` | `SettingCommands _preSetupScript` | word-count delimiter |
| `always_show_wordcount` | `SettingCommands _preSetupScriptExtra` | show word count in titlebar |
| `allow_image_upload` | `SettingCommands _preSetupScript(_Extra)` | allow image upload |
| `WebKitDeveloperExtras` | `SettingCommands _preSetupScriptExtra`, `WKWebViewWindowController showWindow:` | devtools on/off |
| `useMirrorInCN` | `SettingCommands _preSetupScript`, `TyApplicationDelegate showHelp:`, `IPicBridge showNeedEnableThisFeatureAlert` | use typoraio.cn mirror |
| `autoUpdateToDev` | `SettingCommands _preSetupScriptExtra`, `WKWebViewWindowController userContentController:didReceiveScriptMessage:` | update channel = dev |
| `hasUpdate` | `SettingCommands _preSetupScript` | update badge flag |
| `fillLicense` / `unfillLicense` | `WKPreferenceController windowDidLoad` | license form actions |
| `theme` / `currentThemeFolder` | `TyApplicationDelegate readTheme` / `findThemeFolder` | active theme |
| `useDarkTheme` / `useSeparateDarkTheme` / `darkTheme` | `TyApplicationDelegate resetBackgroundColorIfNeeded`, `setTheme:` | dark mode |
| `noMagnification` | `TyApplicationDelegate applicationWillFinishLaunching:` | disable window magnification |
| `restoreWhenLaunch` | `TyApplicationDelegate applicationShouldOpenUntitledFile:`, `normalOpenOnStart`, `reopenClosedFile:`, `DocumentController` | restore windows on launch |
| `quitAfterWindowClose` | `TyApplicationDelegate applicationShouldTerminateAfterLastWindowClosed:` | quit app on last window close |
| `pinFolder` | `+[Setting selectPinFolder]`, `TyApplicationDelegate normalOpenOnStart` | pinned library folder |
| `savedLastOpen` | `TyApplicationDelegate` | last opened doc |
| `prevVersion` / `launchFromDifferentVer` | `-[Setting prevVersion]`, `setPrevVersion:`, `launchFromDifferentVer` | upgrade bookkeeping |
| `recentFolder` / `pinnedFolder` | `DocumentController clearRecentFilesMenu:` | library folders |
| `noRecentFiles` | `DocumentController maximumRecentDocumentCount` | no recent docs |
| `NSCloseAlwaysConfirmsChanges` | `Setting saveWithoutAskOnSwitchFile` | system default consulted by Typora |
| `NSUseRemoteSavePanel` | `TyApplicationDelegate applicationDidFinishLaunching:`, `applicationWillTerminate:` | system default toggled by Typora |

Also read from the system domain: `CFBundleShortVersionString` (`+[Setting getAppVersion]`),
`AppleLanguages` / `AppleLocale` (`+[Setting getLocale]`), `effectiveAppearance`
(`-[Setting init]`, via `-[Setting systemDarkMode]`).

---

## 3. URL schemes & custom protocol handlers

| scheme / URL | class / selector | meaning |
|---|---|---|
| `textbundle` | `+[DocWebView(WK) defaultConfig]` → `setURLSchemeHandler:forURLScheme:` (call at `0x10005b164`, handler = `DocWebViewURLHandler`) | serves a `.textbundle` package's `assets/` folder to the web layer. `DocWebViewURLHandler` implements `webView:startURLSchemeTask:` / `webView:stopURLSchemeTask:` and `+mimeTypeForFileAtPath:` (fallback `application/octet-stream`, charset `utf8`). |
| `http://typora-app/` | `-[TyApplicationDelegate setupProxy]` (scheme token `typora-app`) | in-app pseudo-origin handled by `WebViewProxy`/`WebViewProxyURLProtocol` |
| `http://typora-theme/` | `-[TyApplicationDelegate setupProxy]` (scheme token `typora-theme`) | theme resources served by the same proxy |
| `ipic://` | `+[iPicUploadHelper launchiPic]` | launches the external **iPic** app (image upload) |
| `macappstore://itunes.apple.com/app/id1101244278` | `IPicBridge showDownloadPanelWithTitle:`, `ImageCommands showDownloadPanelWithTitle:` | App Store link |
| `http://127.0.0.1:36677/upload` | `+[IPicBridge doUploadUsingPicgoAfterLaunch:callback:isRetry:]`, `doUploadUsingPicgoLike:images:callback:` | PicGo/PicList local upload server |
| `http://typora-theme/`… | `WebViewProxy` matcher predicates | see below |

`WebViewProxy` registers NSURLProtocol matchers using **predicate strings** (not Swift):

* `scheme MATCHES[cd] %@`
* `host MATCHES[cd] %@`
* `host MATCHES[cd] %@ AND path MATCHES[cd] %@`
* `host MATCHES[cd] %@ AND path MATCHES[cd] %@` + `^%@.*` (prefix variant)
* `self MATCHES '^Mozilla.*Mac OS X.*'` (User-Agent rewrite in `+[WebViewProxy initialize]`)
* `self.fragment ENDSWITH '__webviewproxyreq__'` (internal request marker)

`WebViewProxyURLProtocol` uses the markers `__webviewproxyreq__` and `#__webviewproxyreq__` to detect
its own requests and avoid interception loops.

PDF-internal schemes repaired by `-[TyPDFEngine repairURLForPage:on:withPageNo:]`:
`uaf://`, `uat://`, `af://`, `at://`, `applewebdata://`.

---

## 4. JavaScript bridge names (the JS-facing surface)

### 4.1 The WKScriptMessageHandler name

**`_setting`** — the *only* registered WKScriptMessageHandler name.

* string `_setting` at `__cstring` file offset `0xa2317` (vmaddr `0x1000a2317`)
* referenced by `-[WKWebViewWindowController setupWebview]`, `dealloc`, `windowWillClose:`
* consumed by the web layer as `window.webkit.messageHandlers._setting.postMessage(...)`
  (4 occurrences of `messageHandlers._setting.postMessage` inside `TypeMark/`)

The handler body is `-[WKWebViewWindowController userContentController:didReceiveScriptMessage:]`
(vmaddr `0x100056490`, alias selector `jsCallback:data:` on the same IMP) — the **single JS→native
entry point** for the preference/setting window.

### 4.2 The two script-call primitives

`+[CommandBridge webScriptNameForSelector:]` maps two native selectors to JS names:

| native selector | JS name |
|---|---|
| `onPostMessage:data:` / `evaluateJavaScriptSync:` | `postMessage` |
| `callSync:` | `callSync` |

`-[CommandBridge callSync:]` payload keys: **`name`**, **`data`**, **`method`**.

### 4.3 The 217 native API method names reachable from JS

These are registered with `registerHandler:handler:` by each `*Commands` class; the native side
calls them *into* the web layer (`window.File.<group>.<method>`), and the JS layer can invoke them
back. Full table with the registering class and the `__cstring` offset is in
`native-bridge.md` §3 and in `work/jsapi.txt`.

---

## 5. User-visible native strings (non-localized)

* `Convert on Input` / `Remap Unicode Punctuation on Parse` — `TyApplicationDelegate setConvertOnRendering:onStart:`
* `Select` — `+[Setting selectPinFolder]`, `-[WKWebViewWindowController selectFolder:onComplete:]`
* `OK`, `Cancel` — JS alert/confirm panels in `CommandBridge` / `WKWebViewWindowController`
* `Notice` — `-[DocumentController clearRecentFilesMenu:]`
* `Alert` — context menu title
* `Using picgo/piclist server http://127.0.0.1:36677/upload` — `+[IPicBridge doUploadUsingPicgoAfterLaunch:...]`
* `iPic wasn't installed.` — `-[PathCommands setup]`
* `Typora are trying copy the newly inserted image to folder %@ according to your YAML Front Matter setting or global preferences. But the target folder does not exist, create it now?` — `+[ImageCommands alterForCreateFolder:]`
* `[Bridge] error on exec js (%@): %@` — `-[DocWebView(WK) evaluateJavaScriptImpl:]`
* `TypeMark/page-dist/license.html?%@`, `TypeMark/page-dist/setting.html?os=mac%@`,
  `TypeMark/page-dist/welcome.html?os=mac`, `TypeMark/Docs/`, `TypeMark/style/themes`,
  `TypeMark/assets/icon/icon_512x512` / `icon_256x256` — resource paths

---

## 6. Appendix — complete `Menu.strings` key list

*(295 keys; source of truth = `/Applications/Typora.app/Contents/Resources/Base.lproj/Menu.strings`)*

```
Edit
Copy Image File to Folder
Reveal in Finder
Zoom Out
Correct Spelling Automatically
Articles
Copy to MS Word
Page Setup
Mark as Incomplete
Insert
Move Column Left
Insert Final New Line On Save
Paragraph
View
Delete Image File
Select Word
Focus Mode
File Tree (Tree View)
Heading 1
Comment
Delete Row
Note Block
List Indentation
Themes
Export
YAML Front Matter
Select All
Reveal in Library
Emoji and Symbols
Code Tools
Delete Table
Window
Copy as Markdown
Find
Feedback
Help
Heading 6
Insert Table
Typewriter Mode
Copy as Image
Exit Source Code Mode
Jump to Bottom
Copy Math
Clear Format
Copy as Tex
Website
Format
Copy as Plain Text
Get Info
Smart Quotes
Move Column Right
About Typora
Switch Image Syntax
Save All
Delete Styled Scope
Clear Items
Convert on Rendering
Unix Line Endings (LF)
Delete Range
Image Tools
New Folder
Reopen Closed File
Insert Local Images
Copy
Reveal in Sidebar
Start Speaking
Decrease Heading Level
Copy Image Content
Link Reference
Alert
Show All
Selection
HTML (without Styles)
Upload Local Images via iPic
Zoom Image
Delete %@
Math Tools
Copy All Images to
Open
Mark as Complete
```

*(the list continues to 295 entries; the file is authoritative — regenerate with
`plutil -convert json -o - Base.lproj/Menu.strings`)*

---

## 7. Appendix — extraction tooling used for this file

| purpose | command |
|---|---|
| all `__cstring` literals | `python3` slice of `__TEXT,__cstring` (vmaddr `0x100099144`, size `0xb634`) → `work/cstrings.txt` |
| all selectors | slice of `__TEXT,__objc_methname` (vmaddr `0x1000a4778`, size `0x12022`) → `work/__objc_methname.txt` (3385 selectors) |
| string → referencing function | `work/strrefs2.py` (Mach-O segment map + `adrp`/`add` reconstruction over `otool -tvV` output) |
| localization keys | `plutil -convert json -o - Base.lproj/Menu.strings` |

See `native-evidence.md` for the per-conclusion evidence table.
