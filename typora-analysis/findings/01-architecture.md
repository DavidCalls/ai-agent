# Typora 1.12.6 — REA Analysis Findings

Target: `/Applications/Typora.app` (macOS, universal Mach-O x86_64 + arm64)
Binary SHA-256: `9036ab600ae363feef7e9b6489c40ccbaee5e8a5806f75d97324b05c41324158`
Bundle ID: `abnerworks.Typora` · Version 1.12.6 (build 7588)

## 1. Architecture (observed)

Typora is **NOT Electron**. It is a native Cocoa app that embeds WebKit (`WKWebView`).

```
Typora.app/
├── Contents/
│   ├── MacOS/Typora              3.1 MB universal Mach-O (arm64 slice = 1.9 MB)
│   │                             Cocoa + WebKit + Sparkle (auto-update)
│   │                             189 Objective-C classes, 6411 procedures (NOT stripped)
│   ├── Info.plist
│   ├── Frameworks/Sparkle.framework
│   └── Resources/
│       ├── AppIcon.icns, Assets.car        (native assets)
│       ├── Base.lproj/                     MainMenu.nib, Document.nib, Front.strings,
│       │                                   Menu.strings, Panel.strings, Welcome.strings,
│       │                                   Preferences.nib, iPicUpload.nib
│       ├── en.lproj / zh-Hans.lproj / zh-Hant.lproj
│       └── TypeMark/                       ← the WebKit renderer layer (plain files)
│           ├── index.html                 (78 KB) renderer shell + JS bridge bootstrap
│           ├── html/content.html          MathJax config + option parsing
│           ├── appsrc/main.js             1.64 MB  ← webpack/rollup bundle: renderer
│           ├── appsrc/finder-worker.js    9.5 KB  ripgrep-backed file finder
│           ├── appsrc/editor/EmojiSearchMap.js
│           ├── style/                      base.css, mac.css, codemirror.css,
│           │                               themes/ (github, night, newsprint, gothic, pixyll, whitey)
│           ├── lib/                        MathJax3, mermaid, codemirror, aws-sdk, bootstrap
│           ├── page-dist/                  React/Preact "license", "welcome", "settings" panels
│           ├── Docs/                       20 help markdown docs
│           └── locales/                    40 locale bundles
```

**Native ⇄ WebKit bridge**: `WebViewJavascriptBridge` / `WKWebViewJavascriptBridge`
with handler names like `addLicense`, `removeLicense`, `license.machineCode`,
`license.show`, `invokeWithCallback`.

## 2. Objective-C class inventory (189, from `__objc_classname`)

Grouped by role (names preserved verbatim):

- **App / lifecycle**: `TyApplication`, `TyApplicationDelegate`, `TyWindowController`,
  `Document`, `DocumentController`, `DocumentSnap`, `DocumentPath`, `DocumentCommands`
- **License**: `LicenseManager`, `LicenseWindowController`, `WelcomeWindowController`
- **WebView**: `DocWebView`, `DocWebViewURLHandler`, `WKWebViewWindow`,
  `WKWebViewWindowController`, `WKCommonWebView`, `WebViewProxy`,
  `WebViewProxyURLProtocol`, `WebPolicyDelegate`, `WebViewDelegate`, `WebUIDelegate`
- **Menus / commands**: `CommandsBase`, `ControllerCommands`, `MenuCommands`,
  `ContextMenuCommands`, `ClipboardCommands`, `Edit`, `ImageCommands`,
  `LibraryCommands`, `PathCommands`, `QuickOpenCommands`, `Search`,
  `SettingCommands`, `TouchbarCommands`, `WordCommands`, `WindowCommands`,
  `DocumentCommands`, `CommandBridge`
- **Support**: `Setting`, `Utils`, `StringUtils`, `I18nUtils`, `AGi18n`, `Crypto`,
  `Notifier`, `EnvUtils`, `TyporaUtils`, `Files`, `TyFilesOp`, `FileChanges`,
  `FileCloseQueue`, `SharedProcessPool`, `SpawnTask`, `MainThreadRunner`, `Timeout`
