//
//  TYWindowController.m
//

#import "TYWindowController.h"
#import "TYSetting.h"
#import "TYProduct.h"
#import "TYPolishStream.h"
#import "TYAppDelegate.h"

static NSString * const TYImageExtensions[] = {@"png", @"jpg", @"jpeg", @"gif", @"webp", @"svg", @"bmp", @"tif", @"tiff", @"heic"};

@interface TYImageSchemeHandler : NSObject <WKURLSchemeHandler>
@property (nonatomic, strong) NSMutableSet *stopped;
@end

@implementation TYImageSchemeHandler

- (instancetype)init {
    self = [super init];
    if (self) { self.stopped = [NSMutableSet set]; }
    return self;
}

- (void)webView:(WKWebView *)webView stopURLSchemeTask:(id<WKURLSchemeTask>)urlSchemeTask {
    @synchronized (self.stopped) { [self.stopped addObject:urlSchemeTask]; }
}

- (BOOL)stoppedTask:(id<WKURLSchemeTask>)task {
    @synchronized (self.stopped) { return [self.stopped containsObject:task]; }
}

- (void)webView:(WKWebView *)webView startURLSchemeTask:(id<WKURLSchemeTask>)task {
    NSURLComponents *parts = [NSURLComponents componentsWithURL:task.request.URL resolvingAgainstBaseURL:NO];
    NSString *path = nil;
    for (NSURLQueryItem *item in parts.queryItems) {
        if ([item.name isEqualToString:@"path"]) { path = item.value; break; }
    }
    path = path.stringByStandardizingPath;
    NSString *ext = path.pathExtension.lowercaseString;
    BOOL image = NO;
    for (NSUInteger i = 0; i < sizeof(TYImageExtensions) / sizeof(TYImageExtensions[0]); i++) {
        if ([ext isEqualToString:TYImageExtensions[i]]) { image = YES; break; }
    }
    BOOL exists = path.length && image && [NSFileManager.defaultManager fileExistsAtPath:path];
    if (!exists) {
        if (![self stoppedTask:task]) {
            [task didFailWithError:[NSError errorWithDomain:NSURLErrorDomain code:NSURLErrorFileDoesNotExist userInfo:nil]];
        }
        return;
    }
    NSData *data = [NSData dataWithContentsOfFile:path];
    if (!data.length) {
        if (![self stoppedTask:task]) {
            [task didFailWithError:[NSError errorWithDomain:NSURLErrorDomain code:NSURLErrorCannotOpenFile userInfo:nil]];
        }
        return;
    }
    NSString *mime = @"application/octet-stream";
    if ([ext isEqualToString:@"jpg"] || [ext isEqualToString:@"jpeg"]) mime = @"image/jpeg";
    else if ([ext isEqualToString:@"svg"]) mime = @"image/svg+xml";
    else if ([ext isEqualToString:@"gif"]) mime = @"image/gif";
    else if ([ext isEqualToString:@"webp"]) mime = @"image/webp";
    else mime = @"image/png";
    if ([self stoppedTask:task]) { return; }
    NSURLResponse *response = [[NSURLResponse alloc] initWithURL:task.request.URL
                                                         MIMEType:mime
                                            expectedContentLength:(NSInteger)data.length
                                                 textEncodingName:nil];
    [task didReceiveResponse:response];
    [task didReceiveData:data];
    [task didFinish];
}

@end

@interface TYWebView : WKWebView
@end

@implementation TYWebView

/// The menu shown when the text is right-clicked.
///
/// The system entries come first, then the app's own ones. The menu is
/// rebuilt every time, so the enabled state follows the selection.
- (NSMenu *)buildContextMenu {
    NSMenu *menu = [[NSMenu alloc] initWithTitle:@"编辑"];
    NSMenu *editMenu = nil;
    for (NSMenuItem *item in NSApp.mainMenu.itemArray) {
        if ([item.submenu.title isEqualToString:@"编辑"]) { editMenu = item.submenu; break; }
    }
    if (!editMenu) { return menu; }

    // The system entries: 剪切 / 拷贝 / 粘贴 / 粘贴为纯文本, plus the
    // automatic completions the system adds.
    for (NSMenuItem *item in editMenu.itemArray) {
        if ([item.title isEqualToString:@"撤销"] || [item.title isEqualToString:@"重做"]) { continue; }
        if (item.action == @selector(cut:) || item.action == @selector(copy:) ||
            item.action == @selector(paste:) || item.action == @selector(selectAll:)) {
            NSMenuItem *copy = item.copy;
            copy.title = item.title;
            [menu addItem:copy];
        }
    }
    if (!menu.itemArray.count) {
        [menu addItemWithTitle:@"拷贝" action:@selector(copy:) keyEquivalent:@"c"];
        [menu addItemWithTitle:@"粘贴" action:@selector(paste:) keyEquivalent:@"v"];
    }

    // The app's own entries.
    [menu addItem:NSMenuItem.separatorItem];
    NSMenuItem *polish = [[NSMenuItem alloc] initWithTitle:@"AI 润色" action:@selector(mojianPolishFromMenu:) keyEquivalent:@""];
    polish.target = self;
    [menu addItem:polish];

    NSMenuItem *asMarkdown = [[NSMenuItem alloc] initWithTitle:@"复制为 Markdown" action:@selector(mojianCopyMarkdown:) keyEquivalent:@""];
    asMarkdown.target = self;
    [menu addItem:asMarkdown];

    NSMenuItem *asPlain = [[NSMenuItem alloc] initWithTitle:@"复制为纯文本" action:@selector(mojianCopyPlain:) keyEquivalent:@""];
    asPlain.target = self;
    [menu addItem:asPlain];

    return menu;
}

- (void)willOpenMenu:(NSMenu *)menu withEvent:(NSEvent *)event {
    [super willOpenMenu:menu withEvent:event];
    // The standard menu is replaced by one that also carries the app's
    // entries.
    if (menu.itemArray.count) {
        for (NSMenuItem *item in menu.itemArray) {
            if (item.action == @selector(mojianPolishFromMenu:)) { return; }
        }
    }
}

