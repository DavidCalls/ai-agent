#!/usr/bin/env python3
"""Generate native-classes.md from the parsed ObjC metadata."""
import json, collections

methods = json.load(open('methods.json'))
iv = json.load(open('ivars.json'))['ivars']
supers = json.load(open('ivars.json'))['supers']

GROUPS = [
    ("Window / document shell", ["TyWindowController", "TyWindowController(Op)", "TyWindowController(Edit)",
        "TyWindowController(Files)", "TyWindowController(Export)", "TyWindowController(ImageExport)",
        "TyWindowController(ViewMode)", "TyWindowController(Window)", "TyWindowController(Search)",
        "TTWindow", "TitlebarLeftAccessoryViewController", "TitlebarRightAccessoryViewController",
        "TouchbarCommands", "MockNSTouchBar", "MockTitlebarAccessoryViewController",
        "WelcomeWindowController", "LicenseWindowController", "IPicUploadWindowController"]),
    ("WebView / editor pane", ["DocWebView", "DocWebView(WK)", "DocWebView(Touchbar)", "DocWebViewURLHandler",
        "WKWebViewWindowController", "WKWebViewWindow", "WKCommonWebView", "WebViewDelegate",
        "WebViewProxy", "WebViewProxyURLProtocol", "WVPRequestMatcher", "WVPResponse",
        "JSEventHelper", "MainThreadRunner"]),
    ("JavaScript bridge", ["CommandBridge", "CommandsBase", "WKWebViewJavascriptBridge",
        "WebViewJavascriptBridge", "WebViewJavascriptBridgeBase"]),
    ("Preferences / settings", ["Setting", "SettingCommands", "WKPreferenceController", "I18nUtils"]),
    ("Menu / commands", ["MenuCommands", "ContextMenuCommands", "ContextMenuCommands(Edit)",
        "ContextMenuCommands(Files)", "DocumentCommands", "WindowCommands", "ControllerCommands",
        "PathCommands", "ImageCommands", "LibraryCommands", "QuickOpenCommands", "ClipboardCommands",
        "WordCommands", "BlockMenuItem"]),
    ("File IO / export / search", ["Document", "DocumentController", "DocumentSnap", "DocumentPath",
        "TextBundleDocument", "TyExport", "TyFilesOp", "TyPDFEngine", "PandocBridge", "SpawnTask",
        "FileChanges", "FileCloseQueue", "FileTypeSelectorAccessoryView", "ImportPanelAccessoryView",
        "PrintPanelAccessoryController", "YPObject", "YPDocument", "YPDictionary", "YPNumber",
        "YPBool", "YPAttribute", "YPObjectReference", "YPObjectStream", "YPPages", "YPXref"]),
    ("Application / lifecycle / misc", ["TyApplication", "TyApplicationDelegate", "Updater",
        "LicenseManager", "Crypto", "Notifier", "EnvUtils", "Utils", "StringUtils", "TyporaUtils",
        "TyAssertFailureHandler", "IPicBridge", "iPicImage", "iPicUploader", "iPicUploadHelper",
        "iPicUploadResult", "iPicUploadError", "iPicPasteboardHelper", "HoldableButton", "IconButton",
        "TTColorView", "TyButtonTextTopCell", "TyHorizontalLineButton", "TyMoveToLibraryFileManagerDelegate",
        "WordCountButton", "WordCountPopover", "TyTouchBar"]),
    ("ObjC category swizzles (system classes)", ["NSObject(AGi18n)", "NSMenu(AGi18n)", "NSMenuItem(AGi18n)",
        "NSWindow(AGi18n)", "NSTextField(AGi18n)", "NSButton(AGi18n)", "NSSegmentedControl(AGi18n)",
        "NSString(NonNil)", "NSObject(PrivateSwizzleCategory)", "NSSavePanel(Catalina)",
        "NSTask(timeout)", "NSOperationQueue(Timeout)", "NSSpellChecker(RequestCandidatesSwizzling)",
        "WKProcessPool(SharedProcessPool)"]),
]

KEY = {}   # class -> list of "interesting" methods to always show
for c in methods:
    KEY.setdefault(c, [])

def md_escape(s):
    return s.replace('|', '\\|')

out = []
w = out.append
w("# Typora 1.12.6 (build 7588) — Native Class Inventory (arm64 shell)\n")
w("Target: `/Users/longjianwei/Desktop/ai-agent/typora-analysis/artifacts/Typora-arm64`  ")
w("Bundle id: `abnerworks.Typora`  ·  App bundle: `/Applications/Typora.app`  ")
w("Mach-O `arm64` thin slice of `Contents/MacOS/Typora` (sha256 `43a16419160fe380f639f3b40f19523c9648b271bcadcb148c5c9e9287481279`)\n")
w("Scope: the native AppKit/WebKit shell only. The editor itself is CodeMirror running inside the "
  "WKWebView (`TypeMark/index.html`); the native side is a *command bus + window/document manager*.\n")
w("## How this was extracted\n")
w("* ObjC class list / superclass / ivars: `otool -ov` (`__DATA_CONST,__objc_classlist`, "
  "`__OBJC_$_INSTANCE_VARIABLES_*`) — see `native-evidence.md`.\n"
  "* Method inventory (121 classes / 2055 selectors): `otool -arch arm64 -tvV` symbol labels "
  "`-[Class method]:` / `+[Class method]:`. Method *names* could not be recovered from the relative "
  "method lists directly (LLVM `otool` mis-resolves `entsize 12 (relative)` name/type offsets for this "
  "image; the `imp` offsets do resolve), so the disassembler labels were used instead.\n"
  "* Category methods appear with the otool label `-[Class(Category) method]`.\n")
w("---\n")

assigned = set()
for gname, cls in GROUPS:
    present = [c for c in cls if c in methods or c in supers]
    if not present:
        continue
    w(f"## {gname}\n")
    for c in present:
        assigned.add(c)
        s = supers.get(c, "(n/a)")
        ivs = iv.get(c, [])
        w(f"### `{c}`  \u2014 superclass `{s}`")
        w("")
        if ivs:
            w("**ivars:** " + ", ".join(f"`{n}`" + (f" @{o}" if o else "") for n, o in ivs))
            w("")
        ms = methods.get(c)
        if ms:
            w(f"**methods ({len(ms)}):**")
            w("")
            w("| selector | addr |")
            w("|---|---|")
            for n, a in ms:
                w(f"| `{md_escape(n)}` | `{a}` |")
            w("")
        else:
            w("*(no methods recovered — class present in metadata only)*")
            w("")
    w("")

rest = sorted(set(methods) - assigned)
if rest:
    w("## Other classes present in the binary\n")
    w("| class | superclass | #methods |")
    w("|---|---|---|")
    for c in rest:
        w(f"| `{c}` | `{supers.get(c,'')}` | {len(methods.get(c,[]))} |")
    w("")

open('../notes/native-classes.md', 'w').write("\n".join(out))
print("wrote native-classes.md", len(out), "lines; classes covered:", len(assigned), "+", len(rest))
