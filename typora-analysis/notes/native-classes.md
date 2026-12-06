# Typora 1.12.6 (build 7588) — Native Class Inventory (arm64 shell)

Target: `/Users/longjianwei/Desktop/ai-agent/typora-analysis/artifacts/Typora-arm64`  
Bundle id: `abnerworks.Typora`  ·  App bundle: `/Applications/Typora.app`  
Mach-O `arm64` thin slice of `Contents/MacOS/Typora` (sha256 `43a16419160fe380f639f3b40f19523c9648b271bcadcb148c5c9e9287481279`)

Scope: the native AppKit/WebKit shell only. The editor itself is CodeMirror running inside the WKWebView (`TypeMark/index.html`); the native side is a *command bus + window/document manager*.

## How this was extracted

* ObjC class list / superclass / ivars: `otool -ov` (`__DATA_CONST,__objc_classlist`, `__OBJC_$_INSTANCE_VARIABLES_*`) — see `native-evidence.md`.
* Method inventory (121 classes / 2055 selectors): `otool -arch arm64 -tvV` symbol labels `-[Class method]:` / `+[Class method]:`. Method *names* could not be recovered from the relative method lists directly (LLVM `otool` mis-resolves `entsize 12 (relative)` name/type offsets for this image; the `imp` offsets do resolve), so the disassembler labels were used instead.
* Category methods appear with the otool label `-[Class(Category) method]`.

---

## Window / document shell

### `TyWindowController`  — superclass `NSWindowController`

**ivars:** `_pdfHelper` @8, `_accessoryController` @16, `_savePanel` @24, `_exportTask` @32, `_exportAlert` @40, `_autoPairRegExp` @48, `_pauseWindowEvent` @56, `_lastCursorStore` @64, `_switchFileCallback` @72, `_wordCountConstrainsInFullscreen` @80, `_trialButtonClassName` @88, `sourceMode` @96, `wordCountOnContentView` @97, `_lastExportNoOverwrite` @98, `_loadFolder` @99, `folderChangeNotifier` @104, `monitorInfo` @112, `filesViewMode` @120, `lastExport` @128, `lastSearchKey` @136, `pathTask` @144, `contentTask` @152, `emptyPathTask` @160, `_fileURL` @168, `__zoomFactor` @176, `_wordCountPopover` @184, `_iPicBridge` @192

**methods (46):**

| selector | addr |
|---|---|
| `initWithWindowNibName:` | `0x100003f90` |
| `windowWillLoad` | `0x100003f90` |
| `windowDidLoad` | `0x100003f90` |
| `webView` | `0x1000045f0` |
| `quickOpen` | `0x100004638` |
| `evaluateWebScript:` | `0x100004698` |
| `mountFolder` | `0x1000046ec` |
| `cachedMountFolder` | `0x100004798` |
| `setMountFolder:` | `0x1000047e4` |
| `showErrorDialog:` | `0x100004904` |
| `onFillLicense` | `0x100004904` |
| `jsWhenUnfillLicense` | `0x100004904` |
| `onUnfillLicense` | `0x100004c5c` |
| `dealloc` | `0x100004dbc` |
| `sourceMode` | `0x100004dbc` |
| `setSourceMode:` | `0x100004dbc` |
| `folderChangeNotifier` | `0x100004e48` |
| `setFolderChangeNotifier:` | `0x100004e54` |
| `monitorInfo` | `0x100004e64` |
| `setMonitorInfo:` | `0x100004e70` |
| `filesViewMode` | `0x100004e70` |
| `setFilesViewMode:` | `0x100004e70` |
| `wordCountOnContentView` | `0x100004e70` |
| `setWordCountOnContentView:` | `0x100004e70` |
| `lastExport` | `0x100004ec4` |
| `setLastExport:` | `0x100004ed0` |
| `lastSearchKey` | `0x100004ee0` |
| `setLastSearchKey:` | `0x100004eec` |
| `pathTask` | `0x100004efc` |
| `setPathTask:` | `0x100004f08` |
| `contentTask` | `0x100004f18` |
| `setContentTask:` | `0x100004f24` |
| `emptyPathTask` | `0x100004f34` |
| `setEmptyPathTask:` | `0x100004f40` |
| `fileURL` | `0x100004f50` |
| `lastExportNoOverwrite` | `0x100004f50` |
| `setLastExportNoOverwrite:` | `0x100004f50` |
| `_zoomFactor` | `0x100004f50` |
| `set_zoomFactor:` | `0x100004f50` |
| `isLoadFolder` | `0x100004f50` |
| `setLoadFolder:` | `0x100004f50` |
| `wordCountPopover` | `0x100004f50` |
| `setWordCountPopover:` | `0x100004f50` |
| `iPicBridge` | `0x100004fe4` |
| `setIPicBridge:` | `0x100004ff0` |
| `.cxx_destruct` | `0x100004ffc` |

### `TyWindowController(Op)`  — superclass `(n/a)`

**methods (78):**

| selector | addr |
|---|---|
| `opUndo:` | `0x10001d6b0` |
| `opRedo:` | `0x10001d744` |
| `opSelectAll:` | `0x10001d7d8` |
| `opSelectLine:` | `0x10001d864` |
| `opSelectBlock:` | `0x10001d870` |
| `opSelectScope:` | `0x10001d87c` |
| `opSelectWord:` | `0x10001d888` |
| `opDeleteBlock:` | `0x10001d894` |
| `opDeleteLine:` | `0x10001d8a0` |
| `opDeleteScope:` | `0x10001d8ac` |
| `opDeleteWord:` | `0x10001d8b8` |
| `opHeader1:` | `0x10001d8c4` |
| `opHeader2:` | `0x10001d8d0` |
| `opHeader3:` | `0x10001d8dc` |
| `opHeader4:` | `0x10001d8e8` |
| `opHeader5:` | `0x10001d8f4` |
| `opHeader6:` | `0x10001d900` |
| `opParagraph:` | `0x10001d90c` |
| `opParagraphBefore:` | `0x10001d918` |
| `opParagraphAfter:` | `0x10001d924` |
| `opIncreaseHeader:` | `0x10001d930` |
| `opDecreaseHeader:` | `0x10001d93c` |
| `opFootnote:` | `0x10001d948` |
| `opLinkDef:` | `0x10001d954` |
| `opYAML:` | `0x10001d960` |
| `opHr:` | `0x10001d96c` |
| `opTable:` | `0x10001d978` |
| `opAddRowBefore:` | `0x10001d984` |
| `opAddRowAfter:` | `0x10001d990` |
| `opDeleteRow:` | `0x10001d99c` |
| `opAddColBefore:` | `0x10001d9a8` |
| `opAddColAfter:` | `0x10001d9b4` |
| `opDeleteCol:` | `0x10001d9c0` |
| `opDeleteTable:` | `0x10001d9cc` |
| `opCopyTable:` | `0x10001d9d8` |
| `opReformatTable:` | `0x10001d9e4` |
| `opMoveRowUp:` | `0x10001d9f0` |
| `opMoveRowDown:` | `0x10001d9fc` |
| `opMoveColLeft:` | `0x10001da08` |
| `opMoveColRight:` | `0x10001da14` |
| `opCopyCode:` | `0x10001da20` |
| `opIndentAllCode:` | `0x10001da2c` |
| `opIndentSelectedCode:` | `0x10001da38` |
| `opZoomImageTo:` | `0x10001da4c` |
| `opSwitchImageToMarkdownSyntax:` | `0x10001dafc` |
| `opSwitchImageToHTMLSyntax:` | `0x10001db80` |
| `opFences:` | `0x10001dbfc` |
| `opQuote:` | `0x10001dc08` |
| `opAlertTip:` | `0x10001dc1c` |
| `opAlertNote:` | `0x10001dc7c` |
| `opAlertImportant:` | `0x10001dcdc` |
| `opAlertWarning:` | `0x10001dd3c` |
| `opAlertCaution:` | `0x10001dd9c` |
| `opOrderedList:` | `0x10001ddf4` |
| `opUnorderedList:` | `0x10001de00` |
| `opTaskList:` | `0x10001de0c` |
| `opToggleTaskStatus:` | `0x10001de18` |
| `opCheckTask:` | `0x10001de24` |
| `opUncheckTask:` | `0x10001de30` |
| `opMathBlock:` | `0x10001de3c` |
| `opToc:` | `0x10001de48` |
| `opIndent:` | `0x10001de54` |
| `opOutdent:` | `0x10001de60` |
| `opStrong:` | `0x10001de6c` |
| `opEmphasis:` | `0x10001de78` |
| `opUnderline:` | `0x10001de84` |
| `opCode:` | `0x10001de90` |
| `opStrike:` | `0x10001de9c` |
| `opInlineMath:` | `0x10001dea8` |
| `opHighlight:` | `0x10001deb4` |
| `opSubscript:` | `0x10001dec0` |
| `opSuperscript:` | `0x10001decc` |
| `opComment:` | `0x10001ded8` |
| `opHyperlink:` | `0x10001dee4` |
| `opOpenLink:` | `0x10001def0` |
| `opCopyLink:` | `0x10001defc` |
| `opImage:` | `0x10001df08` |
| `opClearFormat:` | `0x10001df14` |

### `TyWindowController(Edit)`  — superclass `(n/a)`

**methods (42):**

| selector | addr |
|---|---|
| `copyImage:` | `0x10000b81c` |
| `copyAsMarkdown:` | `0x10000b828` |
| `copyAsSemanticHTML:` | `0x10000b834` |
| `copyAsHTMLSource:` | `0x10000b840` |
| `copyAsPlainText:` | `0x10000b84c` |
| `pastePlainText:` | `0x10000b860` |
| `jumpSelection:` | `0x10000b8c4` |
| `jumpTop:` | `0x10000b8d0` |
| `jumpBottom:` | `0x10000b8dc` |
| `jumpLineStart:` | `0x10000b8e8` |
| `jumpLineEnd:` | `0x10000b8f4` |
| `moveRowUp:` | `0x10000b900` |
| `moveRowDown:` | `0x10000b90c` |
| `refreshAllMath:` | `0x10000b91c` |
| `insertLocalImage:` | `0x10000b96c` |
| `doUploadAllImages` | `0x10000b9f4` |
| `uploadAllImage:` | `0x10000bb5c` |
| `copyAllImage:` | `0x10000bd2c` |
| `moveAllImage:` | `0x10000bd64` |
| `toggleCopyImageToFolder:` | `0x10000bd9c` |
| `toggleCopyImageToiPic:` | `0x10000bdcc` |
| `toggleSetImageRootPath:` | `0x10000bdfc` |
| `setWindowsLineEnding:` | `0x10000be30` |
| `setUnixLineEnding:` | `0x10000be9c` |
| `setInsertFinalNewLine:` | `0x10000be9c` |
| `setIndentFirstLine:` | `0x10000c014` |
| `setHideBrAndLineBreak:` | `0x10000c130` |
| `setIgnoreLineBreak:` | `0x10000c24c` |
| `setFilesInDragging:fromTypora:` | `0x10000c24c` |
| `openImageLocation:` | `0x10000c474` |
| `moveImageToSelect:` | `0x10000c4ac` |
| `copyImageToSelect:` | `0x10000c4e4` |
| `deleteImage:` | `0x10000c51c` |
| `uploadImage:` | `0x10000c554` |
| `reloadImages:` | `0x10000c554` |
| `toggleSmartQuote:` | `0x10000c744` |
| `toggleSmartDash:` | `0x10000c814` |
| `toggleAutoTextReplacement:` | `0x10000c8e8` |
| `toggleConvertTiming:` | `0x10000ca24` |
| `toggleRemapPunctuation:` | `0x10000cb4c` |
| `startWebViewSpeaking:` | `0x10000cc18` |
| `stopWebViewSpeaking:` | `0x10000ccf0` |

### `TyWindowController(Files)`  — superclass `(n/a)`

**methods (29):**

| selector | addr |
|---|---|
| `fileURL` | `0x1000753e4` |
| `onSwitchCallback:` | `0x100075428` |
| `openInCurrentTyporaWindow:completionHandler:` | `0x100075494` |
| `openInTypora:forceInNewWindow:` | `0x100075494` |
| `switchDocumentTarget:withCallback:` | `0x100075494` |
| `switchDocumentTarget:` | `0x100076118` |
| `postSetDocument:` | `0x100076118` |
| `afterSwitchDocument:documentWasAlreadyOpen:error:` | `0x100076600` |
| `doSwitchDocumentTarget:shouldClose:contextInfo:` | `0x100076600` |
| `isActiveWindow` | `0x100076a60` |
| `shouldTriggerSyncChange` | `0x100076ad4` |
| `doFullSyncContentFor:content:fromSourceMode:` | `0x100076ad4` |
| `syncFullContent:content:` | `0x100076ad4` |
| `_doCalcMountFolder:` | `0x100076ad4` |
| `bindFolderMonitor` | `0x100077004` |
| `selectFolder:` | `0x100077520` |
| `onNewPath:` | `0x100077520` |
| `switchFolder:` | `0x1000779cc` |
| `openFolder:` | `0x100077bd4` |
| `addRecentFolder:` | `0x100077bd4` |
| `setLastCursor:andScrollOffset:` | `0x100077bd4` |
| `copy:to:append:onComplete:` | `0x100077bd4` |
| `showError:detail:` | `0x100077bd4` |
| `doMove:to:onComplete:` | `0x100077bd4` |
| `move:to:onComplete:` | `0x100077bd4` |
| `duplicate:to:with:under:` | `0x100077bd4` |
| `duplicate:` | `0x1000792dc` |
| `highlightFile:` | `0x1000793dc` |
| `startDrag:` | `0x1000793dc` |

### `TyWindowController(Export)`  — superclass `(n/a)`

**methods (36):**

| selector | addr |
|---|---|
| `printOperationWithSettings:error:` | `0x10006e150` |
| `savePanel` | `0x10006e5c4` |
| `tryGetSavePanel` | `0x10006e618` |
| `runSaveModal:withOption:withCallback:` | `0x10006e618` |
| `runSaveModal:withOption:allow:withCallback:` | `0x10006e618` |
| `exportWithCommand:` | `0x10006e618` |
| `exportWithPandoc:` | `0x10006e618` |
| `extensionsFor:` | `0x10006e618` |
| `pandocArgsFor:` | `0x10006e618` |
| `showExportAlert` | `0x10006e618` |
| `exportWithPandocFinishCallback:output:error:withOption:withArgs:` | `0x10006e618` |
| `exportWithPandocCallback:withOption:` | `0x10006e618` |
| `exportWithNativeCallback:withOption:` | `0x10006e618` |
| `stopExport` | `0x100071a98` |
| `makeExportViewWithHTML:width:` | `0x100071a98` |
| `exportHTML_:` | `0x100071dbc` |
| `exportHTML:` | `0x100072170` |
| `exportHTMLWithoutStyles:` | `0x1000721d8` |
| `printOperationDidRun:success:contextInfo:` | `0x1000721d8` |
| `accessoryController` | `0x100072600` |
| `printSetting:` | `0x10007267c` |
| `setLastExport:to:` | `0x100072900` |
| `_exportPDF:` | `0x100072900` |
| `wkExportToPDF:` | `0x100072900` |
| `exportPDF:` | `0x100073990` |
| `preserveWebview:` | `0x1000739f4` |
| `_doPrintTo:from:withOption:` | `0x1000739f4` |
| `doPrintTo:from:withOption:` | `0x1000739f4` |
| `replacingString:withPattern:withTemplate:error:` | `0x1000741f0` |
| `updateColorStrFor:with:` | `0x1000742b0` |
| `doPrintTo:forOp:withOption:` | `0x1000742b0` |
| `printFile:` | `0x1000742b0` |
| `exportWithOption:` | `0x100074b14` |
| `_exportWithOption:` | `0x100074b14` |
| `exportWithPrevious:` | `0x100074dbc` |
| `exportAndOverwriteWithPrevious:` | `0x100074dbc` |

### `TyWindowController(ImageExport)`  — superclass `(n/a)`

**methods (7):**

| selector | addr |
|---|---|
| `preserveWebview:` | `0x10005e610` |
| `qualityOfData:for:` | `0x10005e630` |
| `repFrom:width:height:quanlity:` | `0x10005e630` |
| `exportImageFrom:withOption:width:` | `0x10005e8a8` |
| `exportImageFromContent:withOption:` | `0x10005e8a8` |
| `exportImage:` | `0x10005f1f8` |
| `screenshotHTML:in:toType:callback:` | `0x10005f1f8` |

### `TyWindowController(ViewMode)`  — superclass `(n/a)`

**methods (24):**

| selector | addr |
|---|---|
| `toggleSourceMode:` | `0x10000d0b0` |
| `toggleFocusMode:` | `0x10000d1a0` |
| `toggleTypeWriterMode:` | `0x10000d1d8` |
| `toggleOutlinePopover:` | `0x10000d210` |
| `toggleWordCountPopover:` | `0x10000d258` |
| `togglePinOnTop:` | `0x10000d2a4` |
| `showSearchPanel:` | `0x10000d330` |
| `showReplacePanel:` | `0x10000d33c` |
| `showSearchPanelPrev:` | `0x10000d348` |
| `showSearchPanelNext:` | `0x10000d354` |
| `showReplacePanelNext:` | `0x10000d360` |
| `toggleOutlinePanel:` | `0x10000d36c` |
| `toggleSidebar:` | `0x10000d378` |
| `toggleFileList:` | `0x10000d384` |
| `toggleFileTree:` | `0x10000d390` |
| `toggleGlobalSearch:` | `0x10000d39c` |
| `zoomIn:` | `0x10000d3ac` |
| `zoomOut:` | `0x10000d3e8` |
| `resetZoom:` | `0x10000d424` |
| `setZoom:` | `0x10000d424` |
| `zoomArray` | `0x10000d64c` |
| `factorAfterZoomIn:` | `0x10000d664` |
| `factorAfterZoomOut:` | `0x10000d730` |
| `isLocked` | `0x10000d800` |

### `TyWindowController(Window)`  — superclass `(n/a)`

**methods (18):**