- **Export / print**: `TyExport`, `ImageExport`, `TyPDFEngine`, `PrintPanelAccessoryController`
- **Value types**: `YPString`, `YPDictionary`, `YPNumber`, `YPBool`, `YPArray`,
  `YPObject`, `YPObjectReference`, `YPObjectStream`, `YPAttribute`, `YPXref`, `YPName`
- **Misc**: `PandocBridge`, `IPicBridge`, `iPicUploader`, `iPicUploadHelper`, `iPicPasteboardHelper`,
  `IPicUploadWindowController`, `JSEventHelper`, `Op`, `YPPages`, `NonNil`,
  `TTWindow`, `TTColorView`, `MockTitlebarAccessoryViewController`, `MockNSTouchBar`,
  `TitlebarLeftAccessoryViewController`, `TitlebarRightAccessoryViewController`,
  `WordCountButton`, `WordCountButtonDelegate`, `WordCountPopover`,
  `ImportPanelAccessoryView`, `FileTypeSelectorAccessoryView`, `HoldableButton`,
  `IconButton`, `TyHorizontalLineButton`, `BlockMenuItem`, `TyButtonTextTopCell`,
  `TyMoveToLibraryFileManagerDelegate`, `TyTouchBar`, `Touchbar`, `TextBundleDocument`,
  `PrivateSwizzleCategory`, `RequestCandidatesSwizzling`, `Updater`, `SUUpdaterDelegate`

## 3. License / activation model (observed pseudocode)

### 3.1 State

`LicenseManager` ivars (offsets from decompiler):
- `+0x08` `_licenseDict` — NSDictionary of persisted license info
- `+0x10` `_installDate` — NSDate
- `+0x18` `_hasLicense` — NSNumber (boxed bool)
- `+0x28` `_lastOpened` — NSDate
- `+0x30` `_appStarted` — BOOL flag
- `+0x38` `_fingerPrint` — NSString device fingerprint

Persisted keys observed: `email`, `license`, `type`, `installDate`, `lastTry`, `deviceId`, `lastOpen`, `m`.

### 3.2 Core predicates

```objc
- (BOOL)hasLicense {
    if (_hasLicense == nil) return YES;       // nil ⇒ licensed
    return _hasLicense.boolValue;
}

- (BOOL)cannotContonueUse:(BOOL)param {
    if ((!_appStarted && !param) || self.hasLicense) return NO;
    return self.dayRemainsFrom:20 < 1;        // 20-day trial
}

- (BOOL)shouldPreventLicensePanelShow {
    for (w in NSApp.windows)
        if (w.windowController isKindOfClass:[WelcomeWindowController class]) return YES;
    if (_lastOpened == nil || self.dayRemains < 1) return NO;
    return ([NSDate timeIntervalSinceNow:_lastOpened] > -7200);   // 2h suppression
}

- (void)showLicenseIfNeeded {
    if (!self.hasLicense && !self.shouldPreventLicensePanelShow)
        [self showLicense:NO];
}
```

`dayRemains` = `dayRemainsFrom:15`; `dayRemainsFrom:n` =
`max(0, n - daysFrom:installDate to now)`, and rewrites `installDate` when exhausted.

### 3.3 License code validation (local, no server needed)

```objc
- (BOOL)quickValidateLicense:(NSString *)code {
    if (![self testRegexpFor:code with:<pattern>]) { log "invalid license pattern char"; return NO; }
    code = [code stringByReplacingOccurrencesOfString:@"-" withString:@""];
    if ([[code componentsSeparatedByCharactersInSet:"23456789ABCDEFGHJKMNPQRSTUVWXYZ"]
            componentsJoinedByString:@""] isEqualToString:@""]) { log "contains illegal char"; return NO; }
    if (code.length < 0x18) return NO;                       // ≥ 24 chars
    NSString *tail = [code substringFromIndex:0x16];          // last 4 chars
    return [tail isEqualToString:[self genCheckSum:code]];    // checksum over full code
}
```

Allowed alphabet excludes `0,1,I,L,O` (ambiguity-free base32). The last 4 chars
are a checksum of the whole code — i.e. **a license code is locally verifiable**.

### 3.4 Activation / deactivation flow

- `activate:with:force:callback:` → POST to `https://typora.io/...` with
  `v`(version), `license`, `l`(deviceId), `u`(userId), `type`, `off` (offline flag).
