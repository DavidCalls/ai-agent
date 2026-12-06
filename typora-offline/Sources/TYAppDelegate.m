//
//  TYAppDelegate.m
//

#import "TYAppDelegate.h"
#import "TYWindowController.h"
#import "TYSetting.h"
#import "TYProduct.h"
#include "TYShortcuts.inc"

@interface TYAppDelegate ()
@property (nonatomic, strong) NSMutableArray<TYWindowController *> *windows;
@property (nonatomic, strong) NSMenu *recentMenu;
@end
@implementation TYAppDelegate

- (void)applicationWillFinishLaunching:(NSNotification *)notification {
    self.windows = [NSMutableArray array];
    NSApp.mainMenu = [self buildMainMenu];
}

- (void)applicationDidFinishLaunching:(NSNotification *)notification {
    if (!NSApp.mainMenu) {
        self.windows = self.windows ?: [NSMutableArray array];
        NSApp.mainMenu = [self buildMainMenu];
    }
    if (@available(macOS 14.0, *)) {
        [NSApp activate];
    } else {
        [NSApp activateIgnoringOtherApps:YES];
    }
    [NSNotificationCenter.defaultCenter addObserver:self selector:@selector(windowWillClose:) name:NSWindowWillCloseNotification object:nil];
    [NSNotificationCenter.defaultCenter addObserver:self selector:@selector(documentSaved:) name:@"MojianDocumentSaved" object:nil];
    NSString *last = [TYSetting.shared valueForKey:@"lastOpenedFile"];
    [self openWindowWithPath:[last isKindOfClass:NSString.class] ? last : nil];
}

- (BOOL)application:(NSApplication *)application openFile:(NSString *)filename {
    [self openWindowWithPath:filename];
    return YES;
}

- (BOOL)application:(NSApplication *)app shouldRestoreApplicationState:(NSCoder *)coder {
    return NO;
}

- (BOOL)applicationShouldTerminateAfterLastWindowClosed:(NSApplication *)sender {
    return NO;
}

- (BOOL)applicationShouldHandleReopen:(NSApplication *)sender hasVisibleWindows:(BOOL)flag {
    [self showAnyWindow];
    return YES;
}

- (void)showAnyWindow {
    if (!self.windows.count) {
        NSString *last = [TYSetting.shared valueForKey:@"lastOpenedFile"];
        [self openWindowWithPath:[last isKindOfClass:NSString.class] ? last : nil];
        return;
    }
    for (TYWindowController *controller in self.windows) {
        NSWindow *window = controller.window;
        window.collectionBehavior |= NSWindowCollectionBehaviorMoveToActiveSpace;
        if (window.isMiniaturized) { [window deminiaturize:nil]; }
        [window center];
        [window makeKeyAndOrderFront:nil];
    }
}

- (void)windowWillClose:(NSNotification *)note {
    NSWindow *window = [note.object isKindOfClass:NSWindow.class] ? note.object : nil;
    id controller = window.windowController;
    if ([controller isKindOfClass:TYWindowController.class]) {
        [self.windows removeObject:controller];
    }
}

- (void)documentSaved:(NSNotification *)note {
    TYWindowController *controller = note.object;
    if ([controller isKindOfClass:TYWindowController.class]) {
        [self rememberPath:controller.documentPath];
    }
}

#pragma mark - Windows

- (void)openWindowWithPath:(nullable NSString *)path {
    if (path.length && ![[NSFileManager defaultManager] fileExistsAtPath:path]) {
        path = nil;
    }
    TYWindowController *controller = [[TYWindowController alloc] initWithDocumentPath:path];
    [controller showWindow:nil];
    [controller.window makeKeyAndOrderFront:nil];
    [controller.window makeFirstResponder:controller.webView];
    [controller openDocumentAtPath:path];
    [self.windows addObject:controller];
    [self rememberPath:path];
}

- (void)rememberPath:(NSString *)path {
    if (!path.length) { return; }
    [TYSetting.shared setValue:path forKey:@"lastOpenedFile"];
    NSMutableArray *recent = [[TYSetting.shared valueForKey:@"recentFiles"] mutableCopy] ?: [NSMutableArray array];
    if (![recent isKindOfClass:NSMutableArray.class]) { recent = [NSMutableArray array]; }
    [recent removeObject:path];
    [recent insertObject:path atIndex:0];
    if (recent.count > 12) {
        [recent removeObjectsInRange:NSMakeRange(12, recent.count - 12)];
    }
    [TYSetting.shared setValue:recent forKey:@"recentFiles"];
    [self rebuildRecent];
}