| selector | addr |
|---|---|
| `windowDidBecomeMain:` | `0x10000d930` |
| `windowDidResignMain:` | `0x10000de28` |
| `windowDidEndLiveResize:` | `0x10000debc` |
| `renderWordcountOffTitlebar` | `0x10000debc` |
| `renderWordcountOnTitlebar` | `0x10000e1fc` |
| `windowDidEnterFullScreen:` | `0x10000e278` |
| `windowWillExitFullScreen:` | `0x10000e328` |
| `windowDidExitFullScreen:` | `0x10000e380` |
| `windowDidDeminiaturize:` | `0x10000e460` |
| `windowWillClose:` | `0x10000e474` |
| `windowShouldClose:` | `0x10000e5d4` |
| `windowWillEnterVersionBrowser:` | `0x10000e5d4` |
| `windowDidExitVersionBrowser:` | `0x10000e5e0` |
| `refreshFrameToPreventFrozen` | `0x10000e5e0` |
| `newTab:` | `0x10000e5f8` |
| `recoverWindowFrame` | `0x10000e7a4` |
| `setPauseWindowEvent:` | `0x10000e818` |
| `window:shouldDragDocumentWithEvent:from:withPasteboard:` | `0x10000e838` |

### `TyWindowController(Search)`  — superclass `(n/a)`

**methods (9):**

| selector | addr |
|---|---|
| `prepTask:` | `0x10005d5b4` |
| `onData:from:` | `0x10005d870` |
| `onError:from:` | `0x10005db4c` |
| `onClose:from:` | `0x10005dc58` |
| `runContentSearch:` | `0x10005dfd4` |
| `runPathSearch:caseSensitive:` | `0x10005dfd4` |
| `runEmptyFilePathSearch:caseSensitive:` | `0x10005dfd4` |
| `lastSearchKey:caseSensitive:wholeWord:useRegexp:` | `0x10005e368` |
| `search:args:caseSensitive:wholeWord:useRegexp:` | `0x10005e368` |

### `TTWindow`  — superclass `NSWindow`

**ivars:** `_titleBarContainerView` @8, `_titleBarView` @16, `_isDark` @24, `_hasMouseMovedEvent` @25, `_titlebarRightController` @32, `_titlebarLeftController` @40, `oldWindowRect` @48, `_renderedAsFullContent` @80, `_loadFinished` @81, `mountFolder` @88, `windowId` @96, `_webView` @104, `_titlebarTintColor` @112, `_tintView` @120, `_wordCountPopover` @128, `_titlebarTextMarginLeft` @136, `_titleTextField` @144

**methods (64):**

| selector | addr |
|---|---|
| `document` | `0x10002b3f4` |
| `+restorableStateKeyPaths` | `0x10002b43c` |
| `restoreStateWithCoder:` | `0x10002b4a8` |
| `showsAutosaveButton` | `0x10002b4a8` |
| `titlebarRightController` | `0x10002b52c` |
| `evaluateWebScript:` | `0x10002b538` |
| `initWithContentRect:styleMask:backing:defer:` | `0x10002b590` |
| `onWindowResize` | `0x10002b748` |
| `dealloc` | `0x10002b848` |
| `addTitlebarAccessoryViewController:` | `0x10002b8ac` |
| `updateWordCount:all:` | `0x10002b8e4` |
| `toggleShowOutline` | `0x10002b964` |
| `toggleSidebar:` | `0x10002b99c` |
| `isFullScreen` | `0x10002b99c` |
| `updateTitleBarButtonVisibility` | `0x10002ba0c` |
| `isOnTitlebar:` | `0x10002ba0c` |
| `isOnTitlebarForDrag:` | `0x10002ba0c` |
| `sendEvent:` | `0x10002bd4c` |
| `shouldFixFullHeightTab` | `0x10002bd4c` |
| `refreshShouldRenderAsFullContent:force:` | `0x10002bd4c` |
| `refreshShouldRenderAsFullContent:` | `0x10002c278` |
| `setTitleBarButtonVisibility:` | `0x10002c288` |
| `applyWindowStyle` | `0x10002c29c` |
| `addTabbedWindow:ordered:` | `0x10002c460` |
| `observeValueForKeyPath:ofObject:change:context:` | `0x10002c460` |
| `searchViews` | `0x10002c460` |
| `setupTitlebarTint` | `0x10002ca58` |
| `doApplyTitleTintColor` | `0x10002cb9c` |
| `setTitlebarTintColor:` | `0x10002cb9c` |
| `isSeamLessWindow` | `0x10002cd04` |
| `shouldUseFullContent` | `0x10002cd74` |
| `darkModeChanged` | `0x10002cd74` |
| `isDarkSeamLessWindow` | `0x10002cd74` |
| `useDarkMode` | `0x10002cd74` |
| `useDarkTitlebar` | `0x10002d07c` |
| `isDark` | `0x10002d07c` |
| `updateWordCountVisiblity` | `0x10002d0f8` |
| `applySystemScheme` | `0x10002d108` |
| `updateTitleView` | `0x10002d1d8` |
| `updateTitleTextMargin` | `0x10002d1d8` |
| `setFrame:display:` | `0x10002d420` |
| `setFrame:display:animate:` | `0x10002d454` |
| `toggleTabBar:` | `0x10002d454` |
| `close` | `0x10002d5f8` |
| `mountFolder` | `0x10002d698` |
| `setMountFolder:` | `0x10002d6a4` |
| `windowId` | `0x10002d6b4` |
| `setWindowId:` | `0x10002d6c0` |
| `webView` | `0x10002d6d4` |
| `setWebView:` | `0x10002d6f0` |
| `titlebarTintColor` | `0x10002d6f0` |
| `tintView` | `0x10002d6f0` |
| `setTintView:` | `0x10002d724` |
| `wordCountPopover` | `0x10002d738` |
| `setWordCountPopover:` | `0x10002d744` |
| `renderedAsFullContent` | `0x10002d744` |
| `setRenderedAsFullContent:` | `0x10002d744` |
| `loadFinished` | `0x10002d744` |
| `setLoadFinished:` | `0x10002d744` |
| `titlebarTextMarginLeft` | `0x10002d79c` |
| `setTitlebarTextMarginLeft:` | `0x10002d7a8` |
| `titleTextField` | `0x10002d7a8` |
| `setTitleTextField:` | `0x10002d7c8` |
| `.cxx_destruct` | `0x10002d7d8` |

### `TitlebarLeftAccessoryViewController`  — superclass `NSTitlebarAccessoryViewController`

**methods (4):**

| selector | addr |
|---|---|
| `initWithWidth:` | `0x10001054c` |
| `layoutAttribute` | `0x10001054c` |
| `loadView` | `0x1000105f0` |
| `isViewLoaded` | `0x1000105f0` |

### `TitlebarRightAccessoryViewController`  — superclass `NSTitlebarAccessoryViewController`

**ivars:** `_tocButton` @8, `_sideButton` @16, `_wordCountButton` @24, `_sourceModeButton` @32, `_window` @40, `_sidebarSelectorMenu` @48, `_constainsWithWordcount` @56, `_constainsWithoutWordcount` @64, `_trialButtonRemoved` @72, `delimiter` @80

**methods (33):**

| selector | addr |
|---|---|
| `initWithWindow:` | `0x100012b10` |
| `layoutAttribute` | `0x100012b10` |
| `viewDidLayout` | `0x100012b10` |
| `renderWordbuttonOnTitlebar` | `0x100012b10` |
| `renderWordbuttonOffTitlebar` | `0x100012b10` |
| `loadView` | `0x100013450` |
| `createButtonWithIcon:` | `0x100013578` |
| `prepTocButton` | `0x100013644` |
| `prepSideButton` | `0x1000136c8` |
| `prepWordCountButton` | `0x10001376c` |
| `toggleWordCount` | `0x100013804` |
| `toggleOutline` | `0x100013818` |
| `initSidebarSelectorMenu` | `0x100013828` |
| `switchSidePanel:` | `0x100013908` |
| `toggleSidebarSelector:` | `0x100013908` |
| `refreshWordCount` | `0x100013e1c` |
| `setTextOnWordCount:` | `0x100013e1c` |
| `onDelimiterSelected:` | `0x100013e1c` |
| `menuDidClose:` | `0x100013e1c` |
| `string:withWidth:` | `0x100014414` |
| `buildWordCountMenuItem:width:unit:useView:` | `0x100014414` |
| `menuWillOpen:` | `0x1000148b0` |
| `toggleWordCountPopover:` | `0x1000148b0` |
| `stringForDelimiter:pural:` | `0x100015130` |
| `updateWordCount:all:delimiter:` | `0x100015130` |
| `updateSourceModeButtonStyle:` | `0x1000152b4` |
| `prepTextButtonStyle:` | `0x1000153b4` |
| `prepSourceModeButton` | `0x100015430` |
| `setTitleBarButtonVisibility:` | `0x100015430` |
| `updateWordCountVisiblity` | `0x100015804` |
| `delimiter` | `0x1000158f0` |
| `setDelimiter:` | `0x1000158fc` |
| `.cxx_destruct` | `0x100015908` |

### `TouchbarCommands`  — superclass `CommandsBase`

**methods (3):**

| selector | addr |
|---|---|
| `supportsTouchBar` | `0x10000abb8` |
| `touchBar` | `0x10000abd8` |
| `setup` | `0x10000abd8` |

### `MockNSTouchBar`  — superclass `NSObject`

**methods (2):**

| selector | addr |
|---|---|
| `initWithCoder:` | `0x100053e2c` |
| `encodeWithCoder:` | `0x100053e2c` |

### `MockTitlebarAccessoryViewController`  — superclass `NSViewController`

**methods (1):**

| selector | addr |
|---|---|
| `viewDidLoad` | `0x10000ff8c` |

### `WelcomeWindowController`  — superclass `WKWebViewWindowController`

**methods (3):**

| selector | addr |
|---|---|
| `windowDidLoad` | `0x10003556c` |
| `pageURL` | `0x1000355a4` |
| `showWindow:` | `0x1000355a4` |

### `LicenseWindowController`  — superclass `WKWebViewWindowController`

**ivars:** `showDetail` @8

**methods (4):**

| selector | addr |
|---|---|
| `windowDidLoad` | `0x10000d930` |
| `pageURL` | `0x10000d930` |
| `showWindow:` | `0x10000d930` |
| `setShowDetail:` | `0x10000d930` |

### `IPicUploadWindowController`  — superclass `NSWindowController`

**ivars:** `_abortButton` @8, `_progressBar` @16

**methods (6):**

| selector | addr |
|---|---|
| `windowDidLoad` | `0x10004a654` |
| `abortButton` | `0x10004a690` |
| `setAbortButton:` | `0x10004a6ac` |
| `progressBar` | `0x10004a6c4` |
| `setProgressBar:` | `0x10004a6e0` |
| `.cxx_destruct` | `0x10004a6f0` |


## WebView / editor pane

### `DocWebView`  — superclass `WKWebView`

**ivars:** `_candidateList` @8, `onDropping` @16, `_pageHasLoaded` @17, `parentWindow` @24, `bridge` @32, `contextState` @40, `_touchBarDelegate` @48

**methods (49):**

| selector | addr |
|---|---|
| `awakeFromNib` | `0x10007cf70` |
| `window` | `0x10007d188` |
| `document` | `0x10007d210` |
| `controller` | `0x10007d254` |
| `initWithCoder:` | `0x10007d2a0` |
| `initBridge` | `0x10007d344` |
| `candidateList` | `0x10007d38c` |
| `prepareForDragOperation:` | `0x10007d3fc` |
| `draggingEntered:` | `0x10007d4f8` |
| `performDragOperation:` | `0x10007d4f8` |
| `setAutomaticQuoteSubstitutionEnabled:` | `0x10007df98` |
| `setAutomaticDashSubstitutionEnabled:` | `0x10007dfcc` |
| `isAutomaticTextReplacementEnabled` | `0x10007e000` |
| `evaluateJavascriptSync:` | `0x10007e02c` |
| `evaluateJavaScript:` | `0x10007e030` |
| `setBackground:` | `0x10007e034` |
| `beforeClose` | `0x10007e038` |
| `validRequestorForSendType:returnType:` | `0x10007e038` |
| `canGoBack` | `0x10007e038` |
| `canGoForward` | `0x10007e038` |
| `willOpenMenu:withEvent:` | `0x10007e038` |
| `hasOnlySecureContent` | `0x10007e038` |
| `readSelectionFromPasteboard:` | `0x10007e038` |
| `setDrawsBackground:` | `0x10007e038` |
| `copyFont:` | `0x10007e038` |
| `delete:` | `0x10007e038` |
| `pasteAsRichText:` | `0x10007e038` |
| `changeFont:` | `0x10007e038` |
| `changeAttributes:` | `0x10007e038` |
| `changeColor:` | `0x10007e038` |
| `alignCenter:` | `0x10007e038` |
| `alignJustified:` | `0x10007e038` |
| `alignLeft:` | `0x10007e038` |
| `alignRight:` | `0x10007e5c4` |
| `pasteAsPlainText:` | `0x10007e5c4` |
| `setZoom:` | `0x10007e5f0` |
| `parentWindow` | `0x10007e604` |
| `setParentWindow:` | `0x10007e620` |
| `onDropping` | `0x10007e620` |
| `setOnDropping:` | `0x10007e620` |
| `bridge` | `0x10007e658` |
| `setBridge:` | `0x10007e664` |
| `contextState` | `0x10007e674` |
| `setContextState:` | `0x10007e680` |
| `touchBarDelegate` | `0x10007e690` |
| `setTouchBarDelegate:` | `0x10007e69c` |
| `pageHasLoaded` | `0x10007e69c` |
| `setPageHasLoaded:` | `0x10007e69c` |
| `.cxx_destruct` | `0x10007e6cc` |

### `DocWebView(WK)`  — superclass `(n/a)`

**methods (15):**

| selector | addr |
|---|---|
| `+defaultConfig` | `0x10005affc` |
| `awakeFromNibImpl` | `0x10005affc` |
| `setAutomaticQuoteSubstitutionEnabledImpl:` | `0x10005affc` |
| `setAutomaticDashSubstitutionEnabledImpl:` | `0x10005affc` |
| `isAutomaticTextReplacementEnabledImpl` | `0x10005affc` |
| `evaluateJavascriptSyncImpl:` | `0x10005affc` |
| `evaluateJavaScriptImpl:` | `0x10005b5bc` |
| `setBackgroundImpl:` | `0x10005b798` |
| `beforeCloseImpl` | `0x10005b798` |
| `webView:decidePolicyForNavigationAction:decisionHandler:` | `0x10005b798` |
| `handlerError:` | `0x10005ba70` |
| `webView:didFailProvisionalNavigation:withError:` | `0x10005bb3c` |
| `webView:didFailNavigation:withError:` | `0x10005bb44` |
| `setZoomImpl:` | `0x10005bb58` |
| `checkSpelling:` | `0x10005bbb4` |

### `DocWebView(Touchbar)`  — superclass `(n/a)`

**methods (4):**

| selector | addr |
|---|---|
| `touchBar:makeItemForIdentifier:` | `0x10005ab00` |
| `makeCandidateList` | `0x10005abb0` |
| `touchBar` | `0x10005ac10` |
| `makeTouchBar` | `0x10005ac10` |

### `DocWebViewURLHandler`  — superclass `NSObject`

**ivars:** `_doc` @8

**methods (5):**

| selector | addr |
|---|---|
| `initWithDocument:` | `0x10001df2c` |
| `webView:startURLSchemeTask:` | `0x10001df2c` |
| `webView:stopURLSchemeTask:` | `0x10001e1b0` |
| `+mimeTypeForFileAtPath:` | `0x10001e224` |
| `.cxx_destruct` | `0x10001e290` |

### `WKWebViewWindowController`  — superclass `NSWindowController`

**ivars:** `webView` @8

**methods (28):**

| selector | addr |
|---|---|
| `awakeFromNib` | `0x100055728` |
| `pageURL` | `0x100055728` |
| `setupWebview` | `0x10005576c` |
| `optionEval` | `0x100055a44` |
| `showWindow:` | `0x100055a44` |
| `showAndHighlight:` | `0x100055e50` |
| `windowShouldClose:` | `0x100055e50` |
| `windowWillClose:` | `0x100055f88` |
| `selectFolder:onComplete:` | `0x1000560a0` |
| `webView:decidePolicyForNavigationAction:decisionHandler:` | `0x1000560a0` |
| `dealloc` | `0x1000563dc` |
| `userContentController:didReceiveScriptMessage:` | `0x100056490` |
| `jsCallback:data:` | `0x100056490` |
| `setSmartQuote:` | `0x100057a60` |
| `setSmartDash:` | `0x100057aa8` |
| `setConvertOnRendering:` | `0x100057af0` |
| `setRemapPunctuation:` | `0x100057b38` |
| `updateImageSaveLocation:` | `0x100057b88` |
| `updateAlwaysShowWordCount:` | `0x100057b88` |
| `updateWindowStyle:` | `0x100057d70` |
| `execCommand:` | `0x100057d70` |
| `exitFocusAndTypewriterMode` | `0x100057fe4` |
| `webView:runJavaScriptTextInputPanelWithPrompt:defaultText:initiatedByFrame:completionHandler:` | `0x1000580c0` |
| `webView:runJavaScriptConfirmPanelWithMessage:initiatedByFrame:completionHandler:` | `0x1000580c0` |
| `webView:runJavaScriptAlertPanelWithMessage:initiatedByFrame:completionHandler:` | `0x1000580c0` |
| `webView` | `0x100058408` |
| `setWebView:` | `0x100058424` |
| `.cxx_destruct` | `0x100058434` |

### `WKWebViewWindow`  — superclass `NSWindow`

**methods (9):**

| selector | addr |
|---|---|
| `init` | `0x10006ddc0` |
| `titlebarHeight` | `0x10006de0c` |
| `isOnTitlebar:` | `0x10006de98` |
| `sendEvent:` | `0x10006df00` |
| `opUndo:` | `0x10006df00` |
| `opRedo:` | `0x10006df00` |
| `opSelectAll:` | `0x10006df00` |
| `isReleasedWhenClosed` | `0x10006df00` |
| `becomeMainWindow` | `0x10006e150` |