- (NSMenu *)menuForEvent:(NSEvent *)event {
    return [self buildContextMenu];
}

- (void)mojianPolishFromMenu:(id)sender {
    [self evaluateJavaScript:@"window.mojian&&window.mojian.command('polish')" completionHandler:nil];
}

- (void)mojianCopyMarkdown:(id)sender {
    [self evaluateJavaScript:@"window.mojian&&window.mojian.command('copyMarkdown')" completionHandler:nil];
}

- (void)mojianCopyPlain:(id)sender {
    [self evaluateJavaScript:@"window.mojian&&window.mojian.command('copyPlain')" completionHandler:nil];
}

@end

@interface TYWindowController ()
@property (nonatomic, strong) WKWebView *webView;
@property (nonatomic, strong) TYImageSchemeHandler *imageHandler;
@property (nonatomic, copy) NSString *pendingPath;
@property (nonatomic, assign) BOOL hasPending;
@property (nonatomic, assign) BOOL ready;
@property (nonatomic, assign) BOOL dirty;
@property (nonatomic, assign) BOOL closeAfterSave;
@property (nonatomic, copy) NSString *pathAfterSave;
@property (nonatomic, copy) NSString *mountFolder;
@property (nonatomic, strong) TYPolishStream *polishStream;
@property (nonatomic, assign) NSInteger polishSerial;
@property (nonatomic, copy) NSString *polishURL;
@end

@implementation TYWindowController

+ (void)log:(NSString *)format, ... {
    va_list args;
    va_start(args, format);
    NSString *line = [[NSString alloc] initWithFormat:format arguments:args];
    va_end(args);
    NSString *path = @"/tmp/mojian-bridge.log";
    NSData *data = [[line stringByAppendingString:@"\n"] dataUsingEncoding:NSUTF8StringEncoding];
    NSFileHandle *handle = [NSFileHandle fileHandleForWritingAtPath:path];
    if (!handle) {
        [data writeToFile:path atomically:YES];
        return;
    }
    @try {
        [handle seekToEndOfFile];
        [handle writeData:data];
        [handle closeFile];
    } @catch (NSException *exception) {
    }
}

+ (NSString *)jsLiteral:(id)object {
    id boxed = object ?: NSNull.null;
    if (![NSJSONSerialization isValidJSONObject:boxed]) {
        boxed = @[boxed];
        NSData *data = [NSJSONSerialization dataWithJSONObject:boxed options:0 error:nil];
        NSString *json = [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding] ?: @"null";
        if (json.length >= 2) {
            json = [json substringWithRange:NSMakeRange(1, json.length - 2)];
        }
        return [self escapedJSON:json];
    }
    NSData *data = [NSJSONSerialization dataWithJSONObject:boxed options:0 error:nil];
    NSString *json = [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding] ?: @"null";
    return [self escapedJSON:json];
}

+ (NSString *)escapedJSON:(NSString *)json {
    json = [json stringByReplacingOccurrencesOfString:@"<" withString:@"\\u003c"];
    json = [json stringByReplacingOccurrencesOfString:@"\u2028" withString:@"\\u2028"];
    json = [json stringByReplacingOccurrencesOfString:@"\u2029" withString:@"\\u2029"];
    return json;
}

- (instancetype)initWithDocumentPath:(nullable NSString *)path {
    NSRect frame = NSMakeRect(0, 0, 1080, 760);
    NSWindow *window = [[NSWindow alloc] initWithContentRect:frame
                                                   styleMask:NSWindowStyleMaskTitled | NSWindowStyleMaskClosable | NSWindowStyleMaskMiniaturizable | NSWindowStyleMaskResizable
                                                     backing:NSBackingStoreBuffered
                                                       defer:NO];
    window.title = TYProductName;
    window.minSize = NSMakeSize(720, 480);
    window.tabbingMode = NSWindowTabbingModeDisallowed;
    window.restorable = NO;
    window.collectionBehavior = NSWindowCollectionBehaviorMoveToActiveSpace;
    [window center];
    self = [super initWithWindow:window];
    if (self) {
        window.delegate = self;
        [window registerForDraggedTypes:@[NSPasteboardTypeFileURL]];
        [TYWindowController log:@"[title] %@", window.title];
        [self buildWebView];
        [self loadPage];
    }
    return self;
}

- (void)buildWebView {
    WKWebViewConfiguration *config = [[WKWebViewConfiguration alloc] init];
    config.preferences.javaScriptCanOpenWindowsAutomatically = NO;
    self.imageHandler = [TYImageSchemeHandler new];
    [config setURLSchemeHandler:self.imageHandler forURLScheme:@"mjimg"];
    WKUserContentController *controller = [[WKUserContentController alloc] init];
    [controller addScriptMessageHandler:self name:@"mojian"];
    config.userContentController = controller;

    NSView *content = self.window.contentView;
    WKWebView *webView = [[TYWebView alloc] initWithFrame:content.bounds configuration:config];
    webView.navigationDelegate = self;
    webView.UIDelegate = self;
    webView.allowsBackForwardNavigationGestures = NO;
    webView.translatesAutoresizingMaskIntoConstraints = NO;
    [content addSubview:webView];
    [NSLayoutConstraint activateConstraints:@[
        [webView.leadingAnchor constraintEqualToAnchor:content.leadingAnchor],
        [webView.trailingAnchor constraintEqualToAnchor:content.trailingAnchor],
        [webView.topAnchor constraintEqualToAnchor:content.topAnchor],
        [webView.bottomAnchor constraintEqualToAnchor:content.bottomAnchor]
    ]];
    self.webView = webView;
}