- (nullable TYWindowController *)frontWindowController {
    for (NSWindow *window in NSApp.orderedWindows) {
        if ([window.windowController isKindOfClass:TYWindowController.class]) {
            return (TYWindowController *)window.windowController;
        }
    }
    return self.windows.lastObject;
}

#pragma mark - Menus

- (NSMenuItem *)addItem:(NSMenu *)menu title:(NSString *)title action:(SEL)action key:(NSString *)key {
    NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:title action:action keyEquivalent:key ?: @""];
    item.target = self;
    [menu addItem:item];
    return item;
}

- (NSMenuItem *)addCommand:(NSMenu *)menu title:(NSString *)title key:(NSString *)key name:(NSString *)name {
    NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:title action:@selector(runCommand:) keyEquivalent:key ?: @""];
    item.target = self;
    item.representedObject = name;
    [menu addItem:item];
    return item;
}

- (NSMenu *)buildMainMenu {
    NSMenu *mainMenu = [[NSMenu alloc] init];

    NSMenuItem *appItem = [[NSMenuItem alloc] init];
    NSMenu *appMenu = [[NSMenu alloc] init];
    appMenu.title = TYProductName;
    [appMenu addItemWithTitle:[NSString stringWithFormat:@"关于%@", TYProductName] action:@selector(showAbout:) keyEquivalent:@""];
    [appMenu addItem:NSMenuItem.separatorItem];
    [self addItem:appMenu title:@"偏好设置" action:@selector(showPreferences:) key:@","];
    [appMenu addItem:NSMenuItem.separatorItem];
    NSMenuItem *services = [appMenu addItemWithTitle:@"服务" action:NULL keyEquivalent:@""];
    NSMenu *servicesMenu = [[NSMenu alloc] init];
    services.submenu = servicesMenu;
    NSApp.servicesMenu = servicesMenu;
    [appMenu addItem:NSMenuItem.separatorItem];
    [appMenu addItemWithTitle:[NSString stringWithFormat:@"隐藏%@", TYProductName] action:@selector(hide:) keyEquivalent:@"h"];
    NSMenuItem *hideOthers = [appMenu addItemWithTitle:@"隐藏其他" action:@selector(hideOtherApplications:) keyEquivalent:@"h"];
    hideOthers.keyEquivalentModifierMask = NSEventModifierFlagOption | NSEventModifierFlagCommand;
    [appMenu addItemWithTitle:@"全部显示" action:@selector(unhideAllApplications:) keyEquivalent:@""];
    [appMenu addItem:NSMenuItem.separatorItem];
    [appMenu addItemWithTitle:[NSString stringWithFormat:@"退出%@", TYProductName] action:@selector(terminate:) keyEquivalent:@"q"];
    appItem.submenu = appMenu;
    appItem.title = appMenu.title;
    [mainMenu addItem:appItem];

    NSMenuItem *fileItem = [[NSMenuItem alloc] init];
    NSMenu *fileMenu = [[NSMenu alloc] initWithTitle:@"文件"];
    [self addItem:fileMenu title:@"新建" action:@selector(newDocument:) key:@"n"];
    [self addItem:fileMenu title:@"打开" action:@selector(openDocument:) key:@"o"];
    NSMenuItem *recent = [fileMenu addItemWithTitle:@"最近打开" action:NULL keyEquivalent:@""];
    self.recentMenu = [[NSMenu alloc] initWithTitle:@"最近打开"];
    recent.submenu = self.recentMenu;
    [self rebuildRecent];
    [fileMenu addItem:NSMenuItem.separatorItem];
    [self addItem:fileMenu title:@"关闭" action:@selector(closeDocument:) key:@"w"];
    [self addItem:fileMenu title:@"保存" action:@selector(saveDocument:) key:@"s"];
    [self addItem:fileMenu title:@"另存为" action:@selector(saveDocumentAs:) key:@"S"];
    [fileMenu addItem:NSMenuItem.separatorItem];
    [self addItem:fileMenu title:@"在访达中显示" action:@selector(revealDocument:) key:@""];
    NSMenuItem *exportItem = [fileMenu addItemWithTitle:@"导出" action:NULL keyEquivalent:@""];
    NSMenu *exportMenu = [[NSMenu alloc] initWithTitle:@"导出"];
    [self addItem:exportMenu title:@"HTML" action:@selector(exportHTML:) key:@""];
    [self addItem:exportMenu title:@"HTML（无样式）" action:@selector(exportHTMLPlain:) key:@""];
    [self addItem:exportMenu title:@"PDF" action:@selector(exportPDF:) key:@""];
    [self addItem:exportMenu title:@"Word" action:@selector(exportDocx:) key:@""];
    exportItem.submenu = exportMenu;
    [fileMenu addItem:NSMenuItem.separatorItem];
    [self addItem:fileMenu title:@"打印" action:@selector(printDocument:) key:@"p"];
    fileItem.submenu = fileMenu;
    fileItem.title = @"文件";
    [mainMenu addItem:fileItem];

    NSMenuItem *editItem = [[NSMenuItem alloc] init];
    NSMenu *editMenu = [[NSMenu alloc] initWithTitle:@"编辑"];
    [self addCommand:editMenu title:@"撤销" key:@"z" name:@"undo"];
    [self addCommand:editMenu title:@"重做" key:@"Z" name:@"redo"];
    [editMenu addItem:NSMenuItem.separatorItem];
    [editMenu addItemWithTitle:@"剪切" action:@selector(cut:) keyEquivalent:@"x"];
    [editMenu addItemWithTitle:@"复制" action:@selector(copy:) keyEquivalent:@"c"];
    [editMenu addItemWithTitle:@"粘贴" action:@selector(paste:) keyEquivalent:@"v"];
    [self addCommand:editMenu title:@"粘贴为纯文本" key:@"" name:@"pastePlain"];
    [editMenu addItem:NSMenuItem.separatorItem];
    [self addCommand:editMenu title:@"复制为 Markdown" key:@"" name:@"copyMarkdown"];
    [self addCommand:editMenu title:@"复制为 HTML" key:@"" name:@"copyHTML"];
    [self addCommand:editMenu title:@"复制为纯文本" key:@"" name:@"copyPlain"];
    [editMenu addItem:NSMenuItem.separatorItem];
    [self addCommand:editMenu title:@"全选" key:@"a" name:@"selectAll"];
    [self addCommand:editMenu title:@"选中整行" key:@"" name:@"selectLine"];
    [self addCommand:editMenu title:@"选中单词" key:@"" name:@"selectWord"];
    [editMenu addItem:NSMenuItem.separatorItem];
    [self addCommand:editMenu title:@"查找" key:@"f" name:@"find"];
    [self addCommand:editMenu title:@"查找下一个" key:@"g" name:@"findNext"];
    [self addCommand:editMenu title:@"查找上一个" key:@"G" name:@"findPrev"];
    [self addCommand:editMenu title:@"查找和替换" key:@"" name:@"find"];
    [editMenu addItem:NSMenuItem.separatorItem];
    [self addCommand:editMenu title:@"跳到文首" key:@"" name:@"jumpTop"];
    [self addCommand:editMenu title:@"跳到文末" key:@"" name:@"jumpBottom"];
    editItem.submenu = editMenu;
    editItem.title = @"编辑";
    [mainMenu addItem:editItem];

    NSMenuItem *paragraphItem = [[NSMenuItem alloc] init];
    NSMenu *paragraphMenu = [[NSMenu alloc] initWithTitle:@"段落"];
    [self addCommand:paragraphMenu title:@"一级标题" key:@"1" name:@"h1"];
    [self addCommand:paragraphMenu title:@"二级标题" key:@"2" name:@"h2"];
    [self addCommand:paragraphMenu title:@"三级标题" key:@"3" name:@"h3"];
    [self addCommand:paragraphMenu title:@"四级标题" key:@"4" name:@"h4"];
    [self addCommand:paragraphMenu title:@"五级标题" key:@"5" name:@"h5"];
    [self addCommand:paragraphMenu title:@"六级标题" key:@"6" name:@"h6"];
    [self addCommand:paragraphMenu title:@"正文" key:@"0" name:@"paragraph"];
    [self addCommand:paragraphMenu title:@"提升标题级别" key:@"" name:@"headingUp"];
    [self addCommand:paragraphMenu title:@"降低标题级别" key:@"" name:@"headingDown"];
    [paragraphMenu addItem:NSMenuItem.separatorItem];
    [self addCommand:paragraphMenu title:@"引用" key:@"" name:@"quote"];
    [self addCommand:paragraphMenu title:@"有序列表" key:@"" name:@"ol"];
    [self addCommand:paragraphMenu title:@"无序列表" key:@"" name:@"ul"];
    [self addCommand:paragraphMenu title:@"任务列表" key:@"" name:@"task"];
    [self addCommand:paragraphMenu title:@"切换任务状态" key:@"" name:@"toggleTask"];
    [self addCommand:paragraphMenu title:@"增加缩进" key:@"]" name:@"indent"];
    [self addCommand:paragraphMenu title:@"减少缩进" key:@"[" name:@"outdent"];
    [paragraphMenu addItem:NSMenuItem.separatorItem];
    [self addCommand:paragraphMenu title:@"表格" key:@"" name:@"table"];
    [self addCommand:paragraphMenu title:@"代码块" key:@"" name:@"codeFence"];
    [self addCommand:paragraphMenu title:@"公式块" key:@"" name:@"mathBlock"];
    [self addCommand:paragraphMenu title:@"脚注" key:@"" name:@"footnote"];
    [self addCommand:paragraphMenu title:@"链接引用" key:@"" name:@"linkRef"];
    [self addCommand:paragraphMenu title:@"文首属性" key:@"" name:@"yaml"];
    [self addCommand:paragraphMenu title:@"分隔线" key:@"" name:@"hr"];
    [self addCommand:paragraphMenu title:@"目录" key:@"" name:@"toc"];
    [paragraphMenu addItem:NSMenuItem.separatorItem];
    [self addCommand:paragraphMenu title:@"在前面插入段落" key:@"" name:@"insertBefore"];
    [self addCommand:paragraphMenu title:@"在后面插入段落" key:@"" name:@"insertAfter"];
    NSData *shortcutData = [[NSString stringWithUTF8String:TYShortcutsJSON] dataUsingEncoding:NSUTF8StringEncoding];
    NSArray *shortcuts = [NSJSONSerialization JSONObjectWithData:shortcutData options:0 error:nil];
    for (NSDictionary *shortcut in shortcuts) {
        for (NSMenuItem *item in paragraphMenu.itemArray) {
            if (![item.representedObject isEqual:shortcut[@"command"]]) { continue; }
            item.keyEquivalent = [shortcut[@"key"] isEqual:@"Enter"] ? @"\r" : shortcut[@"key"];
            NSEventModifierFlags flags = NSEventModifierFlagCommand;
            if ([shortcut[@"alt"] boolValue]) { flags |= NSEventModifierFlagOption; }
            if ([shortcut[@"shift"] boolValue]) { flags |= NSEventModifierFlagShift; }
            item.keyEquivalentModifierMask = flags;
        }
    }
    paragraphItem.submenu = paragraphMenu;
    paragraphItem.title = @"段落";
    [mainMenu addItem:paragraphItem];

    NSMenuItem *formatItem = [[NSMenuItem alloc] init];
    NSMenu *formatMenu = [[NSMenu alloc] initWithTitle:@"格式"];
    NSMenuItem *themeItem = [formatMenu addItemWithTitle:@"主题" action:NULL keyEquivalent:@""];
    themeItem.submenu = [self buildThemeMenu];
    [formatMenu addItem:NSMenuItem.separatorItem];
    [self addCommand:formatMenu title:@"粗体" key:@"b" name:@"strong"];
    [self addCommand:formatMenu title:@"斜体" key:@"i" name:@"em"];
    [self addCommand:formatMenu title:@"下划线" key:@"u" name:@"underline"];
    [self addCommand:formatMenu title:@"代码" key:@"" name:@"code"];
    [self addCommand:formatMenu title:@"删除线" key:@"" name:@"strike"];
    [self addCommand:formatMenu title:@"高亮" key:@"" name:@"highlight"];
    [self addCommand:formatMenu title:@"行内公式" key:@"" name:@"inlineMath"];
    [self addCommand:formatMenu title:@"上标" key:@"" name:@"sup"];
    [self addCommand:formatMenu title:@"下标" key:@"" name:@"sub"];
    [self addCommand:formatMenu title:@"注释" key:@"" name:@"comment"];
    [self addCommand:formatMenu title:@"链接" key:@"k" name:@"link"];
    [self addCommand:formatMenu title:@"图片" key:@"" name:@"image"];
    [self addCommand:formatMenu title:@"清除格式" key:@"" name:@"clear"];
    formatItem.submenu = formatMenu;
    formatItem.title = @"格式";
    [mainMenu addItem:formatItem];

    NSMenuItem *aiItem = [[NSMenuItem alloc] init];
    NSMenu *aiMenu = [[NSMenu alloc] initWithTitle:@"AIGC"];
    NSMenuItem *polishItem = [self addCommand:aiMenu title:@"润色（⌘A + I）" key:@"" name:@"polish"];
    polishItem.toolTip = @"按住 Command，依次按 A、I；两键间隔不超过 1.5 秒。";
    [self addCommand:aiMenu title:@"模型设置" key:@"" name:@"aiSettings"];
    aiItem.submenu = aiMenu;
    aiItem.title = @"AIGC";
    [mainMenu addItem:aiItem];

    NSMenuItem *viewItem = [[NSMenuItem alloc] init];
    NSMenu *viewMenu = [[NSMenu alloc] initWithTitle:@"显示"];
    [self addCommand:viewMenu title:@"源码模式" key:@"/" name:@"source"];
    [self addCommand:viewMenu title:@"打字机模式" key:@"" name:@"typewriter"];
    [self addCommand:viewMenu title:@"专注模式" key:@"" name:@"focus"];
    [viewMenu addItem:NSMenuItem.separatorItem];
    [self addCommand:viewMenu title:@"显示侧边栏" key:@"" name:@"sidebar"];
    NSMenuItem *outlineItem = [self addCommand:viewMenu title:@"大纲" key:@"o" name:@"outline"];
    outlineItem.keyEquivalentModifierMask = NSEventModifierFlagCommand | NSEventModifierFlagShift;
    unichar upArrow = NSUpArrowFunctionKey;
    unichar downArrow = NSDownArrowFunctionKey;
    NSMenuItem *previousHeading = [self addCommand:viewMenu title:@"上一标题" key:[NSString stringWithCharacters:&upArrow length:1] name:@"outlinePrev"];
    previousHeading.keyEquivalentModifierMask = NSEventModifierFlagCommand | NSEventModifierFlagOption;
    NSMenuItem *nextHeading = [self addCommand:viewMenu title:@"下一标题" key:[NSString stringWithCharacters:&downArrow length:1] name:@"outlineNext"];
    nextHeading.keyEquivalentModifierMask = NSEventModifierFlagCommand | NSEventModifierFlagOption;
    NSMenuItem *articlesItem = [self addCommand:viewMenu title:@"文档列表" key:@"" name:@"articles"];
    NSMenuItem *filesItem = [self addCommand:viewMenu title:@"文件树" key:@"" name:@"files"];
    [viewMenu addItem:NSMenuItem.separatorItem];
    [self addItem:viewMenu title:@"窗口置顶" action:@selector(toggleAlwaysOnTop:) key:@"t"];
    [viewMenu addItem:NSMenuItem.separatorItem];
    [self addItem:viewMenu title:@"实际大小" action:@selector(zoomActual:) key:@""];
    [self addItem:viewMenu title:@"放大" action:@selector(zoomIn:) key:@"+"];
    [self addItem:viewMenu title:@"缩小" action:@selector(zoomOut:) key:@"-"];
    [viewMenu addItem:NSMenuItem.separatorItem];
    NSMenuItem *fullScreen = [self addItem:viewMenu title:@"进入全屏" action:@selector(toggleFullScreen:) key:@"f"];
    fullScreen.keyEquivalentModifierMask = NSEventModifierFlagCommand | NSEventModifierFlagControl;
    viewItem.submenu = viewMenu;
    viewItem.title = @"显示";
    [mainMenu addItem:viewItem];

    NSMenuItem *windowItem = [[NSMenuItem alloc] init];
    NSMenu *windowMenu = [[NSMenu alloc] initWithTitle:@"窗口"];
    [windowMenu addItemWithTitle:@"最小化" action:@selector(performMiniaturize:) keyEquivalent:@"m"];
    [windowMenu addItemWithTitle:@"缩放" action:@selector(performZoom:) keyEquivalent:@""];
    [windowMenu addItem:NSMenuItem.separatorItem];
    [windowMenu addItemWithTitle:@"全部置于顶层" action:@selector(arrangeInFront:) keyEquivalent:@""];
    windowItem.submenu = windowMenu;
    windowItem.title = @"窗口";
    [mainMenu addItem:windowItem];
    NSApp.windowsMenu = windowMenu;

    NSMenuItem *helpItem = [[NSMenuItem alloc] init];
    NSMenu *helpMenu = [[NSMenu alloc] initWithTitle:@"帮助"];
    [self addCommand:helpMenu title:@"语法说明" key:@"" name:@"help"];
    [helpMenu addItemWithTitle:@"Markdown 语法网页" action:@selector(openMarkdownReference:) keyEquivalent:@""];
    helpItem.submenu = helpMenu;
    helpItem.title = @"帮助";
    NSApp.helpMenu = helpMenu;
    [mainMenu addItem:helpItem];
    return mainMenu;
}