### `WKCommonWebView`  — superclass `WKWebView`

**methods (3):**

| selector | addr |
|---|---|
| `awakeFromNib` | `0x100035830` |
| `willOpenMenu:withEvent:` | `0x100035830` |
| `isOpaque` | `0x100035830` |

### `WebViewDelegate`  — superclass `NSObject`

**ivars:** `mainMenu` @8, `curSelectedText` @16, `_setting` @24

**methods (12):**

| selector | addr |
|---|---|
| `initWithWindowController:` | `0x10004e4cc` |
| `webView:didCreateJavaScriptContext:forFrame:` | `0x10004e564` |
| `webView:runOpenPanelForFileButtonWithResultListener:allowMultipleFiles:` | `0x10004e5d0` |
| `webView:addMessageToConsole:` | `0x10004e5d0` |
| `webView:runJavaScriptAlertPanelWithMessage:initiatedByFrame:` | `0x10004e8c4` |
| `webView:runJavaScriptConfirmPanelWithMessage:initiatedByFrame:` | `0x10004e968` |
| `webView:contextMenuItemsForElement:defaultMenuItems:` | `0x10004ea0c` |
| `webView:createWebViewWithRequest:` | `0x10004ea0c` |
| `webViewShow:` | `0x10004ea0c` |
| `setting` | `0x10004ea0c` |
| `setSetting:` | `0x10004ea0c` |
| `.cxx_destruct` | `0x10004eaa8` |

### `WebViewProxy`  — superclass `NSObject`

**methods (9):**

| selector | addr |
|---|---|
| `+load` | `0x100006c04` |
| `+initialize` | `0x100006c04` |
| `+removeAllHandlers` | `0x100006c04` |
| `+handleRequestsWithScheme:handler:` | `0x100006cdc` |
| `+handleRequestsWithHost:handler:` | `0x100006d5c` |
| `+handleRequestsWithHost:path:handler:` | `0x100006d5c` |
| `+handleRequestsWithHost:pathPrefix:handler:` | `0x100006d5c` |
| `+handleRequestsMatching:handler:` | `0x100006f78` |
| `+_normalizePath:` | `0x100006fc0` |

### `WebViewProxyURLProtocol`  — superclass `NSURLProtocol`

**ivars:** `_correctedRequest` @16, `_proxyResponse` @24, `_requestMatcher` @32

**methods (12):**

| selector | addr |
|---|---|
| `+findRequestMatcher:` | `0x1000065cc` |
| `+canInitWithRequest:` | `0x10000676c` |
| `+canonicalRequestForRequest:` | `0x100006870` |
| `+requestIsCacheEquivalent:toRequest:` | `0x100006870` |
| `initWithRequest:cachedResponse:client:` | `0x100006870` |
| `startLoading` | `0x100006a84` |
| `stopLoading` | `0x100006b0c` |
| `proxyResponse` | `0x100006b0c` |
| `setProxyResponse:` | `0x100006b78` |
| `requestMatcher` | `0x100006b78` |
| `setRequestMatcher:` | `0x100006b9c` |
| `.cxx_destruct` | `0x100006bac` |

### `WVPRequestMatcher`  — superclass `NSObject`

**ivars:** `_predicate` @8, `_handler` @16

**methods (6):**

| selector | addr |
|---|---|
| `+matchWithPredicate:handler:` | `0x100005910` |
| `predicate` | `0x100005988` |
| `setPredicate:` | `0x100005988` |
| `handler` | `0x100005998` |
| `setHandler:` | `0x1000059a0` |
| `.cxx_destruct` | `0x1000059ac` |

### `WVPResponse`  — superclass `NSObject`

**ivars:** `_request` @8, `_protocol` @16, `_headers` @24, `_stopped` @32, `_stopLoadingHandler` @40, `_cachePolicy` @48

**methods (30):**

| selector | addr |
|---|---|
| `_initWithRequest:protocol:` | `0x1000059ac` |
| `_stopLoading` | `0x100005aac` |
| `respondWithImage:` | `0x100005af0` |
| `respondWithImage:mimeType:` | `0x100005b04` |
| `respondWithJSON:` | `0x100005c3c` |
| `respondWithText:` | `0x100005c90` |
| `respondWithHTML:` | `0x100005cdc` |
| `handleStopLoadingRequest:` | `0x100005d28` |
| `setHeader:value:` | `0x100005d60` |
| `setHeaders:` | `0x100005d60` |
| `respondWithData:mimeType:` | `0x100005e8c` |
| `respondWithStatusCode:text:` | `0x100005e9c` |
| `respondWithData:mimeType:statusCode:` | `0x100005e9c` |
| `_mimeTypeOf:` | `0x10000615c` |
| `pipeResponse:` | `0x1000061bc` |
| `pipeResponse:cachingAllowed:` | `0x1000061bc` |
| `pipeData:` | `0x1000061bc` |
| `pipeEnd` | `0x1000061bc` |
| `pipeError:` | `0x1000061bc` |
| `connection:didReceiveResponse:` | `0x100006360` |
| `connection:didReceiveData:` | `0x100006368` |
| `connectionDidFinishLoading:` | `0x10000636c` |
| `connection:didFailWithError:` | `0x100006374` |
| `_respondWithImage:mimeType:` | `0x100006374` |
| `_contentLength:` | `0x100006568` |
| `cachePolicy` | `0x100006568` |
| `setCachePolicy:` | `0x100006568` |
| `request` | `0x1000065bc` |
| `setRequest:` | `0x1000065bc` |
| `.cxx_destruct` | `0x1000065cc` |

### `JSEventHelper`  — superclass `NSObject`

**methods (3):**

| selector | addr |
|---|---|
| `+triggerEvent:forWebView:` | `0x100054968` |
| `+triggerEvent:withArgs:forWebView:` | `0x1000549fc` |
| `+triggerEvent:withArgs:forObject:forWebView:` | `0x1000549fc` |

### `MainThreadRunner`  — superclass `NSObject`

**methods (3):**

| selector | addr |
|---|---|
| `+run:` | `0x100046900` |
| `+runSync:` | `0x10004695c` |
| `+run:after:` | `0x1000469bc` |


## JavaScript bridge

### `CommandBridge`  — superclass `NSObject`

**ivars:** `_bridge` @8, `_registeredMethods` @16, `_documentCommands` @24, `_windowCommands` @32, `_controllerCommands` @40, `_settingCommands` @48, `_clipboardCommands` @56, `_contextMenuCommands` @64, `_pathCommands` @72, `_libraryCommands` @80, `_imageCommands` @88, `_menuCommands` @96, `_quickOpenCommands` @104, `_touchbarCommands` @112, `_wordCommands` @120, `controller` @128, `webView` @136

**methods (40):**

| selector | addr |
|---|---|
| `registerJavascriptAPIs` | `0x10000e948` |
| `quickOpen` | `0x10000eb30` |
| `path` | `0x10000eb38` |
| `contextMenu` | `0x10000eb40` |
| `menu` | `0x10000eb48` |
| `images` | `0x10000eb50` |
| `documentCommands` | `0x10000eb58` |
| `windowCommands` | `0x10000eb60` |
| `registerHandler:handler:` | `0x10000eb70` |
| `removeHandler:` | `0x10000ebc8` |
| `callHandler:` | `0x10000ec14` |
| `callHandler:data:` | `0x10000ec1c` |
| `callHandler:data:responseCallback:` | `0x10000ec30` |
| `callHandlerWhenReady:data:` | `0x10000ed18` |
| `callHandlerWhenReady:data:timeStart:` | `0x10000ed18` |
| `setWebViewDelegate:` | `0x10000ef1c` |
| `triggerEvent:data:` | `0x10000ef24` |
| `triggerEvent:data:from:` | `0x10000ef30` |
| `triggerEvent:data:from:complete:` | `0x10000ef30` |
| `presetScriptOnReady:` | `0x10000f0b4` |
| `presetScriptOnEnd:` | `0x10000f10c` |
| `presetScriptOnStart:` | `0x10000f1c0` |
| `onPostMessage:data:` | `0x10000f270` |
| `evaluateJavaScriptSync:` | `0x10000f270` |
| `callSync:` | `0x10000f534` |
| `webView:runJavaScriptTextInputPanelWithPrompt:defaultText:initiatedByFrame:completionHandler:` | `0x10000f534` |
| `webView:runJavaScriptAlertPanelWithMessage:initiatedByFrame:completionHandler:` | `0x10000f534` |
| `webView:runJavaScriptConfirmPanelWithMessage:initiatedByFrame:completionHandler:` | `0x10000f534` |
| `webView:createWebViewWithConfiguration:forNavigationAction:windowFeatures:` | `0x10000fa78` |
| `initWithWebView:` | `0x10000fb38` |
| `dealloc` | `0x10000fc3c` |
| `window` | `0x10000fc80` |
| `groupForString:` | `0x10000fcc4` |
| `+webScriptNameForSelector:` | `0x10000fcc4` |
| `+isSelectorExcludedFromWebScript:` | `0x10000fcc4` |
| `controller` | `0x10000fe5c` |
| `setController:` | `0x10000fe70` |
| `webView` | `0x10000fe80` |
| `setWebView:` | `0x10000fe94` |
| `.cxx_destruct` | `0x10000fea4` |

### `CommandsBase`  — superclass `NSObject`

**ivars:** `_bridge` @8

**methods (10):**

| selector | addr |
|---|---|
| `initWithBridge:` | `0x10000a6c4` |
| `setup` | `0x10000a728` |
| `bridge` | `0x10000a728` |
| `webView` | `0x10000a730` |
| `controller` | `0x10000a740` |
| `document` | `0x10000a7a0` |
| `window` | `0x10000a7e4` |
| `selectorForWebScriptName:` | `0x10000a7e4` |
| `callMethod:data:` | `0x10000a834` |
| `.cxx_destruct` | `0x10000a8a4` |

### `WKWebViewJavascriptBridge`  — superclass `NSObject`

**ivars:** `_webView` @8, `_webViewDelegate` @16, `_uniqueId` @24, `_base` @32

**methods (25):**

| selector | addr |
|---|---|
| `+enableLogging` | `0x100054b98` |
| `+bridgeForWebView:` | `0x100054ba4` |
| `send:` | `0x100054bf0` |
| `send:responseCallback:` | `0x100054bfc` |
| `callHandler:` | `0x100054c08` |
| `callHandler:data:` | `0x100054c10` |
| `callHandler:data:responseCallback:` | `0x100054c10` |
| `registerHandler:handler:` | `0x100054c38` |
| `removeHandler:` | `0x100054ca8` |
| `reset` | `0x100054cf4` |
| `setWebViewDelegate:` | `0x100054cfc` |
| `disableJavscriptAlertBoxSafetyTimeout` | `0x100054d08` |
| `dealloc` | `0x100054d1c` |
| `_setupInstance:` | `0x100054df0` |
| `WKFlushMessageQueue` | `0x100054ef4` |
| `webView:didFinishNavigation:` | `0x10005502c` |
| `webView:decidePolicyForNavigationResponse:decisionHandler:` | `0x1000550d0` |
| `webView:didReceiveAuthenticationChallenge:completionHandler:` | `0x1000551a8` |
| `webView:decidePolicyForNavigationAction:decisionHandler:` | `0x100055284` |
| `webView:didStartProvisionalNavigation:` | `0x100055400` |
| `webView:didFailNavigation:withError:` | `0x1000554a4` |
| `webView:didFailProvisionalNavigation:withError:` | `0x100055568` |
| `_evaluateJavascript:` | `0x100055624` |
| `userContentController:didReceiveScriptMessage:` | `0x100055674` |
| `.cxx_destruct` | `0x1000556f4` |

### `WebViewJavascriptBridge`  — superclass `NSObject`

**ivars:** `_webView` @8, `_webViewDelegate` @16, `_uniqueId` @24, `_base` @32

**methods (19):**

| selector | addr |
|---|---|
| `+enableLogging` | `0x10005fa00` |
| `+setLogMaxLength:` | `0x10005fa0c` |
| `+bridgeForWebView:` | `0x10005fa10` |
| `+bridge:` | `0x10005fa1c` |
| `setWebViewDelegate:` | `0x10005fadc` |
| `send:` | `0x10005fae8` |
| `send:responseCallback:` | `0x10005faf4` |
| `callHandler:` | `0x10005fb00` |
| `callHandler:data:` | `0x10005fb08` |
| `callHandler:data:responseCallback:` | `0x10005fb08` |
| `registerHandler:handler:` | `0x10005fb30` |
| `removeHandler:` | `0x10005fba0` |
| `disableJavscriptAlertBoxSafetyTimeout` | `0x10005fbec` |
| `flushMessageQueue:` | `0x10005fbf4` |
| `dealloc` | `0x10005fc04` |
| `_evaluateJavascript:` | `0x10005fc68` |
| `_platformSpecificSetup:` | `0x10005fcb8` |
| `_platformSpecificDealloc` | `0x10005fd04` |
| `.cxx_destruct` | `0x10005fd34` |

### `WebViewJavascriptBridgeBase`  — superclass `NSObject`

**ivars:** `_webViewDelegate` @8, `_uniqueId` @16, `_delegate` @24, `_startupMessageQueue` @32, `_responseCallbacks` @40, `_messageHandlers` @48, `_messageHandler` @56

**methods (34):**

| selector | addr |
|---|---|
| `+enableLogging` | `0x10004547c` |
| `+setLogMaxLength:` | `0x10004547c` |
| `init` | `0x100045674` |
| `dealloc` | `0x100045744` |
| `reset` | `0x1000457a0` |
| `sendData:responseCallback:handlerName:` | `0x1000457a0` |
| `removeMessage:` | `0x100045984` |
| `handleMessage:` | `0x100045984` |
| `flushMessageQueue:` | `0x100045984` |
| `isWebViewJavascriptBridgeURL:` | `0x100046094` |
| `isSchemeMatch:` | `0x100046108` |
| `isQueueMessageURL:` | `0x10004618c` |
| `isBridgeLoadedURL:` | `0x100046220` |
| `logUnkownMessage:` | `0x1000462b0` |
| `webViewJavascriptCheckCommand` | `0x100046314` |
| `webViewJavascriptFetchQueyCommand` | `0x100046320` |
| `disableJavscriptAlertBoxSafetyTimeout` | `0x10004632c` |
| `_evaluateJavascript:` | `0x100046344` |
| `_queueMessage:` | `0x10004638c` |
| `_dispatchMessage:` | `0x1000463a0` |
| `_serializeMessage:pretty:` | `0x10004661c` |
| `_deserializeMessageJSON:` | `0x1000466a8` |
| `_log:json:` | `0x100046714` |
| `delegate` | `0x10004682c` |
| `setDelegate:` | `0x100046840` |
| `startupMessageQueue` | `0x100046854` |
| `setStartupMessageQueue:` | `0x100046854` |
| `responseCallbacks` | `0x100046868` |
| `setResponseCallbacks:` | `0x100046868` |
| `messageHandlers` | `0x10004687c` |
| `setMessageHandlers:` | `0x10004687c` |
| `messageHandler` | `0x100046890` |
| `setMessageHandler:` | `0x100046890` |
| `.cxx_destruct` | `0x10004689c` |


## Preferences / settings

### `Setting`  — superclass `NSObject`

**ivars:** `curSetting` @8, `_locale` @16, `_instanceKey` @24, `_analyticsEvents` @32, `launchFromDifferentVer` @40, `prevVersion` @48

**methods (36):**

| selector | addr |
|---|---|
| `+sharedInstance` | `0x10004902c` |
| `init` | `0x1000490ec` |
| `addAnalyticsEvents:` | `0x1000491dc` |
| `popAnalyticsEvents` | `0x1000491e8` |
| `shouldSmartRemap` | `0x1000491e8` |
| `get:` | `0x100049238` |
| `getBool:` | `0x1000492c4` |
| `getDouble:` | `0x10004932c` |
| `getInteger:` | `0x100049394` |
| `getUserId` | `0x1000493fc` |
| `getAppVersion` | `0x1000494d0` |
| `get:withDefault:` | `0x100049544` |
| `remove:` | `0x1000495a8` |
| `put:for:` | `0x10004960c` |
| `putTmp:for:` | `0x10004968c` |
| `getLocale` | `0x1000496a0` |
| `systemDarkMode` | `0x100049d38` |
| `shouldUseDarkTheme` | `0x100049e20` |
| `curTheme` | `0x100049e60` |
| `setKey:withValue:` | `0x100049edc` |
| `saveWithoutAskOnSwitchFile` | `0x100049f60` |
| `getUserQuotesArray` | `0x100049fa8` |
| `getInstanceKey` | `0x100049ffc` |
| `+selectPinFolder` | `0x10004a064` |
| `+documentPath` | `0x10004a1cc` |
| `+webScriptNameForSelector:` | `0x10004a1cc` |
| `+isSelectorExcludedFromWebScript:` | `0x10004a1cc` |
| `+buildTime` | `0x10004a1cc` |
| `+tooOldToReport` | `0x10004a1cc` |
| `+passedSinceBuild` | `0x10004a4dc` |
| `+supportTextBundle` | `0x10004a4dc` |
| `launchFromDifferentVer` | `0x10004a5cc` |
| `setLaunchFromDifferentVer:` | `0x10004a5d4` |
| `prevVersion` | `0x10004a5e0` |
| `setPrevVersion:` | `0x10004a5e8` |
| `.cxx_destruct` | `0x10004a5f4` |

### `SettingCommands`  — superclass `CommandsBase`

**methods (12):**

| selector | addr |
|---|---|
| `setup` | `0x10001e954` |
| `dealloc` | `0x10001ec14` |
| `get:` | `0x10001ec7c` |
| `+findVal:orDefault:` | `0x10001ecec` |
| `+_preSetupScript` | `0x10001ecec` |
| `+_preSetupScriptExtra` | `0x10001ecec` |
| `+addExportOptionsOn:` | `0x10001ecec` |
| `preSetupScript` | `0x10001ecec` |
| `+keyCommandFor:` | `0x100023ecc` |
| `selectorForWebScriptName:` | `0x1000240d4` |
| `+keyboardLayout` | `0x1000240d4` |
| `onKeyboardLayoutChanged:` | `0x100024120` |

