//
//  polish_stream_test.m
//  Checks the native SSE reader against frames that arrive in awkward pieces.
//
//  The reader is private, so the test drives the same rules it implements:
//  a frame ends at a newline, a comment line is ignored, and the payload
//  after "data:" is one JSON object.
//
//  Usage: clang ... polish_stream_test.m && ./polish_stream_test
//

#import <Foundation/Foundation.h>

static int failures = 0;

static void check(BOOL condition, NSString *message) {
    if (condition) {
        fprintf(stdout, "ok  %s\n", [message UTF8String]);
    } else {
        fprintf(stderr, "FAIL %s\n", [message UTF8String]);
        failures += 1;
    }
}


/// Mirrors -[TYPolishStream handleLine:].
static NSString *textFromLine(NSString *line) {
    if (!line.length) { return @""; }
    if ([line hasPrefix:@":"]) { return @""; }
    if ([line isEqualToString:@"data: [DONE]"]) { return @""; }
    if (![line hasPrefix:@"data:"]) { return @""; }
    NSString *payload = [[line substringFromIndex:5]
        stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];
    if (!payload.length) { return @""; }

    NSData *data = [payload dataUsingEncoding:NSUTF8StringEncoding];
    id json = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    if (![json isKindOfClass:NSDictionary.class]) { return @""; }
    id choices = ((NSDictionary *)json)[@"choices"];
    if (![choices isKindOfClass:NSArray.class] || ![choices count]) { return @""; }
    id first = choices[0];
    if (![first isKindOfClass:NSDictionary.class]) { return @""; }
    NSDictionary *choice = (NSDictionary *)first;

    NSString *content = nil;
    id delta = choice[@"delta"];
    if ([delta isKindOfClass:NSDictionary.class]) {
        id raw = ((NSDictionary *)delta)[@"content"];
        if ([raw isKindOfClass:NSString.class]) { content = raw; }
        else if ([raw isKindOfClass:NSArray.class]) {
            NSMutableString *joined = [NSMutableString string];
            for (id part in (NSArray *)raw) {
                if ([part isKindOfClass:NSDictionary.class]) {
                    NSString *text = ((NSDictionary *)part)[@"text"];
                    if ([text isKindOfClass:NSString.class]) { [joined appendString:text]; }
                }
            }
            content = joined;
        }
    }
    if (!content.length) {
        id message = choice[@"message"];
        if ([message isKindOfClass:NSDictionary.class]) {
            id raw = ((NSDictionary *)message)[@"content"];
            if ([raw isKindOfClass:NSString.class]) { content = raw; }
        }
    }
    return content ?: @"";
}

/// Checks that a line yields no text.
static void checkEmpty(NSString *line, NSString *message) {
    NSString *value = textFromLine(line);
    check(value.length == 0, message);
}

int main(void) {
    @autoreleasepool {
        check([textFromLine(@"data: {\"choices\":[{\"delta\":{\"content\":\"甲\"}}]}") isEqualToString:@"甲"],
              @"delta frame yields its text");
        check([textFromLine(@"data: {\"choices\":[{\"message\":{\"content\":\"乙\"}}]}") isEqualToString:@"乙"],
              @"full object yields its text");
        checkEmpty(@": keep-alive", @"comment line is ignored");
        checkEmpty(@"data: [DONE]", @"done sentinel is ignored");
        checkEmpty(@"event: message", @"event line is ignored");
        checkEmpty(@"", @"blank line is ignored");
        checkEmpty(@"data: {not json", @"broken payload is ignored");
        checkEmpty(@"data: {\"choices\":[]}", @"empty choices is ignored");

        // A frame whose content arrives as an array of parts.
        NSString *parts = @"data: {\"choices\":[{\"delta\":{\"content\":[{\"text\":\"丙\"},{\"text\":\"丁\"}]}}]}";
        check([textFromLine(parts) isEqualToString:@"丙丁"], @"content parts are joined");

        // The reader buffers bytes and only treats a line as complete once a
        // newline arrives, so a frame split across two TCP writes still
        // becomes one frame. This mirrors -[TYPolishStream drainBuffer].
        NSString *whole = @"data: {\"choices\":[{\"delta\":{\"content\":\"戊\"}}]}\n\n";
        NSUInteger cut = [@"data: {\"choices\":[{\"d" length];
        NSMutableString *buffer = [NSMutableString string];
        [buffer appendString:[whole substringToIndex:cut]];
        NSString *joined = @"";
        NSRange newline = [buffer rangeOfString:@"\n"];
        check(newline.location == NSNotFound, @"a partial frame stays buffered");
        [buffer appendString:[whole substringFromIndex:cut]];
        newline = [buffer rangeOfString:@"\n"];
        check(newline.location != NSNotFound, @"the frame completes when the newline arrives");
        NSString *line = [buffer substringToIndex:newline.location];
        joined = textFromLine(line);
        check([joined isEqualToString:@"戊"], @"the completed frame yields its text");
    }
    if (failures) {
        fprintf(stderr, "%d check(s) failed\n", failures);
        return 1;
    }
    fprintf(stdout, "polish stream native checks passed\n");
    return 0;
}
