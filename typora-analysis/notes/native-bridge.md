# Typora 1.12.6 (build 7588) — Native ⇄ JavaScript Bridge Contract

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

The web layer calls into them as `window.File.<group>.<method>` — e.g.
`window.File.editor.selection.selectPhrase()`, `window.File.option.smartQuote`,
`window.File.isLocked`, `window.File.editor.library.openFileCommand(...)`
(observed as `__cstring` literals in the native binary; the bundled page itself references
`window.File.editor`, `window.File.isLocked`, `window.File.isMacOrMacNode`).


### 3.4.1 `Analytics.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `Analytics.record` | `0x1000a0d38` | -[Document saveToURL:ofType:forSaveOperation:completionHandler:] |

### 3.4.2 `File.*`  (7 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `File.generateSnapForBackup` | `0x1000a0c2e` | -[Document backupDocumentSnap:] |
| `File.getSuggestedFileName` | `0x1000a3c7b` | -[TyWindowController(Export) runSaveModal:withOption:withCallback:] |
| `File.loadFile` | `0x1000a42b3` | -[TyWindowController(Files) postSetDocument:] |
| `File.reloadContent` | `0x1000a0ce6` | -[Document revertToContentsOfURL:ofType:error:] |
| `File.setDocumentState` | `0x1000a0d22` | -[Document convertToTextBundle:] |
| `File.setFilePath` | `0x1000a0f56` | -[Document observeValueForKeyPath:ofObject:change:context:] |
| `File.syncContent` | `0x1000a0cd5` | -[Document syncToSelf] |

### 3.4.3 `abnerworks.*`  (2 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `abnerworks.Typora` | `0x1000a360a` | +[iPicUploadHelper delay:then:] |
| `abnerworks.typora` | `0x100099928` |  |

### 3.4.4 `apple.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `apple.terminal` | `0x1000a176a` | -[ContextMenuCommands(Edit) initEditContext] |

### 3.4.5 `clipboard.*`  (6 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `clipboard.postCopy` | `0x10009acfc` | -[ClipboardCommands setup] |
| `clipboard.processClipboardHTML` | `0x10009ad63` | -[ClipboardCommands postCopy] |
| `clipboard.read` | `0x10009ac69` | -[ClipboardCommands setup] |
| `clipboard.readImage` | `0x10009ac78` | -[ClipboardCommands setup] |
| `clipboard.write` | `0x10009aca6` | -[ClipboardCommands setup] |
| `clipboard.writeImage` | `0x10009acc2` | -[ClipboardCommands setup] |

### 3.4.6 `contextMenu.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `contextMenu.setItems` | `0x10009b9af` | -[ContextMenuCommands setup] |

### 3.4.7 `controller.*`  (15 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `controller.bindFolderMonitor` | `0x100099a15` | -[ControllerCommands setup] |
| `controller.calcMountFolder` | `0x1000999c6` | -[ControllerCommands setup] |
| `controller.canSwitchWithoutAsk` | `0x100099adc` | -[ControllerCommands setup] |
| `controller.openFolder` | `0x100099a4a` | -[ControllerCommands setup] |
| `controller.openInNewWindow` | `0x100099aa9` | -[ControllerCommands setup] |
| `controller.openInTypora` | `0x100099ac4` | -[ControllerCommands setup] |
| `controller.runCommand` | `0x100099b70` | -[ControllerCommands setup] |
| `controller.screenshotHTML` | `0x100099a60` | -[ControllerCommands setup] |
| `controller.selectFolder` | `0x100099a32` | -[ControllerCommands setup] |
| `controller.shouldLoadFolder` | `0x1000999e1` | -[ControllerCommands setup] |
| `controller.showErrorDialog` | `0x100099b2b` | -[ControllerCommands setup] |
| `controller.startDrag` | `0x100099afb` | -[ControllerCommands setup] |
| `controller.switchDocumentTarget` | `0x100099a89` | -[ControllerCommands setup] |
| `controller.switchFolder` | `0x1000999fd` | -[ControllerCommands setup] |
| `controller.syncFullContent` | `0x100099b10` | -[ControllerCommands setup] |