### `WKPreferenceController`  — superclass `WKWebViewWindowController`

**methods (6):**

| selector | addr |
|---|---|
| `pageURL` | `0x10002a314` |
| `titlebarHeight` | `0x10002a3c4` |
| `windowDidLoad` | `0x10002a3dc` |
| `onFillLicense` | `0x10002a490` |
| `onUnfillLicense` | `0x10002a530` |
| `dealloc` | `0x10002a5d4` |

### `I18nUtils`  — superclass `NSObject`

**methods (6):**

| selector | addr |
|---|---|
| `+getLocalizedMenuItem:` | `0x1000349c4` |
| `+getLocalizedPanelItem:` | `0x100034e14` |
| `+getLocalizedFrontItem:` | `0x100034e2c` |
| `+getLocalizedWelcomeItem:` | `0x100034e44` |
| `+isUntitled:` | `0x100034e5c` |
| `+initialize` | `0x100034f20` |


## Menu / commands

### `MenuCommands`  — superclass `CommandsBase`

**ivars:** `_cachedMenuItems` @8

**methods (10):**

| selector | addr |
|---|---|
| `setup` | `0x10005c9dc` |
| `findMenuItem:` | `0x10005c9dc` |
| `+itemForKey:under:` | `0x10005cd10` |
| `itemForKey:under:` | `0x10005ce58` |
| `nullash:` | `0x10005ce64` |
| `updateMenuItem:for:` | `0x10005cecc` |
| `updateMenu:` | `0x10005cecc` |
| `updateZoomImageMenu:` | `0x10005cecc` |
| `updateTableMenu:` | `0x10005cecc` |
| `.cxx_destruct` | `0x10005d5b4` |

### `ContextMenuCommands`  — superclass `CommandsBase`

**ivars:** `curSelectedText` @8, `_undoFileOp` @16, `_copyMath` @24, `_copyAsTex` @32, `_copyAsImage` @40, `_copyAsMathML` @48, `_codeTools` @56, `_items` @64, `menuMap` @72, `openFile` @80, `openFileInNewWindow` @88, `menuCopyFullPath` @96, `revealFileInFinder` @104, `createFileInLibraryView` @112, `renameFileInLibraryView` @120, `createFolderInLibraryView` @128, `trashFile` @136, `showFileProperty` @144, `moreCopyPasteItem` @152, `tableItem` @160, `zoomImageItem` @168, `imageMarkdownSyntaxItem` @176, `imageHTMLSyntaxItem` @184, `openLink` @192, `menuCopyLink` @200, `revealInSidebar` @208, `menuCopyEmoji` @216, `menuCopyImgToTarget` @224, `menuMoveImgToTarget` @232, `_duplicateFileInLibraryView` @240, `_switchFileTreeView` @248, `_switchFileListView` @256, `_globalSearchView` @264, `_expandAllSearch` @272, `_collapseAllSearch` @280, `_expandAllOutline` @288, `_collapseAllOutline` @296, `_collapsibleOutlineView` @304, `_flatOutlineView` @312, `_highlightCurrentHeader` @320, `_searchOutline` @328

**methods (76):**

| selector | addr |
|---|---|
| `setup` | `0x10001b944` |
| `selectorForWebScriptName:` | `0x10001bad8` |
| `setItems:` | `0x10001bb04` |
| `returnDefaultContextMenu:` | `0x10001bb04` |
| `addExtra:to:` | `0x10001be28` |
| `menuItemsWithDefault:` | `0x10001be28` |
| `shouldExclude:` | `0x10001cd80` |
| `shouldHideItem:` | `0x10001ce40` |
| `menuMap` | `0x10001cfb8` |
| `setMenuMap:` | `0x10001cfc4` |
| `openFile` | `0x10001cfd4` |
| `setOpenFile:` | `0x10001cfe0` |
| `openFileInNewWindow` | `0x10001cff0` |
| `setOpenFileInNewWindow:` | `0x10001cffc` |
| `menuCopyFullPath` | `0x10001d00c` |
| `setMenuCopyFullPath:` | `0x10001d018` |
| `revealFileInFinder` | `0x10001d028` |
| `setRevealFileInFinder:` | `0x10001d034` |
| `createFileInLibraryView` | `0x10001d044` |
| `setCreateFileInLibraryView:` | `0x10001d050` |
| `renameFileInLibraryView` | `0x10001d060` |
| `setRenameFileInLibraryView:` | `0x10001d06c` |
| `createFolderInLibraryView` | `0x10001d07c` |
| `setCreateFolderInLibraryView:` | `0x10001d088` |
| `trashFile` | `0x10001d098` |
| `setTrashFile:` | `0x10001d0a4` |
| `showFileProperty` | `0x10001d0b4` |
| `setShowFileProperty:` | `0x10001d0c0` |
| `moreCopyPasteItem` | `0x10001d0d0` |
| `setMoreCopyPasteItem:` | `0x10001d0dc` |
| `tableItem` | `0x10001d0ec` |
| `setTableItem:` | `0x10001d0f8` |
| `zoomImageItem` | `0x10001d108` |
| `setZoomImageItem:` | `0x10001d114` |
| `imageMarkdownSyntaxItem` | `0x10001d124` |
| `setImageMarkdownSyntaxItem:` | `0x10001d130` |
| `imageHTMLSyntaxItem` | `0x10001d140` |
| `setImageHTMLSyntaxItem:` | `0x10001d14c` |
| `openLink` | `0x10001d15c` |
| `setOpenLink:` | `0x10001d168` |
| `menuCopyLink` | `0x10001d178` |
| `setMenuCopyLink:` | `0x10001d184` |
| `revealInSidebar` | `0x10001d194` |
| `setRevealInSidebar:` | `0x10001d1a0` |
| `menuCopyEmoji` | `0x10001d1b0` |
| `setMenuCopyEmoji:` | `0x10001d1bc` |
| `menuCopyImgToTarget` | `0x10001d1cc` |
| `setMenuCopyImgToTarget:` | `0x10001d1d8` |
| `menuMoveImgToTarget` | `0x10001d1e8` |
| `setMenuMoveImgToTarget:` | `0x10001d1f4` |
| `duplicateFileInLibraryView` | `0x10001d204` |
| `setDuplicateFileInLibraryView:` | `0x10001d210` |
| `switchFileTreeView` | `0x10001d220` |
| `setSwitchFileTreeView:` | `0x10001d22c` |
| `switchFileListView` | `0x10001d23c` |
| `setSwitchFileListView:` | `0x10001d248` |
| `globalSearchView` | `0x10001d258` |
| `setGlobalSearchView:` | `0x10001d264` |
| `expandAllSearch` | `0x10001d274` |
| `setExpandAllSearch:` | `0x10001d280` |
| `collapseAllSearch` | `0x10001d290` |
| `setCollapseAllSearch:` | `0x10001d29c` |
| `expandAllOutline` | `0x10001d2ac` |
| `setExpandAllOutline:` | `0x10001d2b8` |
| `collapseAllOutline` | `0x10001d2c8` |
| `setCollapseAllOutline:` | `0x10001d2d4` |
| `collapsibleOutlineView` | `0x10001d2e4` |
| `setCollapsibleOutlineView:` | `0x10001d2f0` |
| `flatOutlineView` | `0x10001d300` |
| `setFlatOutlineView:` | `0x10001d30c` |
| `highlightCurrentHeader` | `0x10001d31c` |
| `setHighlightCurrentHeader:` | `0x10001d328` |
| `searchOutline` | `0x10001d338` |
| `setSearchOutline:` | `0x10001d344` |
| `undoFileOp` | `0x10001d354` |
| `.cxx_destruct` | `0x10001d360` |

### `ContextMenuCommands(Edit)`  — superclass `(n/a)`

**methods (49):**

| selector | addr |
|---|---|
| `initAdvanceCopyContext` | `0x10004a6f0` |
| `initEditContext` | `0x10004a6f0` |
| `buildCodeToolsMenu` | `0x10004a6f0` |
| `buildImageSyntaxMenu:` | `0x10004be90` |
| `buildImageZoomMenu` | `0x10004bfb0` |
| `buildTableMenuUnder` | `0x10004bfb0` |
| `copyMathBlock` | `0x10004c764` |
| `copyMathInline` | `0x10004c7f0` |
| `pastePlainText:` | `0x10004c87c` |
| `openLink:` | `0x10004c8dc` |
| `copyLink:` | `0x10004c93c` |
| `revealInSidebar:` | `0x10004c99c` |
| `addRowBefore:` | `0x10004c9fc` |
| `addRowAfter:` | `0x10004ca5c` |
| `deleteRow:` | `0x10004cabc` |
| `addColBefore:` | `0x10004cb1c` |
| `addColAfter:` | `0x10004cb7c` |
| `deleteCol:` | `0x10004cbdc` |
| `deleteTable:` | `0x10004cc3c` |
| `copyTable:` | `0x10004cc9c` |
| `reformatTable:` | `0x10004ccfc` |
| `delete:` | `0x10004cd5c` |
| `edit:` | `0x10004cdbc` |
| `insertParagraphBefore:` | `0x10004ce1c` |
| `insertParagraphAfter:` | `0x10004ce7c` |
| `copyAsMarkdown:` | `0x10004cedc` |
| `copyImg:` | `0x10004cf3c` |
| `revealImgInFinder:` | `0x10004cf74` |
| `copyImgToTarget:` | `0x10004cfac` |
| `moveImgToTarget:` | `0x10004cfe4` |
| `copyImgToSelect:` | `0x10004d01c` |
| `moveImgToSelect:` | `0x10004d054` |
| `uploadImg:` | `0x10004d08c` |
| `deleteImgFile:` | `0x10004d0c4` |
| `deleteImg:` | `0x10004d0fc` |
| `copyAsTexInline:` | `0x10004d134` |
| `copyAsMathMLInline:` | `0x10004d194` |
| `copyAsImageInline:` | `0x10004d1f4` |
| `copyAsTexBlock:` | `0x10004d254` |
| `copyAsMathMLBlock:` | `0x10004d2b4` |
| `copyAsImage:` | `0x10004d314` |
| `downloadAs:` | `0x10004d374` |
| `downloadAsMenuItem:` | `0x10004d374` |
| `getMenuItemFromKey:` | `0x10004d374` |
| `addExtraItems:on:atIndex:` | `0x10004d374` |
| `extraItemsBefore:` | `0x10004d374` |
| `extraItemsAfter:` | `0x10004d374` |
| `unlearnSpelling` | `0x10004e094` |
| `getUnlearnMenuItem:` | `0x10004e094` |

### `ContextMenuCommands(Files)`  — superclass `(n/a)`

**methods (26):**

| selector | addr |
|---|---|
| `initFileContext` | `0x1000255bc` |
| `doGlobalSearch:` | `0x10002610c` |
| `switchToFileList:` | `0x100026144` |
| `switchToFileTree:` | `0x10002617c` |
| `doExpandAllSearch:` | `0x1000261b4` |
| `doCollapseAllSearch:` | `0x1000261ec` |
| `doHighlightHeader:` | `0x100026224` |
| `doSearchOutline:` | `0x10002625c` |
| `doExpandAllOutline:` | `0x100026294` |
| `doCollapseAllOutline:` | `0x1000262cc` |
| `useCollapsibleOutline:` | `0x100026304` |
| `useFlatOutline:` | `0x10002633c` |
| `undoFileOp` | `0x100026378` |
| `menuItemsForOutline:` | `0x100026378` |
| `menuItemsForOutlineItem:` | `0x10002656c` |
| `menuItemsForFiles:` | `0x10002656c` |
| `openFile:` | `0x100027b44` |
| `openFileInNewWindow:` | `0x100027b7c` |
| `copyFullPath:` | `0x100027bb4` |
| `revealFileInFinder:` | `0x100027bec` |
| `newFileInLibraryView:` | `0x100027c24` |
| `renameFileInLibraryView:` | `0x100027c5c` |
| `newFolderInLibraryView:` | `0x100027c94` |
| `trashFile:` | `0x100027ccc` |
| `showFileProperty:` | `0x100027d04` |
| `duplicateFileInLibraryView:` | `0x100027d3c` |

### `DocumentCommands`  — superclass `CommandsBase`

**methods (14):**

| selector | addr |
|---|---|
| `setup` | `0x10005fd34` |
| `preSetupScript` | `0x100060bc8` |
| `getContent` | `0x100060c6c` |
| `isActiveWindow` | `0x100060cb4` |
| `setContent:` | `0x100060d3c` |
| `isDocumentEdited` | `0x100060dd4` |
| `updateChangeCount:` | `0x100060e2c` |
| `currentFilePath` | `0x100060e64` |
| `currentFolderPath` | `0x100060ea8` |
| `currentFileAndFolderPath` | `0x100060ea8` |
| `needsUpdateSnap` | `0x100060fdc` |
| `buildDocumentSnap:` | `0x100061024` |
| `loadInitData` | `0x100061024` |
| `selectorForWebScriptName:` | `0x10006129c` |

### `WindowCommands`  — superclass `CommandsBase`

**ivars:** `_previewFilePath` @8

**methods (15):**

| selector | addr |
|---|---|
| `initWindowStyle` | `0x10006599c` |
| `setup` | `0x10006599c` |
| `execForAll:` | `0x10006750c` |
| `showDialog:buttons:checkbox:callback:` | `0x10006750c` |
| `setLastCursor:andScrollOffset:` | `0x100067b1c` |
| `setTitlebarTextMarginLeft:` | `0x100067b94` |
| `initBackground` | `0x100067b94` |
| `applyBackgroundRed:green:blue:alpha:` | `0x100067b94` |
| `colorFromRed:green:blue:alpha:` | `0x100068578` |
| `supportsVibrantBackground` | `0x100068578` |
| `previewFile:` | `0x10006866c` |
| `previewPanel:previewItemAtIndex:` | `0x10006866c` |
| `numberOfPreviewItemsInPreviewPanel:` | `0x10006866c` |
| `isAlwaysOnTop` | `0x100068728` |
| `.cxx_destruct` | `0x100068790` |

### `ControllerCommands`  — superclass `CommandsBase`

**methods (4):**

| selector | addr |
|---|---|
| `setup` | `0x100008f14` |
| `startDrag:` | `0x10000a4e8` |
| `openFolder:` | `0x10000a548` |
| `selectorForWebScriptName:` | `0x10000a698` |

### `PathCommands`  — superclass `CommandsBase`

**methods (29):**

| selector | addr |
|---|---|
| `setup` | `0x100061a5c` |
| `moveItemFrom:to:` | `0x1000636d8` |
| `+application` | `0x100063794` |
| `+resource` | `0x1000637e0` |
| `+documents` | `0x10006382c` |
| `+home` | `0x100063890` |
| `+tempFolder` | `0x1000638a0` |
| `+tempImageFolder` | `0x10006394c` |
| `+ensureFolder:` | `0x100063a0c` |
| `+canOpenFileByTypora:` | `0x100063a0c` |
| `+supportedNonEmptyExtensions` | `0x100063c5c` |
| `+supportedExtensions` | `0x100063c68` |
| `openURL:relatedTo:anchor:` | `0x100063c68` |
| `getThemeFolderPath` | `0x100064044` |
| `+appSupportDir` | `0x100064044` |
| `+themeFolderPath` | `0x100064044` |
| `resolve:relateTo:` | `0x100064350` |
| `revealFileInFinder:` | `0x1000643ec` |
| `openFolderInFinder:` | `0x100064478` |
| `revealInFinder:relatedTo:` | `0x100064478` |
| `readText:` | `0x100064478` |
| `removeFiles:` | `0x1000647ac` |
| `normalize:` | `0x100064960` |
| `abbreviatingWithTilde:` | `0x100064968` |
| `+uniqueFilename:` | `0x100064968` |
| `selectorForWebScriptName:` | `0x100064abc` |
| `+autoSavePath` | `0x100064aec` |
| `+showFileProperty:` | `0x100064bb8` |
| `+selectFile:on:callback:` | `0x100064bb8` |

### `ImageCommands`  — superclass `CommandsBase`

**methods (32):**

| selector | addr |
|---|---|
| `setup` | `0x10003ad38` |
| `+getExtname:` | `0x10003c5c4` |
| `+savePNGData:underFolder:` | `0x10003c654` |
| `+saveImageData:underFolder:withExtension:` | `0x10003c654` |
| `+saveImageData:underFolder:withFilename:` | `0x10003c654` |
| `savePNG:onComplete:` | `0x10003cacc` |
| `fetchImageLocalStorageFolder:` | `0x10003cbc0` |
| `insertLocalImage:` | `0x10003cbc0` |
| `convertFakeUrl:` | `0x10003cf40` |
| `selectorForWebScriptName:` | `0x10003cf50` |
| `+ensureImageIsLocal:` | `0x10003cf80` |
| `+downloadImage:` | `0x10003d118` |
| `+clearLocalPath:` | `0x10003d264` |
| `imageScale:` | `0x10003d308` |
| `doCopyImageFrom:to:fileNameDefined:error:` | `0x10003d308` |
| `doCopyImageFrom:to:fileNameDefined:withCallback:` | `0x10003d308` |
| `+openHelpLinkForCreateFolder` | `0x10003d8c8` |
| `+alterForCreateFolder:` | `0x10003d8c8` |
| `copyImageFrom:to:fileNameDefined:ignoreAlert:withCallback:` | `0x10003d8c8` |
| `selectImageSavePath:fromPath:with:` | `0x10003d8c8` |
| `showDownloadPanelWithTitle:` | `0x10003e110` |
| `prepImageMove:slient:` | `0x10003e110` |
| `uploadByIpic:with:` | `0x10003e4a4` |
| `upload:by:with:` | `0x10003e4a4` |
| `isImage:` | `0x10003e7b8` |
| `insertImage:extension:` | `0x10003e870` |
| `saveImageDataTemp:extension:` | `0x10003e8d4` |
| `+testImageUploader:callback:` | `0x10003e8d4` |
| `showSaveSVGDialog:` | `0x10003ec74` |
| `saveImage:callback:` | `0x10003ec74` |
| `+download:callback:` | `0x10003f164` |
| `doCopyAllImageTo:and:` | `0x10003f164` |