- (NSMenu *)buildThemeMenu {
    NSMenu *menu = [[NSMenu alloc] initWithTitle:@"主题"];
    NSArray *themes = @[
        @[@"paper", @"素纸"],
        @[@"whitey", @"白"],
        @[@"github", @"Github"],
        @[@"gothic", @"Gothic"],
        @[@"newsprint", @"报刊"],
        @[@"pixyll", @"Pixyll"],
        @[@"night", @"夜色"],
        @[@"ink", @"松烟"],
        @[@"press", @"钤印"]
    ];
    NSString *current = [TYSetting.shared valueForKey:@"theme"] ?: @"paper";
    for (NSArray *pair in themes) {
        NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:pair[1] action:@selector(selectTheme:) keyEquivalent:@""];
        item.target = self;
        item.representedObject = pair[0];
        item.state = [pair[0] isEqualToString:current] ? NSControlStateValueOn : NSControlStateValueOff;
        [menu addItem:item];
    }
    return menu;
}

- (void)rebuildRecent {
    if (!self.recentMenu) { return; }
    [self.recentMenu removeAllItems];
    NSArray *recent = [TYSetting.shared valueForKey:@"recentFiles"];
    if (![recent isKindOfClass:NSArray.class] || !recent.count) {
        NSMenuItem *empty = [[NSMenuItem alloc] initWithTitle:@"没有最近文件" action:NULL keyEquivalent:@""];
        empty.enabled = NO;
        [self.recentMenu addItem:empty];
        return;
    }
    for (id entry in recent) {
        if (![entry isKindOfClass:NSString.class]) { continue; }
        NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:[(NSString *)entry lastPathComponent] action:@selector(openRecent:) keyEquivalent:@""];
        item.target = self;
        item.representedObject = entry;
        [self.recentMenu addItem:item];
    }
    [self.recentMenu addItem:NSMenuItem.separatorItem];
    [self addItem:self.recentMenu title:@"清除记录" action:@selector(clearRecent:) key:@""];
}