### 3.4.8 `docMenu.*`  (2 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `docMenu.getLocalRootUrl` | `0x10009b695` | -[IPicBridge toggleSetImageRootPath] |
| `docMenu.removeProperty` | `0x10009b6c7` | -[IPicBridge toggleSetImageRootPath] |

### 3.4.9 `document.*`  (15 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `document.buildDocumentSnap` | `0x1000a2dfc` | -[DocumentCommands setup] |
| `document.enterOversize` | `0x1000a2d0f` | -[DocumentCommands setup] |
| `document.getContent` | `0x1000a2d56` | -[DocumentCommands setup] |
| `document.getDataFromFile` | `0x1000a2d8a` | -[DocumentCommands setup] |
| `document.loadData` | `0x1000a2db9` | -[DocumentCommands setup] |
| `document.loadInitData` | `0x1000a2da3` | -[DocumentCommands setup] |
| `document.needsUpdateSnap` | `0x1000a2de3` | -[DocumentCommands setup] |
| `document.recordUnusedAssets` | `0x1000a2e31` | -[DocumentCommands setup] |
| `document.refreshContentFromDisk` | `0x1000a2d6a` | -[DocumentCommands setup] |
| `document.requestBuildSnap` | `0x1000a2e17` | -[DocumentCommands setup] |
| `document.setContent` | `0x1000a2d42` | -[DocumentCommands setup] |
| `document.switchDocument` | `0x1000a2dcb` | -[DocumentCommands setup] |
| `document.syncChangeIfNeeded` | `0x1000a2d26` | -[DocumentCommands setup] |
| `document.updateChangeCount` | `0x1000a2cb2` | -[DocumentCommands setup] |
| `document.updateChangeCountIfUnedited` | `0x1000a2cea` | -[DocumentCommands setup] |

### 3.4.10 `editor.*`  (7 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `editor.applyChange` | `0x1000a0df5` | -[Document syncChange:] |
| `editor.applyFullContent` | `0x1000a42c1` | -[TyWindowController(Files) doFullSyncContentFor:content:fromSourceMode:] |
| `editor.getSpeechText` | `0x10009a425` | -[TyWindowController(Edit) startWebViewSpeaking:] |
| `editor.jumpToAnchor` | `0x1000a44df` | -[DocumentController openFromPath:anchor:] |
| `editor.resetPasteboard` | `0x1000a45bb` | -[DocWebView performDragOperation:] |
| `editor.setPasteboard` | `0x1000a4614` | -[DocWebView performDragOperation:] |
| `editor.showZoomPanel` | `0x10009a854` | -[TyWindowController(ViewMode) setZoom:] |

### 3.4.11 `export.*`  (10 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `export.dataForExport` | `0x10009f50e` | -[PrintPanelAccessoryController genPrintView:withBackground:] |
| `export.exportToHTML` | `0x1000a3fc6` | -[TyWindowController(Export) exportHTML_:] |
| `export.exportToNative` | `0x1000a3d0c` | -[TyWindowController(Export) exportWithPandoc:] |
| `export.exportWithCommand` | `0x1000a3cda` | -[TyWindowController(Export) exportWithCommand:] |
| `export.general` | `0x10009f1d3` | +[TyExport optionsForExport:] |
| `export.onExportCanceled` | `0x1000a3cc2` | -[TyWindowController(Export) exportWithPandoc:] |
| `export.onExportFailed` | `0x1000a2aac` | -[TyWindowController(Export) _doPrintTo:from:withOption:] |
| `export.onExportSuccess` | `0x1000a2ac2` | -[TyWindowController(Export) _doPrintTo:from:withOption:] |
| `export.prepare` | `0x1000a41b0` | -[TyWindowController(Export) _exportWithOption:] |
| `export.recordLastExport` | `0x1000a3535` | -[WindowCommands setup] |

### 3.4.12 `exportPDF.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `exportPDF.noRewriteHttpLink` | `0x10009ef28` | -[TyPDFEngine repairURLForPage:on:withPageNo:] |