### `LibraryCommands`  — superclass `CommandsBase`

**ivars:** `_items` @8

**methods (27):**

| selector | addr |
|---|---|
| `setup` | `0x10004ead4` |
| `updateRecentFile:pinned:` | `0x10004ead4` |
| `+removeRecentFolder:` | `0x10004ff4c` |
| `recentFolders` | `0x10004ff4c` |
| `+recentFolderPaths` | `0x10004ff4c` |
| `+recentAndPinnedFolderPaths` | `0x100050690` |
| `shouldIncludeFile:` | `0x100050800` |
| `shouldSkipDir:` | `0x100050858` |
| `+shouldSkipDir:` | `0x100050864` |
| `createFilePropertyFrom:` | `0x100050864` |
| `listDocsUnder:maxLevel:addTo:` | `0x100050864` |
| `listDocsUnder:` | `0x100051540` |
| `fetchAllDocs:` | `0x100051540` |
| `endRender:oversize:error:` | `0x100051a84` |
| `fetchFileItemsFrom:to:onQueue:ofGroup:` | `0x100051a84` |
| `createDocPropertyFrom:withSummary:` | `0x100051a84` |
| `doSafeTrashItem:callback:` | `0x1000522bc` |
| `doTrashItem:callback:` | `0x1000527b4` |
| `trashItem:callback:` | `0x1000527b4` |
| `renameFile:to:` | `0x1000527b4` |
| `updateListItem:forceMark:` | `0x1000527b4` |
| `isOpened:` | `0x10005369c` |
| `newFolderUnder:` | `0x10005373c` |
| `createFile:` | `0x10005387c` |
| `createFolder:` | `0x10005387c` |
| `newFileUnder:` | `0x100053adc` |
| `.cxx_destruct` | `0x100053e18` |

### `QuickOpenCommands`  — superclass `CommandsBase`

**ivars:** `_metadataQuery` @8, `allFileQuery` @16, `isListAllRunning` @24, `oldFileURL` @32

**methods (19):**

| selector | addr |
|---|---|
| `setup` | `None` |
| `stopAll` | `0x100001afc` |
| `dealloc` | `0x100001b4c` |
| `fileURL` | `0x100001bb8` |
| `appendQueryResult:` | `0x100001c1c` |
| `finishQueryResult:` | `0x100001cc0` |
| `bindQueryCallback` | `0x100001d40` |
| `calcSearchingScopeFromURL` | `0x100001de0` |
| `stopQuery` | `0x100001e58` |
| `buildPredicateQueryFrom:` | `0x100001e58` |
| `reindexFolderIfNeeded` | `0x100002020` |
| `setNeedReindex` | `0x100002118` |
| `query:` | `0x100002118` |
| `gatheredInitFiles:` | `0x100002118` |
| `listAllFileByEnum` | `0x100002118` |
| `cacheRecentFiles` | `0x100003228` |
| `onRename:to:` | `0x100003228` |
| `onUpdateByRemove:add:for:` | `0x100003228` |
| `.cxx_destruct` | `0x100003a98` |

### `ClipboardCommands`  — superclass `CommandsBase`

**methods (16):**

| selector | addr |
|---|---|
| `setup` | `0x1000105f0` |
| `+copy:` | `0x100010fe0` |
| `copy:` | `0x100011064` |
| `write:afterClear:` | `0x100011078` |
| `clearContents` | `0x10001126c` |
| `copy:forType:` | `0x1000112a8` |
| `read` | `0x1000113c0` |
| `getHTMLFromRTF:` | `0x1000113c0` |
| `getHTMLFromWebArchive:` | `0x1000113c0` |
| `getHTMLFromRTFD` | `0x1000113c0` |
| `readHTML` | `0x1000113c0` |
| `readImageWithOption:slient:` | `0x1000113c0` |
| `readText` | `0x1000123e8` |
| `postCopy` | `0x1000124f4` |
| `convertHtmlToWebArchieve:` | `0x1000129cc` |
| `selectorForWebScriptName:` | `0x100012ae0` |

### `WordCommands`  — superclass `CommandsBase`

**ivars:** `_spellChecker` @8

**methods (6):**

| selector | addr |
|---|---|
| `setup` | `0x10006129c` |
| `getSpellSuggestion:` | `0x10006182c` |
| `getSpellSuggestionInContext:from:withLength:` | `0x1000618c4` |
| `observeValueForKeyPath:ofObject:change:context:` | `0x100061954` |
| `dealloc` | `0x100061994` |
| `.cxx_destruct` | `0x100061a5c` |

### `BlockMenuItem`  — superclass `NSMenuItem`

**ivars:** `_handler` @8, `handler` @16, `args` @24

**methods (8):**

| selector | addr |
|---|---|
| `initWithTitle:action:keyEquivalent:` | `0x1000657c4` |
| `awakeFromNib` | `0x100065824` |
| `menuAction:` | `0x100065888` |
| `handler` | `0x100065888` |
| `setHandler:` | `0x10006591c` |
| `args` | `0x10006591c` |
| `setArgs:` | `0x100065938` |
| `.cxx_destruct` | `0x100065944` |


## File IO / export / search

### `Document`  — superclass `NSDocument`

**ivars:** `windowsCount` @8, `_syncData` @16, `autoPairRegExp` @24, `_linkedWindowControllers` @32, `_needsUpdateSnap` @40, `oldPath` @48, `_suggestedFilename` @56, `queuedCallbacks` @64, `_lastSaved` @72, `_lastWriteToURL` @80, `_lastSavedContent` @88, `_textBundleDocument` @96, `_nextSaveType` @104, `isOnBackup` @112, `content` @120, `snap` @128, `_activeWindow` @136

**methods (84):**

| selector | addr |
|---|---|
| `init` | `0x10003f87c` |
| `textbundleDocument` | `0x10003f9bc` |
| `dealloc` | `0x10003f9cc` |
| `setActiveWindow:` | `0x10003fa30` |
| `requestSetActiveWindow:fromSwitch:` | `0x10003fabc` |
| `requestSetActiveWindow:fromSwitch:withCallback:` | `0x10003fabc` |
| `linkedWindowControllers` | `0x10003fabc` |
| `windowNibName` | `0x100040224` |
| `addWindowController:` | `0x10004023c` |
| `isNewDocumentWindowInApp` | `0x10004023c` |
| `removeWindowController:` | `0x10004040c` |
| `removeWindowController:withCallback:` | `0x10004040c` |
| `makeWindowControllers` | `0x100040684` |
| `cachedMountFolder` | `0x100040840` |
| `restoreStateWithCoder:` | `0x100040888` |
| `autosavingFileType` | `0x1000408d8` |
| `+autosavesInPlace` | `0x1000408d8` |
| `shouldBackupDocumentSnap` | `0x10004094c` |
| `backupDocumentSnap:` | `0x10004094c` |
| `backupDocumentSnapSync` | `0x10004094c` |
| `buildDocumentSnap:` | `0x100040fe0` |
| `unlockWithCompletionHandler:` | `0x100040fe0` |
| `lockWithCompletionHandler:` | `0x100040fe0` |
| `canAsynchronouslyWriteToURL:ofType:forSaveOperation:` | `0x100040fe0` |
| `syncToSelf` | `0x100040fe0` |
| `syncToClient` | `0x100040fe0` |
| `saveToURL:ofType:forSaveOperation:completionHandler:` | `0x100040fe0` |
| `dataOfType:error:` | `0x1000420fc` |
| `fileWrapperOfType:error:` | `0x100042188` |
| `writeToURL:ofType:error:` | `0x10004222c` |
| `currentFilePath` | `0x100042294` |
| `currentFolderPath` | `0x100042310` |
| `getDataFromFile:` | `0x1000423ac` |
| `evaluateWebScript:` | `0x10004247c` |
| `setFileURL:` | `0x1000424f0` |
| `readFromURL:ofType:error:` | `0x1000424f0` |
| `stringFromData:` | `0x1000424f0` |
| `readFromFileWrapper:ofType:error:` | `0x1000424f0` |
| `readFromData:ofType:error:` | `0x100042b0c` |
| `genFileNameForPanel:` | `0x100042bb0` |
| `prepareSavePanel:` | `0x100042d3c` |
| `printOperationWithSettings:error:` | `0x100042e24` |
| `runPageLayout:` | `0x100042eac` |
| `revertToContentsOfURL:ofType:error:` | `0x100042eac` |
| `updateChangeCount:` | `0x1000430e4` |
| `needsUpdateSnap` | `0x100043118` |
| `refreshContentFromDisk` | `0x100043158` |
| `validateMenuItem:` | `0x1000431cc` |
| `syncChange:` | `0x1000431cc` |
| `enterOversize` | `0x1000431cc` |
| `superFileModificationDate` | `0x100043674` |
| `fileModificationDate` | `0x1000436b4` |
| `moveToURL:completionHandler:` | `0x1000436b4` |
| `isInCloud` | `0x1000439dc` |
| `_presentedItemDidChange` | `0x1000439dc` |
| `presentedItemDidChange` | `0x100044088` |
| `isLocked` | `0x1000440ec` |
| `quickOpen:` | `0x100044120` |
| `openInFolder:` | `0x10004415c` |
| `revealInFileList:` | `0x100044210` |
| `revealInFileTree:` | `0x10004425c` |
| `trashSelf:` | `0x1000442a8` |
| `showProperties:` | `0x1000442f8` |
| `saveAllDocuments:` | `0x100044384` |
| `shouldCloseWindowController:delegate:shouldCloseSelector:contextInfo:` | `0x100044384` |
| `respondToCanClose:delegate:selector:contextInfo:` | `0x1000445cc` |
| `close` | `0x1000445cc` |
| `observeValueForKeyPath:ofObject:change:context:` | `0x1000445cc` |
| `convertToTextBundle:` | `0x100044bb8` |
| `convertToSingleMarkdown:` | `0x100044cec` |
| `isTextBundle` | `0x100044e24` |
| `textBundleHasAssets` | `0x100044e70` |
| `writableTypesForSaveOperation:` | `0x100044f00` |
| `writableTypes` | `0x100044f00` |
| `fileNameExtensionForType:saveOperation:` | `0x100045034` |
| `documentState` | `0x100045034` |
| `content` | `0x100045404` |
| `setContent:` | `0x100045410` |
| `snap` | `0x100045420` |
| `setSnap:` | `0x10004542c` |
| `isOnBackup` | `0x10004542c` |
| `setIsOnBackup:` | `0x10004542c` |
| `activeWindow` | `0x100045464` |
| `.cxx_destruct` | `0x10004547c` |

### `DocumentController`  — superclass `NSDocumentController`

**ivars:** `_snaps` @8, `_menu2path` @16, `_name2menus` @24, `menuTagStart` @32, `disableAnimation` @40, `_recentFilesMenu` @48

**methods (34):**

| selector | addr |
|---|---|
| `init` | `0x100079750` |
| `awakeFromNib` | `0x1000797d4` |
| `maximumRecentDocumentCount` | `0x100079814` |
| `menuWillOpen:` | `0x100079814` |
| `reopenDocumentForURL:withContentsOfURL:display:completionHandler:` | `0x100079814` |
| `buildRecentFileMenuItem:withTag:` | `0x100079814` |
| `buildFullRecentMenuTitle:` | `0x100079f54` |
| `decideRecentMenuItemLabel:for:` | `0x100079f54` |
| `openFromPath:anchor:` | `0x100079f54` |
| `openRecentFileFrom:` | `0x10007a6a8` |
| `clearRecentFilesMenu:` | `0x10007a738` |
| `reopenClosedFilesMenu:` | `0x10007a96c` |
| `removeFolderFromRecent:showError:` | `0x10007a9b0` |
| `onOpenPinFolderFailed:with:` | `0x10007aa70` |
| `hanldeFileNotExistOnOpen:display:error:completionHandler:` | `0x10007aa70` |
| `doNormalOpenDocumentInNewWindowWithContentsOfURL:display:completionHandler:` | `0x10007aa70` |
| `openDocumentInNewWindowWithContentsOfURL:display:completionHandler:` | `0x10007aa70` |
| `openDocumentWithContentsOfURL:display:completionHandler:` | `0x10007aa70` |
| `open:under:completeHanler:` | `0x10007aa70` |
| `frozenSnap:` | `0x10007c1f4` |
| `validateSnap:forPath:` | `0x10007c1f4` |
| `recallSnap:` | `0x10007c1f4` |
| `documentPathList` | `0x10007c1f4` |
| `backupOpenedState` | `0x10007c8e8` |
| `saveAllDocuments:` | `0x10007c8e8` |
| `newDocument_:` | `0x10007cb14` |
| `newDocument:` | `0x10007cd8c` |
| `newWindow:` | `0x10007cda0` |
| `openUntitledDocumentAndDisplay:error:` | `0x10007cef0` |
| `disableAnimation` | `0x10007cef0` |
| `setDisableAnimation:` | `0x10007cef0` |
| `recentFilesMenu` | `0x10007cef0` |
| `setRecentFilesMenu:` | `0x10007cef0` |
| `.cxx_destruct` | `0x10007cf70` |

### `DocumentSnap`  — superclass `NSObject`

**ivars:** `fromSourceMode` @8, `useCRLF` @9, `finalNewline` @10, `isOutDated` @11, `fromPath` @16, `lastSync` @24, `nodeMap` @32, `undoRedo` @40, `timeStamp` @48, `content` @56, `srcContent` @64, `srcHist` @72, `cursorPos` @80, `scrollOffset` @88

**methods (32):**

| selector | addr |
|---|---|
| `+isSelectorExcludedFromWebScript:` | `0x1000650e8` |
| `+isKeyExcludedFromWebScript:` | `0x1000650e8` |
| `jsonObject` | `0x1000650e8` |
| `fromPath` | `0x100065618` |
| `setFromPath:` | `0x100065620` |
| `lastSync` | `0x10006562c` |
| `setLastSync:` | `0x100065634` |
| `nodeMap` | `0x100065640` |
| `setNodeMap:` | `0x100065648` |
| `undoRedo` | `0x100065654` |
| `setUndoRedo:` | `0x10006565c` |
| `timeStamp` | `0x100065668` |
| `setTimeStamp:` | `0x100065670` |
| `content` | `0x10006567c` |
| `setContent:` | `0x100065684` |
| `srcContent` | `0x100065690` |
| `setSrcContent:` | `0x100065698` |
| `srcHist` | `0x1000656a4` |
| `setSrcHist:` | `0x1000656ac` |
| `fromSourceMode` | `0x1000656ac` |
| `setFromSourceMode:` | `0x1000656ac` |
| `useCRLF` | `0x1000656ac` |
| `setUseCRLF:` | `0x1000656ac` |
| `finalNewline` | `0x1000656ac` |
| `setFinalNewline:` | `0x1000656ac` |
| `isOutDated` | `0x1000656ac` |
| `setIsOutDated:` | `0x1000656ac` |
| `cursorPos` | `0x100065708` |
| `setCursorPos:` | `0x100065710` |
| `scrollOffset` | `0x10006571c` |
| `setScrollOffset:` | `0x100065724` |
| `.cxx_destruct` | `0x100065730` |

### `DocumentPath`  — superclass `NSObject`

**ivars:** `path` @8, `mountFolder` @16, `tabbingId` @24, `content` @32, `windowId` @40, `instanceId` @48

**methods (16):**

| selector | addr |
|---|---|
| `initWithPath:andFolder:` | `0x10003a8fc` |
| `encodeWithCoder:` | `0x10003a9e8` |
| `initWithCoder:` | `0x10003aa98` |
| `path` | `0x10003ac5c` |
| `setPath:` | `0x10003ac64` |
| `mountFolder` | `0x10003ac70` |
| `setMountFolder:` | `0x10003ac78` |
| `tabbingId` | `0x10003ac84` |
| `setTabbingId:` | `0x10003ac8c` |
| `content` | `0x10003ac98` |
| `setContent:` | `0x10003aca0` |
| `windowId` | `0x10003acac` |
| `setWindowId:` | `0x10003acb4` |
| `instanceId` | `0x10003acc0` |
| `setInstanceId:` | `0x10003acc8` |
| `.cxx_destruct` | `0x10003acd4` |

### `TextBundleDocument`  — superclass `NSDocument`

**ivars:** `_oldUnused` @8, `documentFileWrapper` @16, `infoFileWrapper` @24, `info` @32, `textFileWrapper` @40, `assetFileWrapper` @48, `doc` @56, `_trashedFileWrapper` @64

**methods (26):**

| selector | addr |
|---|---|
| `initWithDocument:` | `0x100007028` |
| `searchForText:` | `0x100007028` |
| `readFromFileWrapper:ofType:error:` | `0x1000072ac` |
| `prepareAssetFolder` | `0x10000747c` |
| `prepareInfoFile` | `0x100007500` |
| `fileWrapperOfType:error:` | `0x100007620` |
| `addAsset:` | `0x1000078d0` |
| `asset:` | `0x100007a34` |
| `copyAllSroucesTo:` | `0x100007a34` |
| `recordUnusedAssets:` | `0x100007a34` |
| `removeUnusedAssets:` | `0x100007a34` |
| `documentFileWrapper` | `0x100007a34` |
| `setDocumentFileWrapper:` | `0x100008138` |
| `infoFileWrapper` | `0x100008138` |
| `setInfoFileWrapper:` | `0x10000815c` |
| `info` | `0x10000815c` |
| `setInfo:` | `0x100008180` |
| `textFileWrapper` | `0x100008180` |
| `setTextFileWrapper:` | `0x1000081a4` |
| `assetFileWrapper` | `0x1000081a4` |
| `setAssetFileWrapper:` | `0x1000081c8` |
| `doc` | `0x1000081c8` |
| `setDoc:` | `0x1000081ec` |
| `trashedFileWrapper` | `0x1000081ec` |
| `setTrashedFileWrapper:` | `0x100008210` |
| `.cxx_destruct` | `0x100008220` |