#pragma mark - Actions

- (void)runCommand:(NSMenuItem *)sender {
    NSString *name = [sender.representedObject isKindOfClass:NSString.class] ? sender.representedObject : @"";
    if (!name.length) { return; }
    NSEvent *event = NSApp.currentEvent;
    NSEventModifierFlags flags = event.modifierFlags & NSEventModifierFlagDeviceIndependentFlagsMask;
    BOOL chordKey = event.type == NSEventTypeKeyDown && (flags & NSEventModifierFlagCommand) &&
        !(flags & (NSEventModifierFlagShift | NSEventModifierFlagOption | NSEventModifierFlagControl));
    if (chordKey && [name isEqualToString:@"selectAll"]) { name = @"aigcA"; }
    else if (chordKey && [name isEqualToString:@"em"]) { name = @"aigcI"; }
    NSString *script = [NSString stringWithFormat:@"window.mojian && window.mojian.command(%@)",
                        [self jsString:name]];
    [[self frontWindowController] evaluateScript:script];
}

/// Reflects the sidebar state in the 显示 menu, so the checkmark always
/// matches what the window is actually showing.
- (void)updateMenuState:(NSDictionary *)state {
    if (![state isKindOfClass:NSDictionary.class]) { return; }
    NSString *panel = [state[@"panel"] isKindOfClass:NSString.class] ? state[@"panel"] : @"";
    BOOL sidebarOn = [state[@"sidebar"] boolValue];
    NSMenu *mainMenu = NSApp.mainMenu;
    for (NSMenuItem *item in mainMenu.itemArray) {
        if (![item.submenu isKindOfClass:NSMenu.class]) { continue; }
        if (![item.submenu.title isEqualToString:@"显示"]) { continue; }
        for (NSMenuItem *child in item.submenu.itemArray) {
            NSString *name = [child.representedObject isKindOfClass:NSString.class] ? child.representedObject : @"";
            if ([name isEqualToString:@"sidebar"]) {
                child.title = sidebarOn ? @"隐藏侧边栏" : @"显示侧边栏";
            } else if ([name isEqualToString:@"outline"]) {
                child.state = (sidebarOn && [panel isEqualToString:@"outline"]) ? NSControlStateValueOn : NSControlStateValueOff;
            } else if ([name isEqualToString:@"articles"]) {
                child.state = (sidebarOn && [panel isEqualToString:@"articles"]) ? NSControlStateValueOn : NSControlStateValueOff;
            } else if ([name isEqualToString:@"files"]) {
                child.state = (sidebarOn && [panel isEqualToString:@"files"]) ? NSControlStateValueOn : NSControlStateValueOff;
            }
        }
    }
}

