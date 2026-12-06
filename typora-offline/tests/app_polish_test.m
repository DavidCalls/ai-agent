//
//  app_polish_test.m
//  Drives the shipped app and checks that a polish request comes back as
//  streamed text.
//
//  This is the test that catches a broken polish chain end to end: it runs
//  the real app against a local stub, asks the page to polish, and waits
//  for the answer to arrive.
//
//  Usage: clang ... app_polish_test.m && ./app_polish_test <stub-port> <app-path>
//

#import <Cocoa/Cocoa.h>

static int failures = 0;

static void check(BOOL condition, NSString *message) {
    if (condition) {
        fprintf(stdout, "ok  %s\n", [message UTF8String]);
    } else {
        fprintf(stderr, "FAIL %s\n", [message UTF8String]);
        failures += 1;
    }
}

/// Reads a file, or nil when it is not there yet.
static NSString *readFile(NSString *path) {
    NSData *data = [NSData dataWithContentsOfFile:path];
    if (!data.length) { return nil; }
    return [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding];
}

/// The state the page reported, as a dictionary.
static NSDictionary *pageState(void) {
    NSString *text = readFile(@"/tmp/mojian-doc.json");
    if (!text.length) { return nil; }
    id json = [NSJSONSerialization JSONObjectWithData:[text dataUsingEncoding:NSUTF8StringEncoding]
                                               options:0
                                                 error:nil];
    if (![json isKindOfClass:NSDictionary.class]) { return nil; }
    return (NSDictionary *)json;
}

int main(int argc, const char *argv[]) {
    @autoreleasepool {
        setvbuf(stdout, NULL, _IONBF, 0);
        if (argc < 3) {
            fprintf(stderr, "usage: %s <stub-port> <app-path>\n", argv[0]);
            return 2;
        }
        NSString *port = [NSString stringWithUTF8String:argv[1]];
        NSString *appPath = [NSString stringWithUTF8String:argv[2]];
        NSString *binary = [appPath stringByAppendingPathComponent:@"Contents/MacOS/Mojian"];

        // The app reads its settings from the user defaults. A test suite of
        // its own is used, so the settings of the real app are never
        // touched.
        NSString *suite = [NSString stringWithFormat:@"app.mojian.editor.test.%@", port];
        NSUserDefaults *defaults = [[NSUserDefaults alloc] initWithSuiteName:suite];
        [defaults setObject:[NSString stringWithFormat:@"http://127.0.0.1:%@/sse", port]
                    forKey:@"aiBase"];
        [defaults setObject:@"test-key" forKey:@"aiKey"];
        [defaults setObject:@"test-model" forKey:@"aiModel"];
        [defaults synchronize];

        // The app writes the page state here; it is removed so only this
        // run is read.
        [NSFileManager.defaultManager removeItemAtPath:@"/tmp/mojian-doc.json" error:nil];

        // The app reopens the last file, so a file with some text is
        // written and pointed at. The polish is then started from the AIGC
        // menu, which does not need any keystroke permission.
        NSString *docPath = @"/tmp/mojian-app-polish-test.md";
        [@"# 春日偶成\n\n今天天气很好，我们去公园里散步。\n" writeToFile:docPath
                                                        atomically:YES
                                                  encoding:NSUTF8StringEncoding
                                                     error:nil];
        [defaults setObject:docPath forKey:@"lastOpenedFile"];
        [defaults synchronize];

        NSTask *task = [[NSTask alloc] init];
        task.launchPath = binary;
        // The app is pointed at the test suite, so the settings of the real
        // app stay as they are.
        NSMutableDictionary *environment =
            [@{@"PATH": @"/usr/bin:/bin:/usr/sbin:/sbin"} mutableCopy];
        environment[@"MOJIAN_PREFS"] = suite;
        task.environment = environment;
        [task launch];

        // Wait for the window to open and the page to report.
        NSDate *deadline = [NSDate dateWithTimeIntervalSinceNow:12];
        while ([deadline timeIntervalSinceNow] > 0 && !pageState()) {
            [NSThread sleepForTimeInterval:0.4];
        }
        NSDictionary *state = pageState();
        check(state != nil, @"页面报告了状态");
        if (!state) {
            [task terminate];
            [task waitUntilExit];
            return 1;
        }
        check([state[@"shown"] length] > 0, @"文档内容已经载入");

        // Start the polish from the AIGC menu.
        NSAppleScript *script = [[NSAppleScript alloc] initWithSource:
            @"tell application \"System Events\"\n"
             "  tell process \"Mojian\"\n"
             "    set frontmost to true\n"
             "    delay 0.3\n"
             "    click menu item \"润色（⌘A + I）\" of menu 1 of menu bar item \"AIGC\" of menu bar 1\n"
             "  end tell\n"
             "end tell"];
        NSAppleEventDescriptor *result = [script executeAndReturnError:nil];
        (void)result;

        // Wait for the answer.
        deadline = [NSDate dateWithTimeIntervalSinceNow:20];
        NSDictionary *polish = nil;
        while ([deadline timeIntervalSinceNow] > 0) {
            state = pageState();
            polish = state[@"polish"];
            if ([polish isKindOfClass:NSDictionary.class] && [polish[@"done"] boolValue]) { break; }
            [NSThread sleepForTimeInterval:0.4];
        }
        [task terminate];
        [task waitUntilExit];

        check([polish isKindOfClass:NSDictionary.class], @"页面报告了润色状态");
        if (![polish isKindOfClass:NSDictionary.class]) { return 1; }

        NSInteger chunks = [polish[@"chunks"] integerValue];
        NSString *error = polish[@"error"] ?: @"";
        NSInteger chars = [polish[@"chars"] integerValue];

        fprintf(stdout, "polish: chunks=%ld chars=%ld error=%s\n",
                (long)chunks, (long)chars, error.UTF8String);

        check(error.length == 0, @"润色没有报错");
        check(chunks >= 2, @"文字是分块送到的");
        check(chars > 0, @"收到了文字");
    }
    if (failures) {
        fprintf(stderr, "%d check(s) failed\n", failures);
        return 1;
    }
    fprintf(stdout, "app polish checks passed\n");
    return 0;
}
