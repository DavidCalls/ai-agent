#import <Foundation/Foundation.h>
#import "TYPolishStream.h"
int main(int argc, const char *argv[]) {
    @autoreleasepool {
        if (argc < 2) return 2;
        int failures = 0;
        for (NSString *route in @[@"sse", @"json", @"status500"]) {
            __block BOOL done = NO;
            __block BOOL success = NO;
            __block NSString *result = nil;
            NSString *base = [NSString stringWithFormat:@"http://127.0.0.1:%s/%@", argv[1], route];
            @autoreleasepool {
                [TYPolishCheck runWithBase:base key:@"test" model:@"test" completion:^(BOOL ok, NSString *message) {
                    @synchronized (route) { success = ok; result = message; done = YES; }
                }];
            }
            NSDate *deadline = [NSDate dateWithTimeIntervalSinceNow:3];
            while (deadline.timeIntervalSinceNow > 0) {
                @synchronized (route) { if (done) break; }
                [NSThread sleepForTimeInterval:0.02];
            }
            @synchronized (route) {
                BOOL expected = ![route isEqualToString:@"status500"];
                BOOL pass = done && success == expected && result.length > 0;
                if (!expected) pass = pass && [result containsString:@"500"];
                fprintf(pass ? stdout : stderr, "%s connection check %s completed with expected result\n", pass ? "ok" : "FAIL", route.UTF8String);
                if (!pass) failures++;
            }
        }
        return failures ? 1 : 0;
    }
}