- (NSString *)jsString:(NSString *)text {
    NSData *data = [NSJSONSerialization dataWithJSONObject:@[text ?: @""] options:0 error:nil];
    NSString *json = [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding] ?: @"[\"\"]";
    if (json.length >= 2) {
        return [json substringWithRange:NSMakeRange(1, json.length - 2)];
    }
    return @"\"\"";
}

- (void)newDocument:(id)sender { [self openWindowWithPath:nil]; }

- (void)openDocument:(id)sender {
    [NSApp activateIgnoringOtherApps:YES];
    NSOpenPanel *panel = [NSOpenPanel openPanel];
    panel.allowedFileTypes = @[@"md", @"markdown", @"txt"];
    panel.allowsMultipleSelection = NO;
    panel.canChooseDirectories = NO;
    [panel center];
    NSWindow *host = [self frontWindowController].window;
    if (host.isVisible) {
        [panel beginSheetModalForWindow:host completionHandler:^(NSModalResponse result) {
            if (result != NSModalResponseOK) { return; }
            [self openWindowWithPath:panel.URL.path];
        }];
        return;
    }
    if ([panel runModal] != NSModalResponseOK) { return; }
    [self openWindowWithPath:panel.URL.path];
}

- (void)openRecent:(NSMenuItem *)sender {
    NSString *path = [sender.representedObject isKindOfClass:NSString.class] ? sender.representedObject : nil;
    if (!path.length) { return; }
    if (![[NSFileManager defaultManager] fileExistsAtPath:path]) {
        NSAlert *alert = [[NSAlert alloc] init];
        alert.messageText = @"文件已经不在了";
        alert.informativeText = path;
        [alert addButtonWithTitle:@"好"];
        [alert runModal];
        return;
    }
    [self openWindowWithPath:path];
}