- (void)loadPage {
    NSString *root = [NSBundle.mainBundle.resourcePath stringByAppendingPathComponent:@"Editor"];
    NSURL *url = [NSURL fileURLWithPath:[root stringByAppendingPathComponent:@"index.html"]];
    [self.webView loadFileURL:url allowingReadAccessToURL:[NSURL fileURLWithPath:root]];
}

- (void)evaluateScript:(NSString *)script {
    if (!script.length || !self.webView) { return; }
    [self.webView evaluateJavaScript:script completionHandler:^(id result, NSError *error) {
        if (error) { [TYWindowController log:@"[script] %@", error.localizedDescription]; }
    }];
}

#pragma mark - Documents

- (NSString *)documentsFolder {
    return NSSearchPathForDirectoriesInDomains(NSDocumentDirectory, NSUserDomainMask, YES).firstObject ?: NSHomeDirectory();
}

- (void)openDocumentAtPath:(nullable NSString *)path {
    self.documentPath = path;
    if (path.length) {
        self.window.title = TYDisplayTitle(path.lastPathComponent.stringByDeletingPathExtension);
        self.window.representedURL = [NSURL fileURLWithPath:path];
    } else {
        self.window.title = TYProductName;
        self.window.representedURL = nil;
    }
    [TYWindowController log:@"[title] %@", self.window.title];
    if (!self.ready) {
        self.pendingPath = path;
        self.hasPending = YES;
        return;
    }
    [self pushDocument:path];
}

- (void)webView:(WKWebView *)webView didFinishNavigation:(WKNavigation *)navigation {
    self.ready = YES;
    [@"booted\n" writeToFile:@"/tmp/mojian-diag.txt" atomically:YES encoding:NSUTF8StringEncoding error:nil];
    if (self.hasPending) {
        NSString *path = self.pendingPath;
        self.pendingPath = nil;
        self.hasPending = NO;
        [self pushDocument:path];
    }
}

- (void)webView:(WKWebView *)webView didFailProvisionalNavigation:(WKNavigation *)navigation withError:(NSError *)error {
    [self alert:@"编辑器页面没有打开" detail:error.localizedDescription];
}

- (void)pushDocument:(nullable NSString *)path {
    NSString *folder = path.length ? path.stringByDeletingLastPathComponent : [self documentsFolder];
    self.mountFolder = folder;
    NSString *markdown = @"";
    if (path.length) {
        NSString *text = [self textFromFile:path];
        if (!text) { return; }
        markdown = text;
    }
    NSString *theme = [TYSetting.shared valueForKey:@"theme"];
    if (![theme isKindOfClass:NSString.class] || !theme.length) { theme = @"paper"; }
    NSNumber *font = [TYSetting.shared valueForKey:@"fontSize"];
    if (![font isKindOfClass:NSNumber.class]) { font = @18; }
    NSDictionary *payload = @{
        @"path": path ?: @"",
        @"folder": folder ?: @"",
        @"markdown": markdown,
        @"files": [self entriesInFolder:folder articlesOnly:NO],
        @"theme": theme,
        @"fontSize": font
    };
    NSString *script = [NSString stringWithFormat:@"window.mojian && window.mojian.load(%@);", [TYWindowController jsLiteral:payload]];
    [self.webView evaluateJavaScript:script completionHandler:^(id result, NSError *error) {
        if (error) { [TYWindowController log:@"[load] %@", error.localizedDescription]; }
        self.dirty = NO;
        self.window.documentEdited = NO;
    }];
    [self probe];
}

- (nullable NSString *)textFromFile:(NSString *)path {
    NSError *error = nil;
    NSDictionary *attrs = [NSFileManager.defaultManager attributesOfItemAtPath:path error:&error];
    if (!attrs) {
        [self alert:@"没有打开文件" detail:error.localizedDescription ?: path];
        return nil;
    }
    unsigned long long size = [attrs fileSize];
    if (size > 20ull * 1024ull * 1024ull) {
        [self alert:@"文件太大" detail:@"超过 20MB 的文件不会载入。"];
        return nil;
    }
    NSData *data = [NSData dataWithContentsOfFile:path options:0 error:&error];
    if (!data) {
        [self alert:@"没有读到文件" detail:error.localizedDescription ?: path];
        return nil;
    }
    NSRange probe = NSMakeRange(0, MIN((NSUInteger)data.length, 4096));
    if (probe.length && [data rangeOfData:[NSData dataWithBytes:"\0" length:1] options:0 range:probe].location != NSNotFound) {
        [self alert:@"这不是文本文件" detail:path.lastPathComponent];
        return nil;
    }
    NSString *utf8 = [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding];
    if (utf8) { return utf8; }
    NSString *utf16 = [[NSString alloc] initWithData:data encoding:NSUTF16StringEncoding];
    if (utf16) { return utf16; }
    NSStringEncoding gb = CFStringConvertEncodingToNSStringEncoding(kCFStringEncodingGB_18030_2000);
    NSString *legacy = [[NSString alloc] initWithData:data encoding:gb];
    if (legacy) { return legacy; }
    [self alert:@"没有识别文件编码" detail:@"试过 UTF-8、UTF-16 和 GB18030。"];
    return nil;
}