### 3.4.13 `fences.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `fences.needUpdateReplaceDict` | `0x1000a2f70` | -[WordCommands observeValueForKeyPath:ofObject:change:context:] |

### 3.4.14 `fileList.*`  (2 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `fileList.appendItem` | `0x1000a22aa` | -[LibraryCommands updateListItem:forceMark:] |
| `fileList.renderAll` | `0x1000a2194` | -[LibraryCommands endRender:oversize:error:] |

### 3.4.15 `globalSearch.*`  (2 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `globalSearch.onErrorMsg` | `0x1000a2a0a` | -[TyWindowController(Search) onError:from:] |
| `globalSearch.onSearchUpdate` | `0x1000a29c5` | -[TyWindowController(Search) onClose:from:] |

### 3.4.16 `image.*`  (2 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `image.saveSVG` | `0x1000a0922` | -[ImageCommands setup] |
| `image.saveSVGDialog` | `0x1000a090e` | -[ImageCommands setup] |

### 3.4.17 `images.*`  (23 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `images.addToBundle` | `0x1000a0844` | -[ImageCommands setup] |
| `images.allImageUploadCallback` | `0x10009b2c8` | -[IPicBridge doUploadAllImages:using:] |
| `images.copyAllImages` | `0x1000a0b99` | -[ImageCommands doCopyAllImageTo:and:] |
| `images.copyImage` | `0x1000a0813` | -[ImageCommands setup] |
| `images.doRemoveImageCopyToFolder` | `0x10009b645` | -[IPicBridge toggleCopyImageToFolder] |
| `images.doSetImageCopyToFolder` | `0x10009b627` | -[IPicBridge toggleCopyImageToFolder] |
| `images.doSetImageCopyToIPic` | `0x10009b679` | -[IPicBridge toggleCopyImageToiPic] |
| `images.doSetImageRootPath` | `0x10009b6ad` | -[IPicBridge toggleSetImageRootPath] |
| `images.fetchImageLocalStorageFolder` | `0x1000a0953` | -[ImageCommands fetchImageLocalStorageFolder:] |
| `images.getScale` | `0x1000a08d7` | -[ImageCommands setup] |
| `images.iPicValidateBeforeUpload` | `0x1000a0894` | -[ImageCommands setup] |
| `images.insertImage` | `0x1000a0acf` | -[ImageCommands insertImage:extension:] |
| `images.insertLocalImage` | `0x1000a07ec` | -[ImageCommands setup] |
| `images.prepImageMove` | `0x1000a08b4` | -[ImageCommands setup] |
| `images.prepareUploadAllImagesOnMac` | `0x10009a019` | -[TyWindowController(Edit) doUploadAllImages] |
| `images.savePNG` | `0x1000a0804` | -[ImageCommands setup] |
| `images.selectImageSavePath` | `0x1000a0860` | -[ImageCommands setup] |
| `images.startCopyAllImages` | `0x1000a0930` | -[ImageCommands setup] |
| `images.switchSyntax` | `0x10009c7d3` | -[TyWindowController(Op) opSwitchImageToHTMLSyntax:] |
| `images.tagetImageStorageFolderExcludeSetting` | `0x10009b5fa` | -[IPicBridge toggleCopyImageToFolder] |
| `images.updateLocalRootUrl` | `0x1000a0d08` | -[Document moveToURL:completionHandler:] |
| `images.upload` | `0x1000a08c9` | -[ImageCommands setup] |
| `images.zoomImage` | `0x10009c7c2` | -[TyWindowController(Op) opZoomImageTo:] |

### 3.4.18 `info.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `info.json` | `0x1000998da` | -[TextBundleDocument prepareInfoFile] |