### `TyExport`  — superclass `NSObject`

**methods (8):**

| selector | addr |
|---|---|
| `+defaultOptionFor:` | `0x10002a640` |
| `+defaultCustomExport` | `0x10002a758` |
| `+loadExportItems` | `0x10002a758` |
| `+optionsForExport:` | `0x10002a758` |
| `+updateOption:withValue:for:` | `0x10002a758` |
| `+updateExportMenu` | `0x10002a758` |
| `+marginFor:in:` | `0x10002b028` |
| `+colorFromStr:` | `0x10002b028` |

### `TyFilesOp`  — superclass `NSObject`

**ivars:** `_hasUndo` @8, `undoFrom` @16, `undoTo` @24, `undoDesc` @32

**methods (14):**

| selector | addr |
|---|---|
| `+sharedInstance` | `0x100024f84` |
| `init` | `0x100025070` |
| `hasUndo:` | `0x1000250a8` |
| `registerUndoOperation:origin:desc:` | `0x100025190` |
| `tempUndoFolder` | `0x10002520c` |
| `performUndo` | `0x10002520c` |
| `clearUndo` | `0x100025574` |
| `undoFrom` | `0x100025580` |
| `setUndoFrom:` | `0x100025588` |
| `undoTo` | `0x100025594` |
| `setUndoTo:` | `0x10002559c` |
| `undoDesc` | `0x1000255a8` |
| `setUndoDesc:` | `0x1000255b0` |
| `.cxx_destruct` | `0x1000255bc` |

### `TyPDFEngine`  — superclass `NSObject`

**ivars:** `_headerPositionMap` @8, `_userAnchorMap` @16, `_webView` @24

**methods (19):**

| selector | addr |
|---|---|
| `initWithWebView:` | `0x100027d78` |
| `buildPDFContext:to:` | `0x100027de4` |
| `repairURLForPage:on:withPageNo:` | `0x100027de4` |
| `getInternalAnchorName:` | `0x1000283ac` |
| `redrawPDFContent:withOption:` | `0x1000283ac` |
| `drawText:on:onContext:` | `0x1000283ac` |
| `getBaseFont:` | `0x100028f60` |
| `getFont:From:` | `0x100028f60` |
| `fixFontFrom:To:` | `0x100028f60` |
| `buildOutlineWithObject:onPDF:` | `0x100028f60` |
| `createOutlineUnder:deeperThan:startFrom:endBeofre:fromValue:onPDF:` | `0x100028f60` |
| `addOutline:to:` | `0x1000297f8` |
| `repairPDFWith:orFile:to:withOption:callback:` | `0x1000297f8` |
| `hasValue:` | `0x100029d6c` |
| `ensureString:` | `0x100029dcc` |
| `addAttributesFrom:to:` | `0x100029dcc` |
| `webView` | `0x10002a27c` |
| `setWebView:` | `0x10002a290` |
| `.cxx_destruct` | `0x10002a2a0` |

### `PandocBridge`  — superclass `NSObject`

**ivars:** `initialized` @8, `_pandocPath` @16, `_importTask` @24, `_supportedImportFileTypes` @32, `_pandocVersion` @40, `_pandocImportAlert` @48

**methods (23):**

| selector | addr |
|---|---|
| `updatePandocPath:` | `0x100058444` |
| `importPanel` | `0x1000584a4` |
| `supportedImportFileTypes` | `0x100058530` |
| `prepPandocTask:` | `0x10005856c` |
| `runPandocWithArg:error:` | `0x100058644` |
| `runPandocWithArgAndReturnString:` | `0x100058750` |
| `detectPandocPath` | `0x100058750` |
| `pandocVersion` | `0x100058c70` |
| `customExport:cwd:onBefore:onAfter:` | `0x100058c70` |
| `runTask:input:onBefore:onAfter:` | `0x100058c70` |
| `export:to:optArgs:cwd:onBefore:onAfter:` | `0x100058c70` |
| `importFile:toDocument:onComplete:` | `0x100058c70` |
| `pandocImportAlert` | `0x10005a3a8` |
| `makePandocImportAlert` | `0x10005a410` |
| `importFile:toDocument:` | `0x10005a544` |
| `importFile:` | `0x10005a554` |
| `abortImportTask` | `0x10005a560` |
| `importTask` | `0x10005a5a4` |
| `validatePandocInstall` | `0x10005a5a4` |
| `openPandocInstallDoc:` | `0x10005a770` |
| `showRequirePandocPanel` | `0x10005a770` |
| `pandocPath` | `0x10005a770` |
| `.cxx_destruct` | `0x10005aaac` |

### `SpawnTask`  — superclass `NSObject`

**ivars:** `_pid` @8, `_cout_pipe` @12, `_cerr_pipe` @20, `_action` @32, `_launchQueue` @40, `_delegate` @48

**methods (11):**

| selector | addr |
|---|---|
| `init` | `0x1000696c0` |
| `launch:` | `0x1000696c0` |
| `stringFrom:` | `0x100069b24` |
| `onData:` | `0x100069bf4` |
| `onError:` | `0x100069c54` |
| `terminateAsync` | `0x100069cac` |
| `dealloc` | `0x100069cbc` |
| `doClear` | `0x100069d24` |
| `delegate` | `0x100069db8` |
| `setDelegate:` | `0x100069dcc` |
| `.cxx_destruct` | `0x100069ddc` |

### `FileChanges`  — superclass `NSObject`

**ivars:** `fileManager_` @8, `changes_` @16, `createdFolders_` @24, `isRenameValid` @32, `renameAfter` @40, `renameBefore` @48

**methods (13):**

| selector | addr |
|---|---|
| `start` | `0x100008648` |
| `add:forType:` | `0x100008648` |
| `processRename` | `0x100008648` |
| `toJSON` | `0x100008e28` |
| `toArray` | `0x100008e94` |
| `hasChanged` | `0x100008e94` |
| `renameAfter` | `0x100008ed8` |
| `setRenameAfter:` | `0x100008ee0` |
| `renameBefore` | `0x100008eec` |
| `setRenameBefore:` | `0x100008ef4` |
| `isRenameValid` | `0x100008ef4` |
| `setIsRenameValid:` | `0x100008ef4` |
| `.cxx_destruct` | `0x100008f14` |

### `FileCloseQueue`  — superclass `NSObject`

**methods (6):**

| selector | addr |
|---|---|
| `+sharedInstance` | `0x100008220` |
| `+close:and:and:and:` | `0x10000833c` |
| `+close:` | `0x10000839c` |
| `close:` | `0x1000083e4` |
| `close:and:and:and:` | `0x1000083e4` |
| `doClose:` | `0x1000085f8` |

### `ImportPanelAccessoryView`  — superclass `NSView`

**ivars:** `_labelArray` @8, `_fileTypesArray` @16, `_externArgArray` @24, `selectedIndex` @32, `pandoc` @40, `importPanel` @48, `_fileTypeCombo` @56

**methods (11):**

| selector | addr |
|---|---|
| `awakeFromNib` | `0x100024c88` |
| `comboBoxWillDismiss:` | `0x100024e6c` |
| `externArg` | `0x100024e6c` |
| `allowedTypeTypes` | `0x100024e6c` |
| `pandoc` | `0x100024f34` |
| `setPandoc:` | `0x100024f40` |
| `importPanel` | `0x100024f50` |
| `setImportPanel:` | `0x100024f5c` |
| `fileTypeCombo` | `0x100024f6c` |
| `setFileTypeCombo:` | `0x100024f78` |
| `.cxx_destruct` | `0x100024f84` |

### `PrintPanelAccessoryController`  — superclass `NSViewController`

**ivars:** `_printView` @8, `webView` @16, `printOp` @24, `updateCount` @32

**methods (16):**

| selector | addr |
|---|---|
| `initWithNibName:bundle:` | `0x10002df14` |
| `setRepresentedObject:` | `0x10002df64` |
| `splitPages` | `0x10002df9c` |
| `setSplitPages:` | `0x10002df9c` |
| `keyPathsForValuesAffectingPreview` | `0x10002e2a0` |
| `localizedSummaryItems` | `0x10002e2e0` |
| `genPrintView:withBackground:` | `0x10002e2e0` |
| `webView:didFinishLoadForFrame:` | `0x10002e7ec` |
| `webView:didCreateJavaScriptContext:forFrame:` | `0x10002e864` |
| `webView` | `0x10002e888` |
| `setWebView:` | `0x10002e894` |
| `printOp` | `0x10002e8a4` |
| `setPrintOp:` | `0x10002e8b0` |
| `updateCount` | `0x10002e8c0` |
| `setUpdateCount:` | `0x10002e8cc` |
| `.cxx_destruct` | `0x10002e8d8` |

### `YPObject`  — superclass `NSObject`

**ivars:** `rawData` @8, `dataLength` @16, `index` @24, `contents` @32, `pdfContents` @40, `value` @48, `firstNumber` @56, `secondNumber` @64, `references` @72, `stream` @80, `dictionary` @88

**methods (34):**

| selector | addr |
|---|---|
| `initWithData:first:second:` | `0x1000478b4` |
| `run` | `0x100047a88` |
| `checkNextStruct:` | `0x100047b48` |
| `checkDict:` | `0x100047b48` |
| `checkArray:` | `0x100047e64` |
| `checkBool:` | `0x100047e64` |
| `checkBinaryString:` | `0x100047e64` |
| `checkString:` | `0x100047e64` |
| `checkName:` | `0x100047e64` |
| `checkNum:` | `0x100047e64` |
| `objRef::` | `0x10004865c` |
| `checkStream:` | `0x10004865c` |
| `getStreamObject` | `0x100048968` |
| `getContents` | `0x100048970` |
| `getObjectForKeyInDict:` | `0x100048980` |
| `getObjectNumber` | `0x100048a38` |
| `getValueByName:` | `0x100048b1c` |
| `getUncompressedStreamContents` | `0x100048ba0` |
| `getUncompressedStreamContentsAsData` | `0x100048c2c` |
| `setStreamContentsWithData:` | `0x100048d30` |
| `createObjectDataBlock` | `0x100048d30` |
| `value` | `0x100048fbc` |
| `setValue:` | `0x100048fc4` |
| `firstNumber` | `0x100048fc4` |
| `setFirstNumber:` | `0x100048fc4` |
| `secondNumber` | `0x100048fc4` |
| `setSecondNumber:` | `0x100048fc4` |
| `references` | `0x100048ff0` |
| `setReferences:` | `0x100048ff8` |
| `stream` | `0x100049004` |
| `setStream:` | `0x10004900c` |
| `dictionary` | `0x100049018` |
| `setDictionary:` | `0x100049020` |
| `.cxx_destruct` | `0x10004902c` |

### `YPDocument`  — superclass `NSObject`

**ivars:** `_errorMessage` @8, `_version` @16, `objects` @24, `comments` @32, `docSize` @40, `modifiedPDFData` @48, `updateObjectQueue` @56, `lastTrailerOffset` @64

**methods (41):**

| selector | addr |
|---|---|
| `initWithData:` | `0x1000197b0` |
| `allObjects` | `0x100019948` |
| `version` | `0x100019950` |
| `errorMessage` | `0x100019958` |
| `parseData:` | `0x10001996c` |
| `handleBeginState:idx:` | `0x100019ae0` |
| `handleVersionState:idx:` | `0x100019ae0` |
| `handleSearchNextPDFStructureState:idx:` | `0x100019c74` |
| `handleNextPDFStructureState:idx:` | `0x100019cc4` |
| `handleInPDFCommentState:idx:` | `0x100019cc4` |
| `handleInPDFObjectState:idx:` | `0x100019cc4` |
| `handleInPDFXrefState:idx:` | `0x100019cc4` |
| `linkObjectsWithContents` | `0x100019cc4` |
| `getAllObjectsWithKey:` | `0x100019cc4` |
| `getAllObjectsWithKey:value:` | `0x100019cc4` |
| `getInfoForKey:` | `0x100019cc4` |
| `getInfoForKey:inObject:` | `0x100019cc4` |
| `getObjectNumberForKey:value:` | `0x100019cc4` |
| `isBinary` | `0x10001b0fc` |
| `getObjectsWithStreams` | `0x10001b0fc` |
| `getPDFInfo` | `0x10001b2a8` |
| `getPDFMetaData` | `0x10001b408` |
| `getDocumentCatalog` | `0x10001b408` |
| `getObjectByNumber:` | `0x10001b420` |
| `addObjectToUpdateQueue:` | `0x10001b47c` |
| `updateDocumentData` | `0x10001b47c` |
| `createTrailerBlock:previousTrailorOffset:` | `0x10001b47c` |
| `writeToFile` | `0x10001b870` |
| `objects` | `0x10001b870` |
| `setObjects:` | `0x10001b878` |
| `comments` | `0x10001b884` |
| `setComments:` | `0x10001b88c` |
| `docSize` | `0x10001b88c` |
| `setDocSize:` | `0x10001b88c` |
| `modifiedPDFData` | `0x10001b8a8` |
| `setModifiedPDFData:` | `0x10001b8b0` |
| `updateObjectQueue` | `0x10001b8bc` |
| `setUpdateObjectQueue:` | `0x10001b8c4` |
| `lastTrailerOffset` | `0x10001b8c4` |
| `setLastTrailerOffset:` | `0x10001b8c4` |
| `.cxx_destruct` | `0x10001b8e0` |

### `YPDictionary`  — superclass `NSObject`

**ivars:** `nsdict` @8

**methods (9):**

| selector | addr |
|---|---|
| `initWithDictionary:` | `0x10000cdb8` |
| `objectForKey:` | `0x10000ce4c` |
| `setObject:forKey:` | `0x10000ce54` |
| `removeObjectForKey:` | `0x10000ce5c` |
| `description` | `0x10000ce64` |
| `stringValue` | `0x10000ce64` |
| `nsdict` | `0x10000d08c` |
| `setNsdict:` | `0x10000d094` |
| `.cxx_destruct` | `0x10000d098` |

### `YPNumber`  — superclass `NSObject`

**ivars:** `real` @8, `intValue` @12, `realValue` @16

**methods (9):**

| selector | addr |
|---|---|
| `initWithInt:` | `0x100035830` |
| `initWithReal:` | `0x100035830` |
| `description` | `0x100035b18` |
| `real` | `0x100035b18` |
| `setReal:` | `0x100035b18` |
| `intValue` | `0x100035b18` |
| `setIntValue:` | `0x100035b18` |
| `realValue` | `0x100035b18` |
| `setRealValue:` | `0x100035bac` |

### `YPBool`  — superclass `NSObject`

**ivars:** `value` @8

**methods (2):**

| selector | addr |
|---|---|
| `value` | `0x100061a5c` |
| `setValue:` | `0x100061a5c` |

### `YPAttribute`  — superclass `NSObject`

**ivars:** `attributeAsString` @8, `attributeType` @16

**methods (8):**

| selector | addr |
|---|---|
| `initWithString:` | `0x10002dbec` |
| `determineAttributeType:` | `0x10002dc98` |
| `isObjectReference:` | `0x10002ddbc` |
| `attributeAsString` | `0x10002deb8` |
| `setAttributeAsString:` | `0x10002dec0` |
| `attributeType` | `0x10002decc` |
| `setAttributeType:` | `0x10002ded4` |
| `.cxx_destruct` | `0x10002dee0` |

### `YPObjectReference`  — superclass `NSObject`

**ivars:** `firstNumber` @8, `secondNumber` @16, `link` @24

**methods (7):**

| selector | addr |
|---|---|
| `initWithNum::` | `0x100047484` |
| `initWithReferenceString:` | `0x10004752c` |
| `description` | `0x1000476a0` |
| `getReferenceNumber` | `0x1000477ac` |
| `link` | `0x10004788c` |
| `setLink:` | `0x100047894` |
| `.cxx_destruct` | `0x100047898` |

### `YPObjectStream`  — superclass `NSObject`

**ivars:** `_rawData` @8

**methods (9):**

| selector | addr |
|---|---|
| `initWithData:` | `0x10005bd24` |
| `initWithData:andFilter:` | `0x10005bdb0` |
| `getRawData` | `0x10005be84` |
| `length` | `0x10005be8c` |
| `getDecompressedData:` | `0x10005be98` |
| `getDecompressedDataAsString:` | `0x10005bf0c` |
| `rawData` | `0x10005bf90` |
| `setRawData:` | `0x10005bf98` |
| `.cxx_destruct` | `0x10005bf9c` |

### `YPPages`  — superclass `NSObject`

**ivars:** `document` @8, `pageInfoObjectNum` @16

**methods (8):**

| selector | addr |
|---|---|
| `initWithDocument:` | `0x10004e2b4` |
| `getPageObjectNum` | `0x10004e328` |
| `getPageCount` | `0x10004e3a4` |
| `getPagesTree` | `0x10004e3f4` |
| `getPageNumber:` | `0x10004e420` |
| `pageInfoObjectNum` | `0x10004e484` |
| `setPageInfoObjectNum:` | `0x10004e48c` |
| `.cxx_destruct` | `0x10004e498` |

### `YPXref`  — superclass `NSObject`

**ivars:** `objectEntries` @8

**methods (6):**

| selector | addr |
|---|---|
| `init` | `0x100005554` |
| `stringValue` | `0x100005554` |
| `addObjectEntry:generation:deleted:` | `0x100005554` |
| `objectEntries` | `0x1000058ec` |
| `setObjectEntries:` | `0x1000058f4` |
| `.cxx_destruct` | `0x1000058f8` |


## Application / lifecycle / misc

### `TyApplication`  — superclass `NSApplication`

**methods (1):**

| selector | addr |
|---|---|
| `terminate:` | `0x10000d86c` |

### `TyApplicationDelegate`  — superclass `NSObject`