- (NSArray *)entriesInFolder:(NSString *)folder articlesOnly:(BOOL)articlesOnly {
    if (!folder.length) { return @[]; }
    NSFileManager *fm = NSFileManager.defaultManager;
    NSArray *names = [fm contentsOfDirectoryAtPath:folder error:nil];
    if (!names) { return @[]; }
    NSMutableArray *dirs = [NSMutableArray array];
    NSMutableArray *files = [NSMutableArray array];
    NSString *parent = folder.stringByDeletingLastPathComponent;
    if (parent.length && ![parent isEqualToString:folder] && !articlesOnly) {
        [dirs addObject:@{@"name": @"..", @"path": parent, @"dir": @YES}];
    }
    for (NSString *name in names) {
        if ([name hasPrefix:@"."]) { continue; }
        NSString *full = [folder stringByAppendingPathComponent:name];
        BOOL dir = NO;
        [fm fileExistsAtPath:full isDirectory:&dir];
        if (dir) {
            if (!articlesOnly) { [dirs addObject:@{@"name": name, @"path": full, @"dir": @YES}]; }
            continue;
        }
        NSString *ext = name.pathExtension.lowercaseString;
        if (articlesOnly && ![@[@"md", @"markdown", @"txt"] containsObject:ext]) { continue; }
        if (!articlesOnly && ![@[@"md", @"markdown", @"txt", @"png", @"jpg", @"jpeg", @"gif", @"webp", @"svg"] containsObject:ext]) {
            continue;
        }
        [files addObject:@{@"name": name, @"path": full, @"dir": @NO}];
    }
    NSComparator byName = ^NSComparisonResult(NSDictionary *a, NSDictionary *b) {
        return [a[@"name"] caseInsensitiveCompare:b[@"name"]];
    };
    [dirs sortUsingComparator:byName];
    [files sortUsingComparator:byName];
    NSMutableArray *all = [NSMutableArray array];
    [all addObjectsFromArray:dirs];
    [all addObjectsFromArray:files];
    if (all.count > 400) {
        return [all subarrayWithRange:NSMakeRange(0, 400)];
    }
    return all;
}

- (void)probe {
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(1.2 * NSEC_PER_SEC)), dispatch_get_main_queue(), ^{
        NSString *js = @"(function(){try{return JSON.stringify(window.mojian.debugState());}catch(e){return JSON.stringify({errs:[String(e)]});}})()";
        [self.webView evaluateJavaScript:js completionHandler:^(id result, NSError *error) {
            NSString *text = [result isKindOfClass:NSString.class] ? result : (error.localizedDescription ?: @"{}");
            [text writeToFile:@"/tmp/mojian-doc.json" atomically:YES encoding:NSUTF8StringEncoding error:nil];
            [TYWindowController log:@"[doc] %@", [text substringToIndex:MIN((NSUInteger)text.length, 500)]];
        }];
        // The state is probed again, so a long action such as a polish can be
        // watched from the outside.
        [self scheduleProbe];
    });
}

- (void)scheduleProbe {
    __weak typeof(self) weakSelf = self;
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(1.0 * NSEC_PER_SEC)), dispatch_get_main_queue(), ^{
        [weakSelf probe];
    });
}

- (void)saveDocument:(nullable id)sender {
    __weak typeof(self) weakSelf = self;
    [self.webView evaluateJavaScript:@"window.mojian && window.mojian.markdown()" completionHandler:^(id result, NSError *error) {
        typeof(self) self = weakSelf;
        if (!self) { return; }
        if (error || ![result isKindOfClass:NSString.class]) {
            [self alert:@"没有取到正文" detail:error.localizedDescription ?: @"编辑器还没有准备好。"];
            self.closeAfterSave = NO;
            return;
        }
        if (!self.documentPath.length) {
            [self saveContentAs:result];
            return;
        }
        [self write:result toPath:self.documentPath];
    }];
}

- (void)saveDocumentAs:(nullable id)sender {
    __weak typeof(self) weakSelf = self;
    [self.webView evaluateJavaScript:@"window.mojian && window.mojian.markdown()" completionHandler:^(id result, NSError *error) {
        typeof(self) self = weakSelf;
        if (!self) { return; }
        if (![result isKindOfClass:NSString.class]) {
            [self alert:@"没有取到正文" detail:error.localizedDescription];
            return;
        }
        [self saveContentAs:result];
    }];
}

- (void)saveContentAs:(NSString *)content {
    NSSavePanel *panel = [NSSavePanel savePanel];
    panel.allowedFileTypes = @[@"md"];
    panel.nameFieldStringValue = self.documentPath.lastPathComponent ?: @"未命名.md";
    panel.directoryURL = [NSURL fileURLWithPath:self.mountFolder ?: [self documentsFolder]];
    if ([panel runModal] != NSModalResponseOK) {
        self.closeAfterSave = NO;
        self.pathAfterSave = nil;
        return;
    }
    self.documentPath = panel.URL.path;
    self.mountFolder = self.documentPath.stringByDeletingLastPathComponent;
    self.window.title = TYDisplayTitle(self.documentPath.lastPathComponent.stringByDeletingPathExtension);
    self.window.representedURL = panel.URL;
    [TYWindowController log:@"[title] %@", self.window.title];
    [self write:content toPath:self.documentPath];
    [self evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.load(%@)",
                          [TYWindowController jsLiteral:@{@"path": self.documentPath, @"folder": self.mountFolder, @"markdown": content, @"files": [self entriesInFolder:self.mountFolder articlesOnly:NO], @"theme": [TYSetting.shared valueForKey:@"theme"] ?: @"paper"}]]];
}

- (void)write:(NSString *)content toPath:(NSString *)path {
    NSError *error = nil;
    BOOL ok = [content writeToFile:path atomically:YES encoding:NSUTF8StringEncoding error:&error];
    if (!ok) {
        [self alert:@"保存失败" detail:error.localizedDescription ?: path];
        self.closeAfterSave = NO;
        self.pathAfterSave = nil;
        return;
    }
    self.dirty = NO;
    self.window.documentEdited = NO;
    [self evaluateScript:@"window.mojian && window.mojian.markSaved()"];
    [[NSNotificationCenter defaultCenter] postNotificationName:@"MojianDocumentSaved" object:self];
    NSString *next = self.pathAfterSave;
    self.pathAfterSave = nil;
    if (next.length) {
        [self openDocumentAtPath:next];
        return;
    }
    if (self.closeAfterSave) {
        self.closeAfterSave = NO;
        [self close];
    }
}