### 3.4.19 `library.*`  (20 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `library.duplicate` | `0x1000a2052` | -[LibraryCommands setup] |
| `library.fetchAllDocs` | `0x1000a1f65` | -[LibraryCommands setup] |
| `library.getActiveTab` | `0x10009b050` | -[TitlebarRightAccessoryViewController toggleSidebarSelector:] |
| `library.getRecentFolders` | `0x1000a2064` | -[LibraryCommands setup] |
| `library.listDocsUnder` | `0x1000a1f7a` | -[LibraryCommands setup] |
| `library.moveFile` | `0x1000a202f` | -[LibraryCommands setup] |
| `library.newFile` | `0x1000a1fdd` | -[LibraryCommands setup] |
| `library.newFileUnder` | `0x1000a1fed` | -[LibraryCommands setup] |
| `library.newFolder` | `0x1000a1fcb` | -[LibraryCommands setup] |
| `library.onFileChanges` | `0x1000a22d6` | -[LibraryCommands newFileUnder:] |
| `library.onLoadFolderFailed` | `0x1000a42dc` | -[TyWindowController(Files) bindFolderMonitor] |
| `library.onRootChanged` | `0x1000a429d` | -[TyWindowController(Files) postSetDocument:] |
| `library.renameFile` | `0x1000a2002` | -[LibraryCommands setup] |
| `library.scheduleChangeHighlight` | `0x1000a447b` | -[TyWindowController(Files) highlightFile:] |
| `library.search` | `0x1000a1f56` | -[LibraryCommands setup] |
| `library.setFilesInDragging` | `0x10009a234` | -[TyWindowController(Edit) setFilesInDragging:fromTypora:] |
| `library.showProperty` | `0x1000a20db` | -[LibraryCommands setup] |
| `library.trashItem` | `0x1000a201d` | -[LibraryCommands setup] |
| `library.updateListItem` | `0x1000a1f90` | -[LibraryCommands setup] |
| `library.updateListItemIfIsOpen` | `0x1000a1fac` | -[LibraryCommands setup] |

### 3.4.20 `license.*`  (2 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `license.machineCode` | `0x1000a24f5` | -[WKWebViewWindowController userContentController:didReceiveScriptMessage:] |
| `license.show` | `0x100099b63` | -[ControllerCommands setup] |

### 3.4.21 `logger.*`  (4 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `logger.debug` | `0x1000a3492` | -[WindowCommands setup] |
| `logger.error` | `0x1000a3479` | -[WindowCommands setup] |
| `logger.info` | `0x1000a346d` | -[WindowCommands setup] |
| `logger.warn` | `0x1000a3486` | -[WindowCommands setup] |

### 3.4.22 `mac.*`  (2 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `mac.enterFullscreen` | `0x10009a9f4` | -[TyWindowController(Window) windowDidEnterFullScreen:] |
| `mac.exitFullscreen` | `0x10009aa25` | -[TyWindowController(Window) windowDidExitFullScreen:] |

### 3.4.23 `menu.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `menu.updateMenu` | `0x1000a2963` | -[MenuCommands setup] |

### 3.4.24 `paper.*`  (6 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `paper.custom` | `0x1000a3ffe` | -[TyWindowController(Export) printSetting:] |
| `paper.margin` | `0x10009f243` | +[TyExport marginFor:in:] |
| `paper.marginBottom` | `0x10009efdf` | -[TyPDFEngine redrawPDFContent:withOption:] |
| `paper.marginLeft` | `0x10009efb2` | +[TyExport marginFor:in:] |
| `paper.marginRight` | `0x10009efc3` | +[TyExport marginFor:in:] |
| `paper.marginTop` | `0x10009efa2` | -[TyPDFEngine redrawPDFContent:withOption:] |

### 3.4.25 `path.*`  (15 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `path.copyFile` | `0x1000a3018` | -[PathCommands setup] |
| `path.createFileAndOpen` | `0x1000a306a` | -[PathCommands setup] |
| `path.createFolderAndOpen` | `0x1000a3081` | -[PathCommands setup] |
| `path.delete` | `0x1000a302b` | -[PathCommands setup] |
| `path.home` | `0x1000a2fb7` | -[PathCommands setup] |
| `path.isDirectory` | `0x1000a30c5` | -[PathCommands setup] |
| `path.moveFile` | `0x1000a30a6` | -[PathCommands setup] |
| `path.moveTo` | `0x1000a309a` | -[PathCommands setup] |
| `path.openFile` | `0x1000a2fe7` | -[PathCommands setup] |
| `path.openFolderInFinder` | `0x1000a2f8d` | -[PathCommands setup] |
| `path.openURL` | `0x1000a2fc1` | -[PathCommands setup] |
| `path.removeFiles` | `0x1000a30b4` | -[PathCommands setup] |
| `path.selectFolderOrFile` | `0x1000a30d6` | -[PathCommands setup] |
| `path.showInFinder` | `0x1000a2fa5` | -[PathCommands setup] |
| `path.showSaveDialog` | `0x1000a30ee` | -[PathCommands setup] |