**ivars:** `_menuObserver` @8, `_themeFolder` @16, `_speechSynthesizer` @24, `_preferences` @32, `_tabbingStatus` @40, `_allThemes` @48, `appStarted` @56, `inBatchClosing` @57, `inRestoreWindows` @58, `inReopenOnStart` @59, `bgColor` @64, `instanceId` @72, `lastExport` @80, `_exportMenuItem` @88, `_smartyPantsMenuItem` @96, `_allowMagnification` @104, `_importImageMenuItem` @112, `_sourceCodeMenuItem` @120, `_levelUpItem` @128, `_levelDownItem` @136, `_clearFormatItem` @144, `_welcomePanelItem` @152, `_licensePanelItem` @160, `_pandoc` @168

**methods (91):**

| selector | addr |
|---|---|
| `allThemes` | `0x100035bac` |
| `applicationWillFinishLaunching:` | `0x100035bc0` |
| `prepFirstLaunch` | `0x100035e2c` |
| `applicationDidFinishLaunching:` | `0x100035e9c` |
| `checkFileAccess` | `0x100035e9c` |
| `prepImageMenu` | `0x100036148` |
| `prepSentry` | `0x100036190` |
| `normalOpenOnStart` | `0x10003627c` |
| `windowFromId:` | `0x10003627c` |
| `reopenClosedFile:` | `0x10003627c` |
| `applicationShouldOpenUntitledFile:` | `0x100036f40` |
| `applicationShouldTerminateAfterLastWindowClosed:` | `0x100036fec` |
| `openDocument:` | `0x10003703c` |
| `updateMenu` | `0x1000373d8` |
| `menuWillOpen:` | `0x1000374c0` |
| `menuDidClose:` | `0x100037558` |
| `import:` | `0x100037590` |
| `showWhatsNew:` | `0x100037674` |
| `showHelp:` | `0x1000376e4` |
| `showHelpForLineBreak:` | `0x100037a1c` |
| `showHelpForImages:` | `0x100037a84` |
| `readTheme` | `0x100037a84` |
| `resetBackgroundColorIfNeeded` | `0x100037f44` |
| `findThemeFolder` | `0x100037f44` |
| `applicationWillTerminate:` | `0x100037f44` |
| `execOnEachWindow:` | `0x1000384ec` |
| `doSetTheme:` | `0x1000384ec` |
| `setTheme:` | `0x1000384ec` |
| `mayStartBatchClosing` | `0x100038ab4` |
| `setEnableSmartQuote:onStart:` | `0x100038ab4` |
| `setEnableSmartDash:onStart:` | `0x100038ab4` |
| `setConvertOnRendering:onStart:` | `0x100038ab4` |
| `setRemapPunctuation:onStart:` | `0x100038ab4` |
| `applicationDockMenu:` | `0x1000394a0` |
| `newDocument:` | `0x1000395b0` |
| `preference` | `0x10003962c` |
| `showWelcome:` | `0x100039698` |
| `showLicense:` | `0x1000396d0` |
| `showPreferences:` | `0x10003970c` |
| `openPreferenceForSmartPunctuation:` | `0x100039758` |
| `openPreferenceForImages:` | `0x100039764` |
| `showPreferenceAndHighlight:` | `0x100039774` |
| `openPreferenceForPandoc:` | `0x1000397c4` |
| `openPreferenceForExport:` | `0x1000397fc` |
| `toggleAllowMagnification:` | `0x1000397fc` |
| `setupProxy` | `0x100039a3c` |
| `speechSynthesizer` | `0x100039d2c` |
| `setTabBarForceVisisble:for:` | `0x100039d78` |
| `isTabBarForceVisisbleFor:` | `0x100039de8` |
| `+keyboardLayout` | `0x100039de8` |
| `updateShortcutBaseOnKeyboardLayout` | `0x100039e68` |
| `opSelectAll:` | `0x100039e68` |
| `opUndo:` | `0x100039e68` |
| `opRedo:` | `0x100039e68` |
| `appStarted` | `0x100039e68` |
| `setAppStarted:` | `0x100039e68` |
| `bgColor` | `0x10003a150` |
| `setBgColor:` | `0x10003a150` |
| `inBatchClosing` | `0x10003a150` |
| `setInBatchClosing:` | `0x10003a150` |
| `inRestoreWindows` | `0x10003a150` |
| `setInRestoreWindows:` | `0x10003a150` |
| `inReopenOnStart` | `0x10003a150` |
| `setInReopenOnStart:` | `0x10003a150` |
| `instanceId` | `0x10003a19c` |
| `setInstanceId:` | `0x10003a1a4` |
| `lastExport` | `0x10003a1b0` |
| `setLastExport:` | `0x10003a1b8` |
| `exportMenuItem` | `0x10003a1c4` |
| `setExportMenuItem:` | `0x10003a1cc` |
| `smartyPantsMenuItem` | `0x10003a1d8` |
| `setSmartyPantsMenuItem:` | `0x10003a1e0` |
| `allowMagnification` | `0x10003a1ec` |
| `setAllowMagnification:` | `0x10003a1f4` |
| `importImageMenuItem` | `0x10003a200` |
| `setImportImageMenuItem:` | `0x10003a208` |
| `sourceCodeMenuItem` | `0x10003a214` |
| `setSourceCodeMenuItem:` | `0x10003a21c` |
| `levelUpItem` | `0x10003a228` |
| `setLevelUpItem:` | `0x10003a230` |
| `levelDownItem` | `0x10003a23c` |
| `setLevelDownItem:` | `0x10003a244` |
| `clearFormatItem` | `0x10003a250` |
| `setClearFormatItem:` | `0x10003a258` |
| `welcomePanelItem` | `0x10003a264` |
| `setWelcomePanelItem:` | `0x10003a26c` |
| `licensePanelItem` | `0x10003a278` |
| `setLicensePanelItem:` | `0x10003a280` |
| `pandoc` | `0x10003a28c` |
| `setPandoc:` | `0x10003a294` |
| `.cxx_destruct` | `0x10003a2a0` |

### `Updater`  — superclass `NSObject`

**methods (5):**

| selector | addr |
|---|---|
| `+sharedInstance` | `0x100003a98` |
| `updater:didFindValidUpdate:` | `0x100003b48` |
| `feedURLStringForUpdater:` | `0x100003bc8` |
| `initUpdaterPolicy` | `0x100003bc8` |
| `updaterDidRelaunchApplication:` | `0x100003c9c` |

### `LicenseManager`  — superclass `NSObject`

**ivars:** `_licenseDict` @8, `_installDate` @16, `_hasLicense` @24, `_fingerPrint` @32, `_lastOpened` @40, `_appStarted` @48

**methods (45):**

| selector | addr |
|---|---|
| `+sharedInstance` | `0x100069ddc` |
| `init` | `0x100069ddc` |
| `hasLicense` | `0x100069fc0` |
| `cannotContonueUse:` | `0x100069fd4` |
| `shouldPreventLicensePanelShow` | `0x100069fd4` |
| `start` | `0x10006a1b4` |
| `showTrailEnd` | `0x10006a278` |
| `recordFilePathOld` | `0x10006a39c` |
| `recordFilePathNew` | `0x10006a4b4` |
| `calcInstallDateFromOldConfig` | `0x10006a4b4` |
| `ensureInstallDate` | `0x10006a780` |
| `validateDevTrailEnd` | `0x10006a8cc` |
| `sendPost:data:host:callback:` | `0x10006a8cc` |
| `version` | `0x10006af04` |
| `deviceLabel` | `0x10006af90` |
| `+rawMachineId` | `0x10006b02c` |
| `fingerPrintOld` | `0x10006b0cc` |
| `fingerPrintNew` | `0x10006b0e4` |
| `validateEmail:` | `0x10006b1ec` |
| `testRegexpFor:with:` | `0x10006b200` |
| `replace:with:in:` | `0x10006b2a8` |
| `genCheckSum:` | `0x10006b2a8` |
| `quickValidateLicense:` | `0x10006b2a8` |
| `readLicenseInfo` | `0x10006b6ec` |
| `_readLicenseInfo:` | `0x10006b928` |
| `unfillLicense` | `0x10006ba00` |
| `postNotification` | `0x10006ba88` |
| `writeLicenseInfo` | `0x10006bb98` |
| `offlineActivationMachineCode` | `0x10006bc34` |
| `offlineActivation:callback:` | `0x10006bd90` |
| `writeLicenseInfoOld` | `0x10006bf00` |
| `verifySig:` | `0x10006bf00` |
| `writeLicenseInfo:with:from:` | `0x10006c2d0` |
| `daysFrom:To:` | `0x10006c3d4` |
| `dayRemains` | `0x10006c474` |
| `dayRemainsFrom:` | `0x10006c488` |
| `getLicensePanelUrlParams:` | `0x10006c488` |
| `renew` | `0x10006c488` |
| `deactivate:` | `0x10006c488` |
| `activate:with:callback:` | `0x10006d280` |
| `activate:with:force:callback:` | `0x10006d280` |
| `showWelcome` | `0x10006d280` |
| `showLicenseIfNeeded` | `0x10006db7c` |
| `showLicense:` | `0x10006db7c` |
| `.cxx_destruct` | `0x10006dd68` |

### `Crypto`  — superclass `NSObject`

**methods (5):**

| selector | addr |
|---|---|
| `+rawHash:` | `0x10001e2a8` |
| `+hash:` | `0x10001e358` |
| `+verify:with:` | `0x10001e358` |
| `+encryptAES:` | `0x10001e358` |
| `+decryptAES:` | `0x10001e358` |

### `Notifier`  — superclass `NSObject`

**ivars:** `paths` @8, `stream` @16, `context` @24, `_path` @64

**methods (8):**

| selector | addr |
|---|---|
| `+notifierWithCallback:path:andInfo:` | `0x1000352b4` |
| `initWithCallback:path:andInfo:` | `0x1000352b4` |
| `dealloc` | `0x1000354b8` |
| `start` | `0x100035514` |
| `stop` | `0x10003551c` |
| `path` | `0x10003552c` |
| `setPath:` | `0x10003552c` |
| `.cxx_destruct` | `0x10003553c` |

### `EnvUtils`  — superclass `NSObject`

**methods (1):**

| selector | addr |
|---|---|
| `+addEnv:` | `0x10003ad38` |

### `Utils`  — superclass `NSObject`

**methods (12):**

| selector | addr |
|---|---|
| `titleBarHeight:` | `0x100024120` |
| `pathForResource:` | `0x100024120` |
| `+sharedInstance` | `0x1000242b8` |
| `+allocWithZone:` | `0x100024334` |
| `copyWithZone:` | `0x1000243d4` |
| `+wrapEval:` | `0x1000243e0` |
| `+objToJsonString:` | `0x1000243e0` |
| `+jsonStringToObject:` | `0x100024708` |
| `+nullash:` | `0x1000247f8` |
| `+isNullOrEmpty:` | `0x100024868` |
| `+wrapNull:` | `0x1000248c8` |
| `+unwrapNull:` | `0x100024930` |

### `StringUtils`  — superclass `NSObject`

**methods (2):**

| selector | addr |
|---|---|
| `+compareVersion:toVersion:` | `0x100034f20` |
| `+ensureString:` | `0x100035200` |

### `TyporaUtils`  — superclass `NSObject`

**methods (11):**

| selector | addr |
|---|---|
| `+initSettings` | `0x10002ee28` |
| `+webviewVersionChanged` | `0x10002f770` |
| `+removeCacheFolder` | `0x10002f87c` |
| `+setupFirstTime` | `0x10002f98c` |
| `+addDict` | `0x10002fb18` |
| `+appendToFile:withContent:` | `0x10002fc3c` |
| `+createWhenNonExist:error:` | `0x10002fd60` |
| `+mergeContentsOfPath:intoPath:error:` | `0x10002fd60` |
| `+getThemeFolder` | `0x10002fd60` |
| `+initThemes:doBackup:` | `0x10002fd60` |
| `+isARMCPU` | `0x1000308c8` |

### `TyAssertFailureHandler`  — superclass `NSAssertionHandler`

**methods (1):**

| selector | addr |
|---|---|
| `handleFailureInMethod:object:file:lineNumber:description:` | `0x100069478` |

### `IPicBridge`  — superclass `NSObject`

**ivars:** `_isAborted` @8, `errorCount` @12, `successCount` @16, `errorMessage` @24, `updateMap` @32, `_uploadPanel` @40, `_task` @48, `_window` @56

**methods (23):**

| selector | addr |
|---|---|
| `showUploadingPanel` | `0x1000159d8` |
| `abortUploadAllImageTask:` | `0x100015ac0` |
| `refreshMenu` | `0x100015ac0` |
| `showDownloadPanelWithTitle:` | `0x100015bf8` |
| `validateIpic` | `0x100015d98` |
| `+quickValidateIPic` | `0x100015fa8` |
| `initPanel` | `0x10001602c` |
| `closeUploadPanel` | `0x1000160e4` |
| `doUpdateAllImages:using:onProgress:onComplete:` | `0x1000160e4` |
| `doUpdateAllImagesByIPic:onProgress:onComplete:` | `0x1000160e4` |
| `doUploadAllImages:using:` | `0x1000160e4` |
| `genAlertBeforeUploadAll` | `0x100017344` |
| `showNeedEnableThisFeatureAlert` | `0x100017344` |
| `toggleCopyImageToFolder` | `0x100017344` |
| `toggleCopyImageToiPic` | `0x100017d90` |
| `toggleSetImageRootPath` | `0x100017fcc` |
| `+buildSingleCommandForUpload:sources:` | `0x100017fcc` |
| `+doUpload:using:callback:` | `0x100017fcc` |
| `+doUploadUsingPicgoAfterLaunch:callback:isRetry:` | `0x100017fcc` |
| `+doUploadUsingPicgoLike:images:callback:` | `0x100017fcc` |
| `window` | `0x100019164` |
| `setWindow:` | `0x100019178` |
| `.cxx_destruct` | `0x100019188` |

### `iPicImage`  — superclass `NSObject`

**ivars:** `id` @8, `imageFilePath` @16, `imageData` @24, `version` @32, `json` @40, `_handler` @48

**methods (17):**

| selector | addr |
|---|---|
| `initWithPath:` | `0x10002e9cc` |
| `initWithData:` | `0x10002ea88` |
| `encodeWithCoder:` | `0x10002eb40` |
| `initWithCoder:` | `0x10002ec54` |
| `id` | `0x10002edb8` |
| `setId:` | `0x10002edc0` |
| `imageFilePath` | `0x10002edcc` |
| `setImageFilePath:` | `0x10002edd4` |
| `imageData` | `0x10002ede0` |
| `setImageData:` | `0x10002ede8` |
| `version` | `0x10002ede8` |
| `setVersion:` | `0x10002ede8` |
| `json` | `0x10002ee04` |
| `setJson:` | `0x10002ee0c` |
| `handler` | `0x10002ee1c` |
| `setHandler:` | `0x10002ee1c` |
| `.cxx_destruct` | `0x10002ee28` |

### `iPicUploader`  — superclass `NSObject`

**ivars:** `version` @8, `versionIniPic` @16, `pendingImages` @24, `pendingImagesLocker` @32, `uploadTimeoutSeconds` @40, `requestVersionTimeoutSeconds` @48, `iPicPasteboard` @56

**methods (13):**

| selector | addr |
|---|---|
| `+sharedInstance` | `0x10005bf9c` |
| `init` | `0x10005c010` |
| `validate` | `0x10005c0d0` |
| `requestiPicUploaderVersionIniPic` | `0x10005c11c` |
| `uploadImageWithImage:handler:` | `0x10005c130` |
| `uploadImageWithImageFilePath:handler:` | `0x10005c1e4` |
| `doUpload:with:` | `0x10005c1e4` |
| `doUpload:with:for:` | `0x10005c1e4` |
| `uploadPendingImages` | `0x10005c654` |
| `finishUpload:error:` | `0x10005c6f0` |
| `finishUploadImage:` | `0x10005c6f0` |
| `dealWithUploadResult:` | `0x10005c90c` |
| `.cxx_destruct` | `0x10005c99c` |

### `iPicUploadHelper`  — superclass `NSObject`

**methods (7):**

| selector | addr |
|---|---|
| `+ismacOSCompatible` | `0x100068790` |
| `+isiPicRunning` | `0x1000687d0` |
| `+launchiPic` | `0x100068828` |
| `+generateiPicImage:error:` | `0x100068828` |
| `+generateiPicImageWithImage:error:` | `0x100068aec` |
| `+imageDataOf:for:` | `0x100068b64` |
| `+delay:then:` | `0x100068c14` |

### `iPicUploadResult`  — superclass `NSObject`

**ivars:** `id` @8, `imageLink` @16, `error` @24, `version` @32, `json` @40

**methods (14):**

| selector | addr |
|---|---|
| `init:with:` | `0x100005198` |
| `encodeWithCoder:` | `0x100005230` |
| `initWithCoder:` | `0x100005344` |
| `id` | `0x1000054a8` |
| `setId:` | `0x1000054b0` |
| `imageLink` | `0x1000054bc` |
| `setImageLink:` | `0x1000054c4` |
| `error` | `0x1000054d0` |
| `setError:` | `0x1000054d8` |
| `version` | `0x1000054d8` |
| `setVersion:` | `0x1000054d8` |
| `json` | `0x1000054f4` |
| `setJson:` | `0x1000054fc` |
| `.cxx_destruct` | `0x100005508` |

### `iPicUploadError`  — superclass `NSObject`

**methods (10):**

| selector | addr |
|---|---|
| `+create:with:` | `0x10002b290` |
| `+Unknown` | `0x10002b360` |
| `+iPicNotInstalled` | `0x10002b370` |
| `+iPicIncompatible` | `0x10002b380` |
| `+macOSIncompatible` | `0x10002b390` |
| `+FileInaccessable` | `0x10002b3a0` |
| `+InvalidImageFile` | `0x10002b3b0` |
| `+InvalidImageHost` | `0x10002b3c0` |
| `+FailedToUpload` | `0x10002b3d0` |
| `+TimeOut` | `0x10002b3e0` |

### `iPicPasteboardHelper`  — superclass `NSObject`

**ivars:** `pasteboard` @8, `pasteboardObservingTimer` @16, `pasteboardObservingTimerInterval` @24, `pasteboardChangedCount` @32, `delegate` @40