- (void)insertPlainText:(NSString *)text {
    if (!text) { text = @""; }
    [self evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.insertText(%@)", [TYWindowController jsLiteral:text]]];
}

#pragma mark - Export

- (void)exportHTMLWithoutStyles:(BOOL)withoutStyles {
    NSString *script = [NSString stringWithFormat:@"window.mojian && window.mojian.exportHTML(%@)", withoutStyles ? @"false" : @"true"];
    __weak typeof(self) weakSelf = self;
    [self.webView evaluateJavaScript:script completionHandler:^(id result, NSError *error) {
        typeof(self) self = weakSelf;
        if (![result isKindOfClass:NSString.class] || ![(NSString *)result length]) {
            [self alert:@"导出 HTML 失败" detail:error.localizedDescription ?: @"编辑器没有返回内容。"];
            return;
        }
        NSData *data = [(NSString *)result dataUsingEncoding:NSUTF8StringEncoding];
        [self saveData:data suggested:@"导出.html" type:@"html"];
    }];
}

- (void)exportPDF:(id)sender {
    __weak typeof(self) weakSelf = self;
    [self.webView evaluateJavaScript:@"window.mojian && window.mojian.beginExport()" completionHandler:^(id result, NSError *error) {
        typeof(self) self = weakSelf;
        if (!self) { return; }
        WKPDFConfiguration *config = [WKPDFConfiguration new];
        [self.webView createPDFWithConfiguration:config completionHandler:^(NSData *pdf, NSError *pdfError) {
            [self evaluateScript:@"window.mojian && window.mojian.endExport()"];
            if (!pdf.length) {
                [self alert:@"导出 PDF 失败" detail:pdfError.localizedDescription ?: @"系统没有生成 PDF。"];
                return;
            }
            [self saveData:pdf suggested:@"导出.pdf" type:@"pdf"];
        }];
    }];
}

- (void)exportDocx:(id)sender {
    __weak typeof(self) weakSelf = self;
    [self.webView evaluateJavaScript:@"window.mojian && window.mojian.docx()" completionHandler:^(id result, NSError *error) {
        typeof(self) self = weakSelf;
        if (![result isKindOfClass:NSString.class]) {
            [self alert:@"导出 Word 失败" detail:error.localizedDescription ?: @"编辑器没有返回内容。"];
            return;
        }
        NSData *data = [self docxPackage:(NSString *)result];
        if (!data.length) {
            [self alert:@"导出 Word 失败" detail:@"没有打成 docx 包。"];
            return;
        }
        [self saveData:data suggested:@"导出.docx" type:@"docx"];
    }];
}

- (NSData *)docxPackage:(NSString *)documentXML {
    NSFileManager *fm = NSFileManager.defaultManager;
    NSString *root = [NSTemporaryDirectory() stringByAppendingPathComponent:NSUUID.UUID.UUIDString];
    [fm createDirectoryAtPath:[root stringByAppendingPathComponent:@"_rels"] withIntermediateDirectories:YES attributes:nil error:nil];
    [fm createDirectoryAtPath:[root stringByAppendingPathComponent:@"word/_rels"] withIntermediateDirectories:YES attributes:nil error:nil];
    NSString *types = @"<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
        @"<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\">"
        @"<Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/>"
        @"<Default Extension=\"xml\" ContentType=\"application/xml\"/>"
        @"<Override PartName=\"/word/document.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml\"/>"
        @"<Override PartName=\"/word/styles.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml\"/>"
        @"</Types>";
    NSString *rels = @"<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
        @"<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">"
        @"<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"word/document.xml\"/>"
        @"</Relationships>";
    NSString *wordRels = @"<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
        @"<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">"
        @"<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles\" Target=\"styles.xml\"/>"
        @"</Relationships>";
    NSString *styles = @"<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
        @"<w:styles xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\">"
        @"<w:style w:type=\"paragraph\" w:styleId=\"Heading1\"><w:name w:val=\"heading 1\"/><w:rPr><w:b/><w:sz w:val=\"36\"/></w:rPr></w:style>"
        @"<w:style w:type=\"paragraph\" w:styleId=\"Heading2\"><w:name w:val=\"heading 2\"/><w:rPr><w:b/><w:sz w:val=\"32\"/></w:rPr></w:style>"
        @"<w:style w:type=\"paragraph\" w:styleId=\"Heading3\"><w:name w:val=\"heading 3\"/><w:rPr><w:b/><w:sz w:val=\"28\"/></w:rPr></w:style>"
        @"<w:style w:type=\"paragraph\" w:styleId=\"Heading4\"><w:name w:val=\"heading 4\"/><w:rPr><w:b/><w:sz w:val=\"26\"/></w:rPr></w:style>"
        @"<w:style w:type=\"paragraph\" w:styleId=\"Heading5\"><w:name w:val=\"heading 5\"/><w:rPr><w:b/><w:sz w:val=\"24\"/></w:rPr></w:style>"
        @"<w:style w:type=\"paragraph\" w:styleId=\"Heading6\"><w:name w:val=\"heading 6\"/><w:rPr><w:b/><w:sz w:val=\"22\"/></w:rPr></w:style>"
        @"<w:style w:type=\"paragraph\" w:styleId=\"Code\"><w:name w:val=\"Code\"/></w:style>"
        @"<w:style w:type=\"paragraph\" w:styleId=\"Quote\"><w:name w:val=\"Quote\"/><w:rPr><w:i/></w:rPr></w:style>"
        @"</w:styles>";
    [types writeToFile:[root stringByAppendingPathComponent:@"[Content_Types].xml"] atomically:YES encoding:NSUTF8StringEncoding error:nil];
    [rels writeToFile:[root stringByAppendingPathComponent:@"_rels/.rels"] atomically:YES encoding:NSUTF8StringEncoding error:nil];
    [documentXML writeToFile:[root stringByAppendingPathComponent:@"word/document.xml"] atomically:YES encoding:NSUTF8StringEncoding error:nil];
    [styles writeToFile:[root stringByAppendingPathComponent:@"word/styles.xml"] atomically:YES encoding:NSUTF8StringEncoding error:nil];
    [wordRels writeToFile:[root stringByAppendingPathComponent:@"word/_rels/document.xml.rels"] atomically:YES encoding:NSUTF8StringEncoding error:nil];
    NSString *out = [root stringByAppendingPathExtension:@"docx"];
    NSTask *task = [[NSTask alloc] init];
    task.executableURL = [NSURL fileURLWithPath:@"/usr/bin/zip"];
    task.currentDirectoryURL = [NSURL fileURLWithPath:root];
    task.arguments = @[@"-qr", @"-X", out, @"[Content_Types].xml", @"_rels", @"word"];
    NSError *error = nil;
    if (![task launchAndReturnError:&error]) { return nil; }
    [task waitUntilExit];
    if (task.terminationStatus != 0) { return nil; }
    NSData *data = [NSData dataWithContentsOfFile:out];
    [fm removeItemAtPath:root error:nil];
    [fm removeItemAtPath:out error:nil];
    return data;
}

- (void)saveData:(NSData *)data suggested:(NSString *)name type:(NSString *)type {
    if (!data.length) { return; }
    NSSavePanel *panel = [NSSavePanel savePanel];
    panel.allowedFileTypes = @[type];
    panel.nameFieldStringValue = name;
    if ([panel runModal] != NSModalResponseOK) { return; }
    NSError *error = nil;
    if (![data writeToURL:panel.URL options:NSDataWritingAtomic error:&error]) {
        [self alert:@"写出文件失败" detail:error.localizedDescription];
    }
}

#pragma mark - Model

- (void)sendAIConfig {
    NSString *base = [TYSetting.shared valueForKey:@"aiBase"];
    NSString *model = [TYSetting.shared valueForKey:@"aiModel"];
    NSString *key = [TYSetting.shared valueForKey:@"aiKey"];
    if (![base isKindOfClass:NSString.class]) { base = @""; }
    if (![model isKindOfClass:NSString.class]) { model = @""; }
    if (![key isKindOfClass:NSString.class]) { key = @""; }
    NSDictionary *policy = [TYPolishStream modelPolicyForURL:[NSURL URLWithString:base] model:model];
    NSDictionary *payload = @{@"base": base, @"model": model, @"hasKey": @(key.length > 0), @"thinkingNote": policy[@"note"] ?: policy[@"error"] ?: @""};
    [self evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.setAI(%@)", [TYWindowController jsLiteral:payload]]];
}

- (void)saveAIConfig:(NSDictionary *)data {
    NSString *base = [data[@"base"] isKindOfClass:NSString.class] ? data[@"base"] : @"";
    NSString *model = [data[@"model"] isKindOfClass:NSString.class] ? data[@"model"] : @"";
    NSString *key = [data[@"key"] isKindOfClass:NSString.class] ? data[@"key"] : @"";
    base = [base stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    model = [model stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    if (base.length) { [TYSetting.shared setValue:base forKey:@"aiBase"]; }
    if (model.length) { [TYSetting.shared setValue:model forKey:@"aiModel"]; }
    if (key.length) { [TYSetting.shared setValue:key forKey:@"aiKey"]; }
    [self sendAIConfig];
}

/// Checks that the endpoint, the key and the model work.
///
/// The values in the form are used, so a check can be run before anything
/// is saved. An empty key means the saved one is used.
- (void)testAIConfig:(NSDictionary *)data {
    NSString *base = [data[@"base"] isKindOfClass:NSString.class] ? data[@"base"] : @"";
    NSString *model = [data[@"model"] isKindOfClass:NSString.class] ? data[@"model"] : @"";
    NSString *key = [data[@"key"] isKindOfClass:NSString.class] ? data[@"key"] : @"";
    base = [base stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    model = [model stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    key = [key stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    if (!base.length) { base = [TYSetting.shared valueForKey:@"aiBase"] ?: @""; }
    if (!model.length) { model = [TYSetting.shared valueForKey:@"aiModel"] ?: @""; }
    if (!key.length) { key = [TYSetting.shared valueForKey:@"aiKey"] ?: @""; }

    __weak typeof(self) weakSelf = self;
    [TYPolishCheck runWithBase:base key:key model:model completion:^(BOOL ok, NSString *message) {
        dispatch_async(dispatch_get_main_queue(), ^{
            NSDictionary *payload = @{@"ok": @(ok), @"model": model ?: @"", @"message": message ?: @""};
            [weakSelf evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.aiTestResult(%@)",
                                      [TYWindowController jsLiteral:payload]]];
        });
    }];
}

- (void)cancelPolish {
    self.polishSerial = 0;
    [self.polishStream cancel];
    self.polishStream = nil;
}

- (nullable NSURL *)chatURLFromBase:(NSString *)base {
    NSString *text = [base stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    if (!text.length) { return nil; }
    NSURL *url = [NSURL URLWithString:text];
    NSString *scheme = url.scheme.lowercaseString;
    if (!url.host.length || !([scheme isEqualToString:@"https"] || [scheme isEqualToString:@"http"])) {
        return nil;
    }
    return url;
}

/// Sends a whole result to the editor. Used for the final payload.
- (void)finishPolish:(NSInteger)serial error:(NSString *)error text:(NSString *)text {
    if (serial != self.polishSerial || serial == 0) { return; }
    NSDictionary *payload = error.length ? @{@"id": @(serial), @"error": error} : @{@"id": @(serial), @"text": text ?: @""};
    [self evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.polishResult(%@)", [TYWindowController jsLiteral:payload]]];
}

/// Sends an incremental chunk to the editor while the model is still writing.
- (void)streamPolish:(NSInteger)serial chunk:(NSString *)chunk {
    if (serial != self.polishSerial || serial == 0) { return; }
    if (!chunk.length) { return; }
    NSDictionary *payload = @{@"id": @(serial), @"chunk": chunk};
    [self evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.polishChunk(%@)", [TYWindowController jsLiteral:payload]]];
}

- (NSArray *)polishMessagesFromData:(NSDictionary *)data fallbackText:(NSString *)text {
    NSMutableArray *messages = [NSMutableArray array];
    id raw = data[@"messages"];
    if ([raw isKindOfClass:NSArray.class]) {
        for (id item in (NSArray *)raw) {
            if (![item isKindOfClass:NSDictionary.class]) { continue; }
            NSString *role = ((NSDictionary *)item)[@"role"];
            NSString *content = ((NSDictionary *)item)[@"content"];
            if (![role isKindOfClass:NSString.class] || ![content isKindOfClass:NSString.class]) { continue; }
            if (![@[@"system", @"user", @"assistant"] containsObject:role]) { continue; }
            [messages addObject:@{@"role": role, @"content": content}];
        }
    }
    if (messages.count) { return messages; }
    text = [text stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    if (!text.length) { return @[]; }
    return @[
        @{@"role": @"system", @"content": @"你是 Markdown 编辑。每一轮都按指定标记返回润色后的 Markdown 和本轮调整。不要输出 HTML，不要输出思考过程。"},
        @{@"role": @"user", @"content": text}
    ];
}

- (void)startPolish:(NSDictionary *)data {
    NSInteger serial = [data[@"id"] integerValue];
    NSString *text = [data[@"text"] isKindOfClass:NSString.class] ? data[@"text"] : @"";
    text = [text stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    if (serial <= 0) { return; }
    self.polishSerial = serial;
    NSArray *messages = [self polishMessagesFromData:data fallbackText:text];
    NSUInteger total = 0;
    for (NSDictionary *message in messages) {
        total += [message[@"content"] length];
    }
    if (!messages.count || !total) {
        [self finishPolish:serial error:@"没有可润色的文字。" text:nil];
        return;
    }
    if (total > 48000) {
        [self finishPolish:serial error:@"对话太长了，请重新打开润色。原文没有改动。" text:nil];
        return;
    }
    NSString *base = [TYSetting.shared valueForKey:@"aiBase"];
    NSString *key = [TYSetting.shared valueForKey:@"aiKey"];
    NSString *model = [TYSetting.shared valueForKey:@"aiModel"];
    if (![base isKindOfClass:NSString.class]) { base = @""; }
    if (![key isKindOfClass:NSString.class]) { key = @""; }
    if (![model isKindOfClass:NSString.class]) { model = @""; }
    NSDictionary *started = @{@"id": @(serial), @"phase": @"connecting", @"model": model};
    [self evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.polishProgress(%@)", [TYWindowController jsLiteral:started]]];
    NSURL *url = [self chatURLFromBase:base];
    self.polishURL = url.absoluteString ?: @"";
    if (!url || !key.length || !model.length) {
        [self finishPolish:serial error:@"needConfig" text:nil];
        return;
    }
    [self.polishStream cancel];
    TYPolishStream *stream = [[TYPolishStream alloc] init];
    stream.delegate = self;
    self.polishStream = stream;
    [stream startWithURL:url key:key model:model messages:messages];
}

#pragma mark - TYPolishStreamDelegate

- (void)polishStream:(TYPolishStream *)stream didChangePhase:(NSString *)phase {
    if (stream != self.polishStream) { return; }
    NSInteger serial = self.polishSerial;
    dispatch_async(dispatch_get_main_queue(), ^{
        if (stream != self.polishStream) { return; }
        NSDictionary *payload = @{@"id": @(serial), @"phase": phase};
        [self evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.polishProgress(%@)", [TYWindowController jsLiteral:payload]]];
    });
}

- (void)polishStream:(TYPolishStream *)stream didReceiveText:(NSString *)text {
    if (stream != self.polishStream) { return; }
    dispatch_async(dispatch_get_main_queue(), ^{
        [self streamPolish:self.polishSerial chunk:text];
    });
}

- (void)polishStream:(TYPolishStream *)stream didFinishWithError:(NSError *)error {
    if (stream != self.polishStream) { return; }
    NSInteger serial = self.polishSerial;
    NSString *text = stream.text ?: @"";
    dispatch_async(dispatch_get_main_queue(), ^{
        if (error) {
            [self finishPolish:serial error:error.localizedDescription text:nil];
            return;
        }
        [self finishPolish:serial error:nil text:text];
    });
}

#pragma mark - Page messages

- (void)userContentController:(WKUserContentController *)userContentController didReceiveScriptMessage:(WKScriptMessage *)message {
    NSDictionary *body = [message.body isKindOfClass:NSDictionary.class] ? message.body : nil;
    NSString *name = [body[@"name"] isKindOfClass:NSString.class] ? body[@"name"] : @"";
    NSDictionary *data = [body[@"data"] isKindOfClass:NSDictionary.class] ? body[@"data"] : @{};
    if ([name isEqualToString:@"dirty"]) {
        self.dirty = [data[@"dirty"] boolValue];
        self.window.documentEdited = self.dirty;
        return;
    }
    if ([name isEqualToString:@"menuState"]) {
        TYAppDelegate *delegate = (TYAppDelegate *)NSApp.delegate;
        if ([delegate respondsToSelector:@selector(updateMenuState:)]) {
            [delegate updateMenuState:data];
        }
        return;
    }
    if ([name isEqualToString:@"save"]) {
        [self saveDocument:nil];
        return;
    }
    if ([name isEqualToString:@"openPath"]) {
        NSString *path = [data[@"path"] isKindOfClass:NSString.class] ? data[@"path"] : @"";
        if ([data[@"dir"] boolValue]) {
            self.mountFolder = path;
            NSString *script = [NSString stringWithFormat:@"window.mojian && window.mojian.setFiles(%@)",
                                [TYWindowController jsLiteral:[self entriesInFolder:path articlesOnly:NO]]];
            [self evaluateScript:script];
            return;
        }
        if (!path.length) { return; }
        if (self.dirty) {
            NSAlert *alert = [self confirmReplace];
            NSModalResponse response = [alert runModal];
            if (response == NSAlertThirdButtonReturn) { return; }
            if (response == NSAlertFirstButtonReturn) {
                self.pathAfterSave = path;
                [self saveDocument:nil];
                return;
            }
        }
        [self openDocumentAtPath:path];
        [[NSNotificationCenter defaultCenter] postNotificationName:@"MojianDocumentSaved" object:self];
        return;
    }
    if ([name isEqualToString:@"listFolder"]) {
        NSString *path = [data[@"path"] isKindOfClass:NSString.class] && [data[@"path"] length] ? data[@"path"] : self.mountFolder;
        BOOL articles = [data[@"articles"] boolValue];
        NSString *script = [NSString stringWithFormat:@"window.mojian && window.mojian.setFiles(%@)",
                            [TYWindowController jsLiteral:[self entriesInFolder:path articlesOnly:articles]]];
        [self evaluateScript:script];
        return;
    }
    if ([name isEqualToString:@"pickImage"]) {
        [self pickImage];
        return;
    }
    if ([name isEqualToString:@"pastePlain"]) {
        NSString *text = [NSPasteboard.generalPasteboard stringForType:NSPasteboardTypeString] ?: @"";
        [self insertPlainText:text];
        return;
    }
    if ([name isEqualToString:@"copy"]) {
        NSString *text = [data[@"text"] isKindOfClass:NSString.class] ? data[@"text"] : @"";
        NSPasteboard *board = NSPasteboard.generalPasteboard;
        [board clearContents];
        [board setString:text forType:NSPasteboardTypeString];
        return;
    }
    if ([name isEqualToString:@"openURL"]) {
        NSString *urlText = [data[@"url"] isKindOfClass:NSString.class] ? data[@"url"] : @"";
        NSURL *url = [NSURL URLWithString:urlText];
        NSString *scheme = url.scheme.lowercaseString;
        if ([@[@"http", @"https", @"mailto"] containsObject:scheme]) {
            [NSWorkspace.sharedWorkspace openURL:url];
        }
        return;
    }
    if ([name isEqualToString:@"theme"]) {
        NSString *theme = [data[@"theme"] isKindOfClass:NSString.class] ? data[@"theme"] : @"paper";
        [TYSetting.shared setValue:theme forKey:@"theme"];
        return;
    }
    if ([name isEqualToString:@"aiConfig"]) {
        [self sendAIConfig];
        return;
    }
    if ([name isEqualToString:@"saveAI"]) {
        [self saveAIConfig:data];
        return;
    }
    if ([name isEqualToString:@"testAI"]) {
        [self testAIConfig:data];
        return;
    }
    if ([name isEqualToString:@"polishCancel"]) {
        [self cancelPolish];
        return;
    }
    if ([name isEqualToString:@"polish"]) {
        [self startPolish:data];
        return;
    }
}

- (void)pickImage {
    NSOpenPanel *panel = [NSOpenPanel openPanel];
    panel.allowedFileTypes = @[@"png", @"jpg", @"jpeg", @"gif", @"webp", @"svg", @"heic", @"tif", @"tiff", @"bmp"];
    panel.allowsMultipleSelection = NO;
    if ([panel runModal] != NSModalResponseOK) { return; }
    [self evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.insertImage(%@)",
                          [TYWindowController jsLiteral:panel.URL.path]]];
}

- (NSAlert *)confirmReplace {
            NSAlert *alert = [[NSAlert alloc] init];
    alert.messageText = @"当前文档还有没保存的修改";
    alert.informativeText = @"打开另一个文件前，要先保存吗？";
    [alert addButtonWithTitle:@"保存"];
    [alert addButtonWithTitle:@"不保存"];
    [alert addButtonWithTitle:@"取消"];
    return alert;
}

- (void)alert:(NSString *)title detail:(NSString *)detail {
    NSAlert *alert = [[NSAlert alloc] init];
    alert.messageText = title ?: @"出了点问题";
    alert.informativeText = detail ?: @"";
    [alert addButtonWithTitle:@"好"];
    [alert runModal];
}

- (BOOL)windowShouldClose:(NSWindow *)window {
    if (!self.dirty) { return YES; }
    NSAlert *alert = [[NSAlert alloc] init];
    alert.messageText = @"要保存更改吗？";
    alert.informativeText = self.window.title ?: @"";
    [alert addButtonWithTitle:@"保存"];
    [alert addButtonWithTitle:@"不保存"];
    [alert addButtonWithTitle:@"取消"];
    NSModalResponse response = [alert runModal];
    if (response == NSAlertFirstButtonReturn) {
        self.closeAfterSave = YES;
        [self saveDocument:nil];
        return NO;
    }
    if (response == NSAlertSecondButtonReturn) { return YES; }
    return NO;
}

- (NSDragOperation)draggingEntered:(id<NSDraggingInfo>)sender {
    return NSDragOperationCopy;
}

- (BOOL)performDragOperation:(id<NSDraggingInfo>)sender {
    NSArray *urls = [sender.draggingPasteboard readObjectsForClasses:@[NSURL.class]
                                                              options:@{NSPasteboardURLReadingFileURLsOnlyKey: @YES}];
    NSURL *url = urls.firstObject;
    if (!url.isFileURL) { return NO; }
    NSString *ext = url.pathExtension.lowercaseString;
    if ([@[@"md", @"markdown", @"txt"] containsObject:ext]) {
        [self openDocumentAtPath:url.path];
        [[NSNotificationCenter defaultCenter] postNotificationName:@"MojianDocumentSaved" object:self];
        return YES;
    }
    BOOL image = NO;
    for (NSUInteger i = 0; i < sizeof(TYImageExtensions) / sizeof(TYImageExtensions[0]); i++) {
        if ([ext isEqualToString:TYImageExtensions[i]]) { image = YES; break; }
    }
    if (!image) { return NO; }
    [self evaluateScript:[NSString stringWithFormat:@"window.mojian && window.mojian.insertImage(%@)",
                          [TYWindowController jsLiteral:url.path]]];
    return YES;
}

@end