### 3.4.26 `pdf.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `pdf.getFixData` | `0x10009f028` | -[TyPDFEngine repairPDFWith:orFile:to:withOption:callback:] |

### 3.4.27 `public.*`  (7 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `public.data` | `0x1000a0f7c` |  |
| `public.folder` | `0x1000a0dcb` | -[Document fileNameExtensionForType:saveOperation:] |
| `public.html` | `0x10009ad0f` | -[ClipboardCommands copy:forType:] |
| `public.image` | `0x1000a097e` | -[ImageCommands insertLocalImage:] |
| `public.jpeg` | `0x1000a4641` | -[DocWebView performDragOperation:] |
| `public.text` | `0x1000a0f88` |  |
| `public.url` | `0x1000a4636` | -[DocWebView performDragOperation:] |

### 3.4.28 `quickOpen.*`  (11 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `quickOpen.cacheRecentFiles` | `0x100099144` | -[QuickOpenCommands setup] |
| `quickOpen.initFileCache` | `0x10009943a` | -[QuickOpenCommands gatheredInitFiles:] |
| `quickOpen.query` | `0x100099172` | -[QuickOpenCommands setup] |
| `quickOpen.reindexFolderIfNeeded` | `0x100099182` | -[QuickOpenCommands setup] |
| `quickOpen.setRecentFiles` | `0x100099477` | -[QuickOpenCommands cacheRecentFiles] |
| `quickOpen.setRecentFolders` | `0x1000994aa` | -[QuickOpenCommands cacheRecentFiles] |
| `quickOpen.setSearchState` | `0x1000991cd` | -[QuickOpenCommands finishQueryResult:] |
| `quickOpen.stopQuery` | `0x1000991a2` | -[QuickOpenCommands setup] |
| `quickOpen.updateCache` | `0x100099502` | -[QuickOpenCommands onUpdateByRemove:add:for:] |
| `quickOpen.updateCacheByRename` | `0x1000994db` | -[QuickOpenCommands onRename:to:] |
| `quickOpen.updateResult` | `0x1000991b6` | -[QuickOpenCommands appendQueryResult:] |

### 3.4.29 `setting.*`  (6 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `setting.askForClearRecentDocuments` | `0x1000a2098` | -[LibraryCommands setup] |
| `setting.fetchAnalytics` | `0x10009d130` | -[SettingCommands setup] |
| `setting.put` | `0x10009d0ed` | -[SettingCommands setup] |
| `setting.removeRecentFolder` | `0x1000a207d` | -[LibraryCommands setup] |
| `setting.showAndHighlight` | `0x10009d103` | -[SettingCommands setup] |
| `setting.updateRecentFile` | `0x1000a20bb` | -[LibraryCommands setup] |

### 3.4.30 `shell.*`  (5 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `shell.isFolder` | `0x1000a3047` | -[PathCommands setup] |
| `shell.removeIfEmpty` | `0x1000a3056` | -[PathCommands setup] |
| `shell.showDownload` | `0x1000a08e7` | -[ImageCommands setup] |
| `shell.showSaveImage` | `0x1000a08fa` | -[ImageCommands setup] |
| `shell.trashItem` | `0x1000a3037` | -[PathCommands setup] |

### 3.4.31 `sidebar.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `sidebar.left` | `0x1000a175d` | -[ContextMenuCommands(Edit) initEditContext] |

### 3.4.32 `text.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `text.md` | `0x1000998d2` | -[Document documentState] |