**methods (13):**

| selector | addr |
|---|---|
| `+sharedInstance` | `0x100046d40` |
| `init` | `0x100046e38` |
| `startObserving` | `0x100046eb0` |
| `stopObserving` | `0x100046fa4` |
| `clearPasteboardContents` | `0x100046fcc` |
| `parseiPicImageToPasteboardItem:` | `0x100046fdc` |
| `writeiPicImage:` | `0x100047088` |
| `writeiPicUploaderVersionRequest` | `0x100047160` |
| `parseUploadResult:` | `0x100047160` |
| `parseiPicUploaderVersionResult:` | `0x1000473e4` |
| `delegate` | `0x10004742c` |
| `setDelegate:` | `0x100047434` |
| `.cxx_destruct` | `0x100047440` |

### `HoldableButton`  — superclass `NSButton`

**methods (3):**

| selector | addr |
|---|---|
| `touchesBeganWithEvent:` | `0x100030968` |
| `touchesEndedWithEvent:` | `0x100030a18` |
| `touchesCancelledWithEvent:` | `0x100030a34` |

### `IconButton`  — superclass `NSButton`

**ivars:** `rightClickAction` @8, `rightClickDelegate` @16

**methods (6):**

| selector | addr |
|---|---|
| `rightMouseUp:` | `0x1000694b0` |
| `rightClickAction` | `0x1000694b0` |
| `setRightClickAction:` | `0x1000694b0` |
| `rightClickDelegate` | `0x100069544` |
| `setRightClickDelegate:` | `0x100069550` |
| `.cxx_destruct` | `0x10006955c` |

### `TTColorView`  — superclass `NSView`

**ivars:** `trackingArea` @8, `selfWindow` @16, `_backgroundColor` @24

**methods (12):**

| selector | addr |
|---|---|
| `setBackgroundColor:` | `0x10003a398` |
| `drawRect:` | `0x10003a398` |
| `updateTrackingAreas` | `0x10003a65c` |
| `hideTitleBarBurron` | `0x10003a6dc` |
| `mouseExited:` | `0x10003a764` |
| `mouseEntered:` | `0x10003a7a8` |
| `trackingArea` | `0x10003a848` |
| `setTrackingArea:` | `0x10003a854` |
| `selfWindow` | `0x10003a868` |
| `setSelfWindow:` | `0x10003a884` |
| `backgroundColor` | `0x10003a898` |
| `.cxx_destruct` | `0x10003a8a4` |

### `TyButtonTextTopCell`  — superclass `NSButtonCell`

**methods (2):**

| selector | addr |
|---|---|
| `titleRectForBounds:` | `0x10000a8a4` |
| `imageRectForBounds:` | `0x10000a980` |

### `TyHorizontalLineButton`  — superclass `NSButtonCell`

**methods (2):**

| selector | addr |
|---|---|
| `initTextCell:` | `0x1000650e8` |
| `drawTitle:withFrame:inView:` | `0x1000650e8` |

### `TyMoveToLibraryFileManagerDelegate`  — superclass `NSObject`

**ivars:** `_window` @8, `forceContinue` @16, `forceSkip` @17

**methods (4):**

| selector | addr |
|---|---|
| `initWithWindow:` | `0x100024984` |
| `fileManager:shouldMoveItemAtPath:toPath:` | `0x100024984` |
| `fileManager:shouldProceedAfterError:movingItemAtPath:toPath:` | `0x100024984` |
| `.cxx_destruct` | `0x100024c6c` |

### `WordCountButton`  — superclass `NSButton`

**ivars:** `_hideImage` @8, `_trackingArea` @16, `_menu` @24, `_selectedIndex` @32, `delegate` @40

**methods (19):**

| selector | addr |
|---|---|
| `initWithFrame:` | `0x100054060` |
| `menuDidClose:` | `0x1000540f0` |
| `initStyle` | `0x10005412c` |
| `showMenu:` | `0x100054224` |
| `selectItemAtIndex:` | `0x100054260` |
| `itemAtIndex:` | `0x1000542d4` |
| `menu` | `0x1000542e4` |
| `selectedItem` | `0x1000542f8` |
| `setArrowHidden:` | `0x10005437c` |
| `intrinsicContentSize` | `0x10005437c` |
| `setTitle:` | `0x100054620` |
| `imagePosition` | `0x10005466c` |
| `mouseEntered:` | `0x1000546d8` |
| `setImagePosition:` | `0x10005472c` |
| `mouseExited:` | `0x100054798` |
| `updateTrackingAreas` | `0x100054834` |
| `delegate` | `0x1000548e8` |
| `setDelegate:` | `0x100054904` |
| `.cxx_destruct` | `0x100054914` |

### `WordCountPopover`  — superclass `NSPopover`

**ivars:** `_wordCountField` @8, `_charCountField` @16, `_timeCountField` @24, `_lineCountField` @32, `_wordCountFieldInSelection` @40, `_charCountFieldInSelection` @48

**methods (18):**

| selector | addr |
|---|---|
| `setWordCount:` | `0x100019420` |
| `setLineCount:` | `0x100019490` |
| `setCharCount:` | `0x100019500` |
| `setTimeCount:` | `0x100019570` |
| `setWordCountInSelection:` | `0x10001960c` |
| `setCharCountInSelection:` | `0x10001967c` |
| `wordCountField` | `0x10001967c` |
| `setWordCountField:` | `0x10001967c` |
| `charCountField` | `0x10001967c` |
| `setCharCountField:` | `0x10001967c` |
| `timeCountField` | `0x10001967c` |
| `setTimeCountField:` | `0x10001967c` |
| `lineCountField` | `0x10001967c` |
| `setLineCountField:` | `0x10001967c` |
| `wordCountFieldInSelection` | `0x10001967c` |
| `setWordCountFieldInSelection:` | `0x10001967c` |
| `charCountFieldInSelection` | `0x10001967c` |
| `setCharCountFieldInSelection:` | `0x10001967c` |

### `TyTouchBar`  — superclass `NSObject`

**ivars:** `_blockStyle` @8, `_listType` @16, `_underQuote` @24, `_headerButtons` @32, `_paragraphButton` @40, `_blockquoteButton` @48, `_tableButton` @56, `_fencesButton` @64, `_mathBlockButton` @72, `_defLinkButton` @80, `_defFootnoteButton` @88, `_metaBlockButton` @96, `_tocBlockButton` @104, `_hrButton` @112, `_allBlockButtons` @120, `_blockGroup` @128, `_listPopover` @136, `_defaultButtonFont` @144, `_cancelButton` @152, `_labelMap` @160, `_blockScrollView` @168, `_controller` @176, `_paragraphPopover` @184, `_inlineSegment` @192, `_imagePopover` @200, `_listSegment` @208, `_clearBlockButton` @216, `_addTabButton` @224, `_exitSourceModeButton` @232, `_toggleSourceModeButton` @240, `_toggleOutlineButton` @248, `_fencesTouchBar` @256, `_jumpFencesLocationButton` @264, `_rawBlockTouchBar` @272, `_tableTouchBar` @280, `_insertTableTouchBar` @288, `_findReplaceTouchBar` @296, `_blockTouchBar` @304, `_blockPopoverTouchBar` @312, `_listIndentTouchBar` @320, `_deleteTableTouchBar` @328, `_listTypeTouchBar` @336, `_defTouchBar` @344, `_selectableBlockTouchBar` @352, `_dialogTouchBar` @360, `_jumpToDefButton` @368, `_jumpToContentButton` @376, `_moveTablePopover` @384, `_addTableRowButton` @392, `_addTableColButton` @400, `_deleteTableRowButton` @408, `_deleteTableColButton` @416, `_deleteTableButton` @424, `_tableRowCountSegement` @432, `_tableColumnCountSegement` @440, `_findReplaceGoNextSegment` @448, `_findReplaceModeSegment` @456

**methods (121):**

| selector | addr |
|---|---|
| `awakeFromNib` | `0x100030a9c` |
| `findReplaceGoNextSegmentAction:` | `0x100030d4c` |
| `findReplaceModeSegmentAction:` | `0x100030de0` |
| `updateFindReplaceModeWithCaseSensive:andWholeWord:` | `0x100030e70` |
| `prepTableFunction` | `0x100030e70` |
| `setWidth:forItem:` | `0x100030e70` |
| `updateInsertTableTouchBarWithRowCount:andColCount:` | `0x100030e70` |
| `onTableRowColumnNumberChange:` | `0x100031550` |
| `createBlockStyleButton:width:from:` | `0x1000316bc` |
| `createBlockStyleButton:image:width:from:` | `0x1000316d0` |
| `createBlockStyleButton:image:under:width:constraint:layoutFormat:parentSize:margin:` | `0x1000316d0` |
| `updateBlockStyleButtonState:` | `0x1000316d0` |
| `showInsertTableTouchBar:` | `0x100031d60` |
| `showFindReplaceTouchBar:` | `0x100031dfc` |
| `showDialogTouchBar:` | `0x100031e70` |
| `changeStyleAction:` | `0x100031ee8` |
| `onDialogCancel:` | `0x100031f9c` |
| `onDialogOK:` | `0x100031fd4` |
| `deleteImage:` | `0x100032010` |
| `moveToAlt:` | `0x100032084` |
| `moveToSrc:` | `0x1000320bc` |
| `moveRowUp:` | `0x1000320f4` |
| `moveRowDown:` | `0x10003212c` |
| `moveColLeft:` | `0x100032164` |
| `moveColRight:` | `0x10003219c` |
| `insertParagraphAfter:` | `0x1000321d4` |
| `changeInlineAction:` | `0x1000321d4` |
| `decorateBlockButton:of:` | `0x1000321d4` |
| `prepBlockStylePopover` | `0x1000321d4` |
| `genBlockScrollView` | `0x1000321d4` |
| `updateListType:` | `0x1000330a0` |
| `tryGetNSString:` | `0x1000331bc` |
| `setBlockStyle:` | `0x1000331bc` |
| `setFencesOnSetLang:` | `0x100033478` |
| `toggleFencesLocation:` | `0x1000334c4` |
| `jumpDefComponent:` | `0x100033504` |
| `finishRawBlockEdit:` | `0x1000335c0` |
| `decorateBlockGroup` | `0x1000335f8` |
| `deleteBlock:` | `0x100033818` |
| `decorateListPopover` | `0x100033858` |
| `setInlineEnabled:` | `0x100033b24` |
| `setState:forInline:` | `0x100033bbc` |
| `changeListAction:` | `0x100033d68` |
| `indentList:` | `0x100033e60` |
| `outdentList:` | `0x100033e98` |
| `forceRefreshTouchBar` | `0x100033ed4` |
| `getTouchBarItems` | `0x100033f88` |
| `touchBar:makeItemForIdentifier:` | `0x1000340b4` |
| `controller` | `0x1000346f4` |
| `setController:` | `0x1000346fc` |
| `paragraphPopover` | `0x100034708` |
| `setParagraphPopover:` | `0x100034710` |
| `inlineSegment` | `0x10003471c` |
| `setInlineSegment:` | `0x100034724` |
| `imagePopover` | `0x100034730` |
| `setImagePopover:` | `0x100034738` |
| `listSegment` | `0x100034744` |
| `setListSegment:` | `0x10003474c` |
| `clearBlockButton` | `0x100034758` |
| `setClearBlockButton:` | `0x100034760` |
| `addTabButton` | `0x10003476c` |
| `setAddTabButton:` | `0x100034774` |
| `exitSourceModeButton` | `0x100034780` |
| `setExitSourceModeButton:` | `0x100034788` |
| `toggleSourceModeButton` | `0x100034794` |
| `setToggleSourceModeButton:` | `0x10003479c` |
| `toggleOutlineButton` | `0x1000347a8` |
| `setToggleOutlineButton:` | `0x1000347b0` |
| `fencesTouchBar` | `0x1000347bc` |
| `setFencesTouchBar:` | `0x1000347c4` |
| `jumpFencesLocationButton` | `0x1000347d0` |
| `setJumpFencesLocationButton:` | `0x1000347d8` |
| `rawBlockTouchBar` | `0x1000347e4` |
| `setRawBlockTouchBar:` | `0x1000347ec` |
| `tableTouchBar` | `0x1000347f8` |
| `setTableTouchBar:` | `0x100034800` |
| `insertTableTouchBar` | `0x10003480c` |
| `setInsertTableTouchBar:` | `0x100034814` |
| `findReplaceTouchBar` | `0x100034820` |
| `setFindReplaceTouchBar:` | `0x100034828` |
| `blockTouchBar` | `0x100034834` |
| `setBlockTouchBar:` | `0x10003483c` |
| `blockPopoverTouchBar` | `0x100034848` |
| `setBlockPopoverTouchBar:` | `0x100034850` |
| `listIndentTouchBar` | `0x10003485c` |
| `setListIndentTouchBar:` | `0x100034864` |
| `deleteTableTouchBar` | `0x100034870` |
| `setDeleteTableTouchBar:` | `0x100034878` |
| `listTypeTouchBar` | `0x100034884` |
| `setListTypeTouchBar:` | `0x10003488c` |
| `defTouchBar` | `0x100034898` |
| `setDefTouchBar:` | `0x1000348a0` |
| `selectableBlockTouchBar` | `0x1000348ac` |
| `setSelectableBlockTouchBar:` | `0x1000348b4` |
| `dialogTouchBar` | `0x1000348c0` |
| `setDialogTouchBar:` | `0x1000348c8` |
| `jumpToDefButton` | `0x1000348d4` |
| `setJumpToDefButton:` | `0x1000348dc` |
| `jumpToContentButton` | `0x1000348e8` |
| `setJumpToContentButton:` | `0x1000348f0` |
| `moveTablePopover` | `0x1000348fc` |
| `setMoveTablePopover:` | `0x100034904` |
| `addTableRowButton` | `0x100034910` |
| `setAddTableRowButton:` | `0x100034918` |
| `addTableColButton` | `0x100034924` |
| `setAddTableColButton:` | `0x10003492c` |
| `deleteTableRowButton` | `0x100034938` |
| `setDeleteTableRowButton:` | `0x100034940` |
| `deleteTableColButton` | `0x10003494c` |
| `setDeleteTableColButton:` | `0x100034954` |
| `deleteTableButton` | `0x100034960` |
| `setDeleteTableButton:` | `0x100034968` |
| `tableRowCountSegement` | `0x100034974` |
| `setTableRowCountSegement:` | `0x10003497c` |
| `tableColumnCountSegement` | `0x100034988` |
| `setTableColumnCountSegement:` | `0x100034990` |
| `findReplaceGoNextSegment` | `0x10003499c` |
| `setFindReplaceGoNextSegment:` | `0x1000349a4` |
| `findReplaceModeSegment` | `0x1000349b0` |
| `setFindReplaceModeSegment:` | `0x1000349b8` |
| `.cxx_destruct` | `0x1000349c4` |


## ObjC category swizzles (system classes)

### `NSObject(AGi18n)`  — superclass `(n/a)`

**methods (2):**

| selector | addr |
|---|---|
| `localizeFromNib` | `0x10004ead4` |
| `awakeFromNib` | `0x10004ead4` |

### `NSMenu(AGi18n)`  — superclass `(n/a)`

**methods (1):**

| selector | addr |
|---|---|
| `localizeFromNib` | `0x10000cd48` |

### `NSMenuItem(AGi18n)`  — superclass `(n/a)`

**methods (1):**

| selector | addr |
|---|---|
| `localizeFromNib` | `0x1000191dc` |

### `NSWindow(AGi18n)`  — superclass `(n/a)`

**methods (1):**

| selector | addr |
|---|---|
| `localizeFromNib` | `0x100046d40` |

### `NSTextField(AGi18n)`  — superclass `(n/a)`

**methods (1):**

| selector | addr |
|---|---|
| `localizeFromNib` | `0x10000ab08` |

### `NSButton(AGi18n)`  — superclass `(n/a)`

**methods (1):**

| selector | addr |
|---|---|
| `localizeFromNib` | `0x100069628` |

### `NSSegmentedControl(AGi18n)`  — superclass `(n/a)`

**methods (1):**

| selector | addr |
|---|---|
| `localizeFromNib` | `0x10006955c` |

### `NSString(NonNil)`  — superclass `(n/a)`

**methods (2):**

| selector | addr |
|---|---|
| `+load` | `0x10001926c` |
| `+stringWithNullableString:` | `0x1000193c4` |

### `NSObject(PrivateSwizzleCategory)`  — superclass `(n/a)`

**methods (2):**

| selector | addr |
|---|---|
| `+load` | `0x10000a9b4` |
| `ty_attribute:atIndex:longestEffectiveRange:inRange:` | `0x10000aa78` |

### `NSSavePanel(Catalina)`  — superclass `(n/a)`

**methods (3):**

| selector | addr |
|---|---|
| `+swizzleInstanceSelector:withNewSelector:` | `0x10002d988` |
| `+load` | `0x10002da68` |
| `+savePanel_catalina` | `0x10002db14` |

### `NSTask(timeout)`  — superclass `(n/a)`

**methods (1):**

| selector | addr |
|---|---|
| `waitUntilExitWithTimeout:` | `0x10002e944` |

### `NSOperationQueue(Timeout)`  — superclass `(n/a)`

**methods (1):**

| selector | addr |
|---|---|
| `addOperationWithBlock:timeout:timeoutBlock:` | `0x1000469bc` |

### `NSSpellChecker(RequestCandidatesSwizzling)`  — superclass `(n/a)`

**methods (2):**

| selector | addr |
|---|---|
| `+load` | `0x100053e2c` |
| `ty_requestCandidatesForSelectedRange:inString:types:options:inSpellDocumentWithTag:completionHandler:` | `0x100053e2c` |

### `WKProcessPool(SharedProcessPool)`  — superclass `(n/a)`

**methods (1):**

| selector | addr |
|---|---|
| `+sharedProcessPool` | `0x100008f14` |


## Other classes present in the binary

| class | superclass | #methods |
|---|---|---|
| `FileTypeSelectorAccessory` | `NSObject` | 7 |