- `deactivate:` → POST to deactivate endpoint.
- `offlineActivationMachineCode` / `offlineActivation:callback:` — offline path.
- `renew` — if licensed, POSTs a renewal/check request at most once per day
  (guarded by `lastTry` key + hour-of-day window 1..11).

### 3.5 Where the license gates behaviour (all observed callers)

| Caller | Gate |
|---|---|
| `Document::makeWindowControllers` | `showLicenseIfNeeded`; if `cannotContonueUse:` and doc empty & only 1 doc open → **close doc + show license panel** |
| `TyWindowController::newTab:` | `cannotContonueUse:NO` → **no new tab** |
| `ControllerCommands setup` block #3 | `cannotContonueUse:YES` → **`switchDocumentTarget` blocked**, calls `showLicense:` |
| `TyWindowController::windowDidLoad` | if `!hasLicense` → inject `jsWhenUnfillLicense` script into webview |
| `SettingCommands::_preSetupScript` | builds the `window._options` JSON handed to the renderer |

### 3.6 JS-side consumption

`TypeMark/appsrc/main.js` reads `File.option.hasLicense` for telemetry only:
```
i.hasLicense = File.option.hasLicense ? "YES" : "NO";
i.trail     = File.option.hasLicense ? "ACTIVATED" : "TRAIL";
i.upgradePolicy = File.option.hasLicense ? (enableAutoUpdate ? ... : "off") : "none";
```
So **the renderer has no functional license gate** — it is purely a telemetry flag
plus the license *panel UI* in `page-dist/` (React bundle `LicenseIndex.*.js`).

`LicenseIndex` JS drives the panel:
- `window.Setting.activate(email, license)` → `addLicense` native handler
- `window.Setting.invokeWithCallback("removeLicense")` → deactivate
- `window.Setting.invokeWithCallback("license.machineCode")` → machine code display
- Offline activation → `jumpToOfflinePage`

## 4. Native → renderer option injection

`SettingCommands::_preSetupScript` builds a JSON blob passed to the renderer as
`window._options`, e.g. `{"appPath":"…","userDataPath":"…","instance":…,"uuid":…,
"appVersion":"…","locale":"…","noAutoLink":…,"enableInlineMath":…,"noLegacyMath":…,
"gitlabMath":…,"enableHighlight":…,"enableSuperscript":…,"enableSubscript":…,
"enableDiagram":…,"enableAlert":…,"copyMarkdownByDefault":…, "lineWiseCopyCut":…,
"showLineNumbersForFence":…}`.

`html/content.html` parses `--tyopt=<json>` from `process.argv` when running
under Node (Electron-less CLI mode) and assigns `window._options`.

## 5. Key findings for the replica

1. **The licence check lives entirely in one place**: `LicenseManager` (native) +
   the `LicenseWindowController` panel (native NIB + `page-dist/license.html`).
   Removing it = deleting/neutralising `LicenseManager` behaviour, not rewriting the app.
2. `hasLicense` returns `YES` when `_hasLicense == nil` → the "unlicensed" state is
   an explicit `NSNumber(NO)`. A replica can simply always report licensed.
3. The renderer (`TypeMark/`) is **plain, unminified-source-friendly, self-contained
   web assets** — reusable verbatim. It is the bulk of the "assets" requirement.
4. The native side is a real Objective-C/Cocoa+WebKit app. A faithful 1:1 rebuild
   means re-implementing 189 classes — but only ~40 of them carry real behaviour.
5. `Sparkle.framework` is the auto-updater; `Updater`/`SUUpdaterDelegate` wrap it.
   A replica should drop it (no update server).

## 6. Open items / unknowns

- Full per-class method inventory not yet extracted (6411 procedures enumerated
  but not dumped to a file).
- `Document` class methods (markdown → HTML conversion path) not yet mapped.
- `PandocBridge` export path not yet mapped.
- `Crypto` class purpose (license signature verification? `verifySig:`) not yet
  confirmed.
- `style/base.css` is referenced by `index.html` but the file listing showed
  `base-control.css`; `base.css` is likely generated at runtime or is in `style/`.