- (void)clearRecent:(id)sender {
    [TYSetting.shared setValue:@[] forKey:@"recentFiles"];
    [self rebuildRecent];
}

- (void)closeDocument:(id)sender { [[self frontWindowController] close]; }
- (void)saveDocument:(id)sender { [[self frontWindowController] saveDocument:sender]; }
- (void)saveDocumentAs:(id)sender { [[self frontWindowController] saveDocumentAs:sender]; }

- (void)revealDocument:(id)sender {
    NSString *path = [self frontWindowController].documentPath;
    if (!path.length) { return; }
    [NSWorkspace.sharedWorkspace activateFileViewerSelectingURLs:@[[NSURL fileURLWithPath:path]]];
}

- (void)exportHTML:(id)sender { [[self frontWindowController] exportHTMLWithoutStyles:NO]; }
- (void)exportHTMLPlain:(id)sender { [[self frontWindowController] exportHTMLWithoutStyles:YES]; }
- (void)exportPDF:(id)sender { [[self frontWindowController] exportPDF:sender]; }
- (void)exportDocx:(id)sender { [[self frontWindowController] exportDocx:sender]; }

- (void)printDocument:(id)sender {
    TYWindowController *controller = [self frontWindowController];
    if (!controller.webView) { return; }
    NSPrintOperation *operation = [NSPrintOperation printOperationWithView:controller.webView];
    operation.jobTitle = controller.window.title;
    [operation runOperation];
}