### 3.4.33 `touchBar.*`  (9 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `touchBar.setBlockStyle` | `0x100099c66` | -[TouchbarCommands setup] |
| `touchBar.setFencesOnSetLang` | `0x100099cb0` | -[TouchbarCommands setup] |
| `touchBar.setInlineEnabled` | `0x100099c96` | -[TouchbarCommands setup] |
| `touchBar.setInlineStates` | `0x100099c7d` | -[TouchbarCommands setup] |
| `touchBar.showDialogTouchBar` | `0x100099d6c` | -[TouchbarCommands setup] |
| `touchBar.showFindReplaceTouchBar` | `0x100099d07` | -[TouchbarCommands setup] |
| `touchBar.showInsertTableTouchBar` | `0x100099d4b` | -[TouchbarCommands setup] |
| `touchBar.updateFindReplaceMode` | `0x100099ccc` | -[TouchbarCommands setup] |
| `touchBar.updateInsertTableTouchBar` | `0x100099d28` | -[TouchbarCommands setup] |

### 3.4.34 `typora.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `typora.url` | `0x10009aab2` | -[DocWebView performDragOperation:] |

### 3.4.35 `untitled.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `untitled.md` | `0x10009ad99` | -[ClipboardCommands convertHtmlToWebArchieve:] |

### 3.4.36 `window.*`  (20 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `window.execForAll` | `0x1000a3504` | -[WindowCommands setup] |
| `window.focus` | `0x1000a33b6` | -[WindowCommands setup] |
| `window.loadFinished` | `0x1000a349f` | -[WindowCommands setup] |
| `window.onBecomeActive` | `0x1000a0bef` | -[Document requestSetActiveWindow:fromSwitch:withCallback:] |
| `window.open` | `0x1000a33c3` | -[WindowCommands setup] |
| `window.pasteAsPlainText` | `0x1000a33e2` | -[WindowCommands setup] |
| `window.previewFile` | `0x1000a33cf` | -[WindowCommands setup] |
| `window.refreshFullContentState` | `0x1000a3516` | -[WindowCommands setup] |
| `window.resetZoom` | `0x1000a34d0` | -[WindowCommands setup] |
| `window.selectNextTab` | `0x1000a33fa` | -[WindowCommands setup] |
| `window.selectPreviousTab` | `0x1000a340f` | -[WindowCommands setup] |
| `window.setBackground` | `0x1000a3354` | -[WindowCommands setup] |
| `window.setIsSchemeAwareness` | `0x1000a3369` | -[WindowCommands setup] |
| `window.setTitlebarTextMarginLeft` | `0x1000a3395` | -[WindowCommands setup] |
| `window.showDialog` | `0x1000a34e1` | -[WindowCommands setup] |
| `window.showNotificationWithTitle` | `0x1000a43dc` | -[TyWindowController(Files) showError:detail:] |
| `window.updateMenuForIsAlwaysOnTop` | `0x1000a344b` | -[WindowCommands setup] |
| `window.updateUIAfterExitSourceMode` | `0x1000a3428` | -[WindowCommands setup] |
| `window.zoomIn` | `0x1000a34b3` | -[WindowCommands setup] |
| `window.zoomOut` | `0x1000a34c1` | -[WindowCommands setup] |

### 3.4.37 `word.*`  (3 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `word.getSpellSuggestionInContext` | `0x1000a2ebc` | -[WordCommands setup] |
| `word.getTextReplacement` | `0x1000a2ef2` | -[WordCommands setup] |
| `word.updateWordCount` | `0x1000a2e9f` | -[WordCommands setup] |

### 3.4.38 `wordCount.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `wordCount.getLabelsToShowOnMac` | `0x10009b0a0` | -[TitlebarRightAccessoryViewController toggleWordCountPopover:] |

### 3.4.39 `x.*`  (1 names)

| API name | `__cstring` vmaddr | registered by |
|---|---|---|
| `x.squareroot` | `0x1000a1786` | -[ContextMenuCommands(Edit) initEditContext] |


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
