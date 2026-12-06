//
//  polish_stream_e2e_test.m
//  Drives the real TYPolishStream class against a live HTTP server.
//
//  The unit test checks the frame rules in isolation. This one checks that
//  the class actually talks to a server: it must request a stream, it must
//  deliver the text as frames arrive, and it must report the right failure
//  for a server that answers with an error status.
//
//  Usage: clang ... polish_stream_e2e_test.m TYPolishStream.m && ./polish_stream_e2e_test <port>
//

#import <Foundation/Foundation.h>
#import "TYPolishStream.h"

static int failures = 0;

static void check(BOOL condition, NSString *message) {
    if (condition) {
        fprintf(stdout, "ok  %s\n", [message UTF8String]);
    } else {
        fprintf(stderr, "FAIL %s\n", [message UTF8String]);
        failures += 1;
    }
}

/// Collects everything the stream reports.
///
/// The delegate is called on the session's queue, so every field is guarded
/// by a lock and the waiter is woken with a condition.
@interface Collector : NSObject <TYPolishStreamDelegate>
@property (nonatomic, strong) NSLock *lock;
@property (nonatomic, strong) NSCondition *condition;
@property (nonatomic, strong) NSMutableString *text;
@property (nonatomic, strong) NSMutableArray<NSString *> *chunks;
@property (nonatomic, strong) NSError *error;
@property (nonatomic, assign) BOOL finished;
@property (nonatomic, assign) BOOL sawWaiting;
@property (nonatomic, assign) BOOL textBeforeWaiting;
/// Holds the stream, which otherwise would be gone before the answer
/// arrives: the session keeps its delegate weakly.
@property (nonatomic, strong) TYPolishStream *stream;
@end

@implementation Collector

- (instancetype)init {
    self = [super init];
    if (self) {
        _lock = [[NSLock alloc] init];
        _condition = [[NSCondition alloc] init];
        _text = [NSMutableString string];
        _chunks = [NSMutableArray array];
    }
    return self;
}

- (void)polishStream:(TYPolishStream *)stream didChangePhase:(NSString *)phase {
    [self.lock lock];
    if ([phase isEqualToString:@"waiting"]) { self.sawWaiting = YES; }
    [self.lock unlock];
}

- (void)polishStream:(TYPolishStream *)stream didReceiveText:(NSString *)text {
    [self.lock lock];
    if (!self.sawWaiting) { self.textBeforeWaiting = YES; }
    [self.text appendString:text];
    [self.chunks addObject:text];
    [self.lock unlock];
}

- (void)polishStream:(TYPolishStream *)stream didFinishWithError:(NSError *)error {
    [self.lock lock];
    self.error = error;
    self.finished = YES;
    [self.condition broadcast];
    [self.lock unlock];
}

/// Waits until the stream finishes, or the timeout runs out.
- (BOOL)waitForFinish:(NSTimeInterval)timeout {
    NSDate *deadline = [NSDate dateWithTimeIntervalSinceNow:timeout];
    [self.condition lock];
    while (!self.finished && [deadline timeIntervalSinceNow] > 0) {
        [self.condition waitUntilDate:[NSDate dateWithTimeIntervalSinceNow:0.05]];
    }
    BOOL done = self.finished;
    [self.condition unlock];
    return done;
}

/// The text received so far.
- (NSString *)received {
    [self.lock lock];
    NSString *value = [self.text copy];
    [self.lock unlock];
    return value;
}

/// The chunks received so far.
- (NSArray<NSString *> *)receivedChunks {
    [self.lock lock];
    NSArray *value = [self.chunks copy];
    [self.lock unlock];
    return value;
}

/// The error the stream finished with.
- (NSError *)failure {
    [self.lock lock];
    NSError *value = self.error;
    [self.lock unlock];
    return value;
}

@end

/// The port the stub server listens on.
static NSString *stubPort = nil;

/// Runs one request and waits for the stream to finish.
static Collector *runStream(NSString *path, NSTimeInterval timeout) {
    NSString *base = [NSString stringWithFormat:@"http://127.0.0.1:%@", stubPort];
    NSURL *url = [NSURL URLWithString:[base stringByAppendingString:path]];
    TYPolishStream *stream = [[TYPolishStream alloc] init];
    Collector *collector = [[Collector alloc] init];
    collector.stream = stream;
    stream.delegate = collector;

    NSArray *messages = @[@{@"role": @"user", @"content": @"润色一下"}];
    [stream startWithURL:url key:@"test-key" model:@"test-model" messages:messages];

    [collector waitForFinish:timeout];
    return collector;
}

int main(int argc, const char *argv[]) {
    @autoreleasepool {
        setvbuf(stdout, NULL, _IONBF, 0);
        if (argc < 2) {
            fprintf(stderr, "usage: %s <port>\n", argv[0]);
            return 2;
        }
        stubPort = [NSString stringWithUTF8String:argv[1]];

        Collector *sse = runStream(@"/sse", 8);
        check([sse waitForFinish:0.1], @"sse 请求能结束");
        check([sse failure] == nil, @"sse 请求没有报错");
        check([[sse received] containsString:@"庭前芍药妖无格"], @"sse 收到第一段文字");
        check([[sse received] containsString:@"唯有牡丹真国色"], @"sse 收到跨包拼接的文字");
        check(sse.sawWaiting && !sse.textBeforeWaiting, @"连接进度在首段文字前送达");
        check([sse receivedChunks].count >= 4, @"sse 分成多块送达");

        Collector *json = runStream(@"/json", 8);
        check([json waitForFinish:0.1], @"json 请求能结束");
        check([json failure] == nil, @"json 请求没有报错");
        check([[json received] containsString:@"庭前芍药妖无格"], @"json 回退收到文字");

        // A server that answers with an error status must report that status,
        // not a bare zero.
        Collector *bad = runStream(@"/status500", 8);
        check([bad waitForFinish:0.1], @"错误状态能结束");
        check([bad failure] != nil, @"错误状态有错误");
        check([[bad failure].localizedDescription containsString:@"500"], @"错误状态带上了真实状态码");
        check(![[bad failure].localizedDescription containsString:@"返回 0"], @"错误状态不是 0");

        // A 404 must say so, the way the old code did.
        Collector *missing = runStream(@"/status404", 8);
        check([missing waitForFinish:0.1], @"404 能结束");
        check([missing failure] != nil, @"404 有错误");
        check([[missing failure].localizedDescription containsString:@"404"], @"404 带上了状态码");

        // The server must have been asked for a stream.
        Collector *echo = runStream(@"/echo", 8);
        check([echo waitForFinish:0.1], @"echo 能结束");
        check([[echo received] containsString:@"\"stream\": true"], @"请求里带了 stream:true");
        check([[echo received] containsString:@"test-model"], @"请求里带了模型名");
    }
    if (failures) {
        fprintf(stderr, "%d check(s) failed\n", failures);
        return 1;
    }
    fprintf(stdout, "polish stream end-to-end checks passed\n");
    return 0;
}