- (void)selectTheme:(NSMenuItem *)sender {
    NSString *theme = [sender.representedObject isKindOfClass:NSString.class] ? sender.representedObject : @"paper";
    [TYSetting.shared setValue:theme forKey:@"theme"];
    for (NSMenuItem *item in sender.menu.itemArray) {
        item.state = item == sender ? NSControlStateValueOn : NSControlStateValueOff;
    }
    NSString *script = [NSString stringWithFormat:@"window.mojian && window.mojian.setTheme(%@)", [self jsString:theme]];
    [[self frontWindowController] evaluateScript:script];
}

- (void)toggleAlwaysOnTop:(NSMenuItem *)sender {
    NSWindow *window = [self frontWindowController].window;
    if (!window) { return; }
    BOOL floating = window.level != NSFloatingWindowLevel;
    window.level = floating ? NSFloatingWindowLevel : NSNormalWindowLevel;
    sender.state = floating ? NSControlStateValueOn : NSControlStateValueOff;
}

- (void)zoomIn:(id)sender {
    WKWebView *webView = self.frontWindowController.webView;
    webView.pageZoom = webView.pageZoom + 0.1;
}

- (void)zoomOut:(id)sender {
    WKWebView *webView = self.frontWindowController.webView;
    webView.pageZoom = MAX(0.5, webView.pageZoom - 0.1);
}

- (void)zoomActual:(id)sender {
    self.frontWindowController.webView.pageZoom = 1.0;
}

- (void)toggleFullScreen:(id)sender {
    [self.frontWindowController.window toggleFullScreen:sender];
}

- (void)showPreferences:(id)sender {
    NSAlert *alert = [[NSAlert alloc] init];
    alert.messageText = @"偏好设置";
    alert.informativeText = @"主题在「格式」菜单里切换。下面是正文字号。";
    NSSlider *slider = [NSSlider sliderWithTarget:nil action:nil];
    slider.minValue = 14;
    slider.maxValue = 28;
    NSNumber *current = [TYSetting.shared valueForKey:@"fontSize"];
    slider.doubleValue = [current isKindOfClass:NSNumber.class] ? current.doubleValue : 18;
    slider.frame = NSMakeRect(0, 0, 240, 24);
    alert.accessoryView = slider;
    [alert addButtonWithTitle:@"好"];
    if ([alert runModal] != NSAlertFirstButtonReturn) { return; }
    NSInteger size = (NSInteger)llround(slider.doubleValue);
    [TYSetting.shared setValue:@(size) forKey:@"fontSize"];
    NSString *script = [NSString stringWithFormat:@"window.mojian && window.mojian.setFontSize(%ld)", (long)size];
    [[self frontWindowController] evaluateScript:script];
}

- (void)showAbout:(id)sender {
    NSAlert *alert = [[NSAlert alloc] init];
    alert.messageText = TYProductName;
    NSString *version = [[NSBundle mainBundle] objectForInfoDictionaryKey:@"CFBundleShortVersionString"] ?: @"1.0";
    alert.informativeText = [NSString stringWithFormat:@"版本 %@\n\n本地 Markdown 编辑器。\n公式使用 KaTeX，图表使用 Mermaid，二者均为 MIT 许可。", version];
    [alert addButtonWithTitle:@"好"];
    [alert runModal];
}

- (void)openMarkdownReference:(id)sender {
    [NSWorkspace.sharedWorkspace openURL:[NSURL URLWithString:@"https://daringfireball.net/projects/markdown/syntax/"]];
}

@end
