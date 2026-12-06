//
//  TYPolishStream.m
//

#import "TYPolishStream.h"
#include "TYModelPolicies.inc"

static NSString * const TYPolishStreamErrorDomain = @"app.mojian.polish";

@interface TYPolishStream () <NSURLSessionDataDelegate>
@property (nonatomic, strong) NSURLSession *session;
@property (nonatomic, strong) NSURLSessionDataTask *task;
@property (nonatomic, strong) NSMutableData *buffer;
@property (nonatomic, strong) NSMutableData *rawBody;
@property (nonatomic, copy) NSString *text;
@property (nonatomic, assign) BOOL cancelled;
@property (nonatomic, assign) BOOL finished;
@property (nonatomic, assign) NSInteger status;
@property (nonatomic, copy) NSString *requestURL;
/// Keeps the stream alive while the request runs. The session holds its
/// delegate weakly, so without this the stream could be gone before the
/// first byte arrives.
@property (nonatomic, strong, nullable) TYPolishStream *selfKeepAlive;
@end

@implementation TYPolishStream

- (instancetype)init {
    self = [super init];
    if (self) {
        _buffer = [NSMutableData data];
        _rawBody = [NSMutableData data];
        _text = @"";
        _status = 0;
    }
    return self;
}

- (void)dealloc {
    [_task cancel];
}

#pragma mark - Request

+ (NSDictionary *)modelPolicyForURL:(NSURL *)url model:(NSString *)model {
    static NSDictionary *config;
    static dispatch_once_t once;
    dispatch_once(&once, ^{
        NSData *data = [[NSString stringWithUTF8String:TYModelPoliciesJSON] dataUsingEncoding:NSUTF8StringEncoding];
        config = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    });
    for (NSDictionary *rule in config[@"rules"]) {
        BOOL matches = YES;
        for (NSString *field in @[@"host", @"model"]) {
            NSString *pattern = rule[field];
            if (!pattern) { continue; }
            NSString *value = [field isEqualToString:@"host"] ? (url.host ?: @"") : (model ?: @"");
            NSRegularExpression *regex = [NSRegularExpression regularExpressionWithPattern:pattern options:NSRegularExpressionCaseInsensitive error:nil];
            if (![regex firstMatchInString:value options:0 range:NSMakeRange(0, value.length)]) { matches = NO; break; }
        }
        if (matches) { return rule; }
    }
    return @{@"params": @{}, @"note": config[@"fallbackNote"] ?: @"未识别思考设置"};
}

+ (NSDictionary *)requestBodyForURL:(NSURL *)url model:(NSString *)model messages:(NSArray *)messages {
    NSMutableDictionary *body = [@{@"model": model ?: @"", @"messages": messages ?: @[], @"stream": @YES} mutableCopy];
    [body addEntriesFromDictionary:[self modelPolicyForURL:url model:model][@"params"] ?: @{}];
    return body;
}

- (void)startWithURL:(NSURL *)url
                  key:(NSString *)key
                model:(NSString *)model
            messages:(NSArray<NSDictionary *> *)messages {
    NSString *policyError = [TYPolishStream modelPolicyForURL:url model:model][@"error"];
    if (policyError.length) {
        [self reportError:[self errorWithCode:-3 message:policyError]];
        return;
    }
    NSMutableURLRequest *request = [NSMutableURLRequest requestWithURL:url];
    request.HTTPMethod = @"POST";
    request.timeoutInterval = 30;
    request.HTTPShouldHandleCookies = NO;
    self.requestURL = url.absoluteString ?: @"";

    NSDictionary *body = [TYPolishStream requestBodyForURL:url model:model messages:messages];
    NSError *encodeError = nil;
    NSData *payload = [NSJSONSerialization dataWithJSONObject:body options:0 error:&encodeError];
    if (encodeError || !payload.length) {
        [self reportError:[self errorWithCode:-1 message:@"润色请求没有组好，原文没有改动。"]];
        return;
    }
    request.HTTPBody = payload;
    [request setValue:@"application/json" forHTTPHeaderField:@"Content-Type"];
    [request setValue:@"text/event-stream" forHTTPHeaderField:@"Accept"];
    if (key.length) {
        [request setValue:[@"Bearer " stringByAppendingString:key] forHTTPHeaderField:@"Authorization"];
    }

    NSURLSessionConfiguration *configuration = [NSURLSessionConfiguration ephemeralSessionConfiguration];
    configuration.timeoutIntervalForRequest = 30;
    configuration.timeoutIntervalForResource = 300;
    // The session holds its delegate weakly, so the stream keeps itself
    // alive until the request ends.
    self.selfKeepAlive = self;
    // The delegate is bound to the session, so the task is created without one.
    self.session = [NSURLSession sessionWithConfiguration:configuration delegate:self delegateQueue:nil];
    self.task = [self.session dataTaskWithRequest:request];
    [self.task resume];
}

- (void)cancel {
    self.cancelled = YES;
    [self.task cancel];
}

- (NSError *)errorWithCode:(NSInteger)code message:(NSString *)message {
    return [NSError errorWithDomain:TYPolishStreamErrorDomain
                               code:code
                           userInfo:@{NSLocalizedDescriptionKey: message ?: @"模型没有完成润色。"}];
}

- (void)reportError:(NSError *)error {
    if (self.finished || self.cancelled) { return; }
    self.finished = YES;
    id<TYPolishStreamDelegate> delegate = self.delegate;
    [delegate polishStream:self didFinishWithError:error];
    [self releaseSelf];
}

- (void)reportSuccess {
    if (self.finished || self.cancelled) { return; }
    self.finished = YES;
    id<TYPolishStreamDelegate> delegate = self.delegate;
    [delegate polishStream:self didFinishWithError:nil];
    [self releaseSelf];
}

/// Lets go of the self-reference that kept the stream alive.
- (void)releaseSelf {
    self.selfKeepAlive = nil;
}

#pragma mark - URLSession delegate

- (void)URLSession:(NSURLSession *)session
          dataTask:(NSURLSessionDataTask *)dataTask
didReceiveResponse:(NSURLResponse *)response
 completionHandler:(void (^)(NSURLSessionResponseDisposition))completionHandler {
    // This is the data-task variant. The task-level one is not called for a
    // data task, and without this the task waits forever for a disposition.
    [self readStatusFromResponse:response];
    if (self.status >= 200 && self.status < 300 && [self.delegate respondsToSelector:@selector(polishStream:didChangePhase:)]) {
        [self.delegate polishStream:self didChangePhase:@"waiting"];
    }
    // The response is allowed even for an error status, so the body can be
    // read and the real status reported to the editor.
    completionHandler(NSURLSessionResponseAllow);
}

- (void)URLSession:(NSURLSession *)session
          dataTask:(NSURLSessionDataTask *)dataTask
    didReceiveData:(NSData *)data {
    if (self.cancelled) { return; }
    // The response delegate is not always called, so the status is taken
    // from the task here as well.
    [self readStatusFromResponse:dataTask.response];
    [self.rawBody appendData:data];
    // The body is parsed as it arrives, whatever the server called the
    // content type. A streamed body starts with "data:" lines; a plain
    // body is one JSON object.
    [self.buffer appendData:data];
    [self drainBuffer];
}

- (void)URLSession:(NSURLSession *)session
              task:(NSURLSessionTask *)task
didCompleteWithError:(NSError *)error {
    if (self.cancelled) { return; }
    if (error) {
        if (error.code == NSURLErrorCancelled) { return; }
        NSString *reason = error.localizedDescription ?: @"";
        if (reason.length > 60) { reason = [[reason substringToIndex:60] stringByAppendingString:@"…"]; }
        NSString *message = (error.code == NSURLErrorTimedOut)
            ? @"润色超时，原文没有改动。"
            : [NSString stringWithFormat:@"模型没有连上：%@ 原文没有改动。", reason];
        if (error.code <= NSURLErrorSecureConnectionFailed && error.code >= NSURLErrorClientCertificateRequired) {
            message = [NSString stringWithFormat:@"TLS 安全连接失败（%ld）：%@ 原文没有改动。", (long)error.code, reason];
        }
        [self reportError:[self errorWithCode:error.code message:message]];
        return;
    }
    // The status may not have been seen in didReceiveResponse:, so it is
    // read again from the task.
    [self readStatusFromResponse:task.response];
    if (self.status == 0) {
        // Some servers answer an error with a body but no response object
        // on the task. The status is unknown then, so it is reported as an
        // unknown failure rather than as a bare zero.
        [self reportError:[self errorWithCode:-1
                                     message:@"模型没有返回结果，原文没有改动。"]];
        return;
    }

    if (self.status < 200 || self.status >= 300) {
        [self reportError:[self errorWithCode:self.status
                                     message:[self errorMessageForStatus:self.status]]];
        return;
    }
    // Flush whatever is left in the buffer.
    [self drainBuffer];
    if (!self.text.length) {
        // The body may be a plain JSON object that never looked like a frame.
        // The text is delivered as one chunk, so the editor sees it the same
        // way it sees a streamed answer.
        NSString *body = [[NSString alloc] initWithData:self.rawBody encoding:NSUTF8StringEncoding] ?: @"";
        NSString *text = [self textFromPlainJSON:body];
        if (text.length) {
            self.text = text;
            id<TYPolishStreamDelegate> delegate = self.delegate;
            [delegate polishStream:self didReceiveText:text];
            [self reportSuccess];
            return;
        }
        [self reportError:[self errorWithCode:-2 message:@"模型没有返回文字，原文没有改动。"]];
        return;
    }
    [self reportSuccess];
}

#pragma mark - Response details

/// Reads the status code from a response, if there is one.
- (void)readStatusFromResponse:(NSURLResponse *)response {
    if (![response isKindOfClass:NSHTTPURLResponse.class]) { return; }
    NSHTTPURLResponse *http = (NSHTTPURLResponse *)response;
    self.status = http.statusCode;
}

#pragma mark - Parsing

/// Pulls complete lines out of the buffer and handles them.
///
/// Two shapes are handled:
///   * a line beginning with "data:" is one frame of a streamed answer
///   * anything else is part of a plain JSON body, which is read whole
- (void)drainBuffer {
    while (YES) {
        NSRange newline = [self.buffer rangeOfData:[NSData dataWithBytes:"\n" length:1]
                                           options:0
                                             range:NSMakeRange(0, self.buffer.length)];
        if (newline.location == NSNotFound) { break; }
        NSData *lineData = [self.buffer subdataWithRange:NSMakeRange(0, newline.location)];
        [self.buffer replaceBytesInRange:NSMakeRange(0, newline.location + 1) withBytes:NULL length:0];
        NSString *line = [[NSString alloc] initWithData:lineData encoding:NSUTF8StringEncoding];
        if (!line) { continue; }
        if ([line hasSuffix:@"\r"]) { line = [line substringToIndex:line.length - 1]; }
        [self handleLine:line];
    }
}

- (void)handleLine:(NSString *)line {
    if (!line.length) { return; }
    if ([line hasPrefix:@":"]) { return; }           // SSE comment / keep-alive
    if ([line isEqualToString:@"data: [DONE]"]) { return; }
    if (![line hasPrefix:@"data:"]) { return; }
    NSString *payload = [line substringFromIndex:5];
    payload = [payload stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];
    if (!payload.length) { return; }
    [self consumeJSON:payload];
}

/// Handles one JSON payload: either a stream chunk or a full completion object.
- (void)consumeJSON:(NSString *)payload {
    NSData *data = [payload dataUsingEncoding:NSUTF8StringEncoding];
    if (!data.length) { return; }
    id json = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    if (![json isKindOfClass:NSDictionary.class]) { return; }
    NSDictionary *object = (NSDictionary *)json;

    // A stream chunk looks like {"choices":[{"delta":{"content":"..."}}]}.
    // A full object looks like {"choices":[{"message":{"content":"..."}}]}.
    id choices = object[@"choices"];
    if (![choices isKindOfClass:NSArray.class] || ![choices count]) { return; }
    id first = choices[0];
    if (![first isKindOfClass:NSDictionary.class]) { return; }
    NSDictionary *choice = (NSDictionary *)first;

    NSString *content = nil;
    id delta = choice[@"delta"];
    if ([delta isKindOfClass:NSDictionary.class]) {
        content = [self stringFromContent:((NSDictionary *)delta)[@"content"]];
    }
    if (!content.length) {
        id message = choice[@"message"];
        if ([message isKindOfClass:NSDictionary.class]) {
            content = [self stringFromContent:((NSDictionary *)message)[@"content"]];
        }
    }
    if (!content.length) {
        // Some gateways put the text at the top level of the choice.
        content = [self stringFromContent:choice[@"text"]];
    }
    if (!content.length) { return; }

    self.text = [self.text stringByAppendingString:content];
    id<TYPolishStreamDelegate> delegate = self.delegate;
    [delegate polishStream:self didReceiveText:content];
}

/// Content may be a plain string or an array of `{text: ...}` parts.
- (nullable NSString *)stringFromContent:(id)content {
    if ([content isKindOfClass:NSString.class]) { return (NSString *)content; }
    if ([content isKindOfClass:NSArray.class]) {
        NSMutableString *joined = [NSMutableString string];
        for (id part in (NSArray *)content) {
            if ([part isKindOfClass:NSDictionary.class]) {
                NSString *text = ((NSDictionary *)part)[@"text"];
                if ([text isKindOfClass:NSString.class]) { [joined appendString:text]; }
            }
        }
        return joined.length ? joined : nil;
    }
    return nil;
}

#pragma mark - Failure messages

/// Builds the message for an error status, reading the body when the server
/// explained what went wrong.
- (NSString *)errorMessageForStatus:(NSInteger)status {
    if (status == 404) {
        return [NSString stringWithFormat:@"接口不存在：%@。请填写完整接口地址，程序会原样请求。原文没有改动。", self.requestURL ?: @""];
    }
    NSString *detail = nil;
    NSString *body = [[NSString alloc] initWithData:self.rawBody encoding:NSUTF8StringEncoding] ?: @"";
    id json = nil;
    if (body.length) {
        json = [NSJSONSerialization JSONObjectWithData:self.rawBody options:0 error:nil];
    }
    if ([json isKindOfClass:NSDictionary.class]) {
        id error = ((NSDictionary *)json)[@"error"];
        if ([error isKindOfClass:NSDictionary.class] && [error[@"message"] isKindOfClass:NSString.class]) {
            detail = error[@"message"];
        } else if ([error isKindOfClass:NSString.class]) {
            detail = error;
        } else if ([((NSDictionary *)json)[@"message"] isKindOfClass:NSString.class]) {
            detail = ((NSDictionary *)json)[@"message"];
        }
    }
    if (!detail.length && body.length && body.length < 200) {
        // A plain-text body is often the reason.
        detail = [body stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    }
    if (detail.length > 180) { detail = [[detail substringToIndex:180] stringByAppendingString:@"…"]; }
    if (detail.length) {
        return [NSString stringWithFormat:@"模型没有完成润色（%ld）：%@ 原文没有改动。", (long)status, detail];
    }
    return [NSString stringWithFormat:@"模型返回 %ld，原文没有改动。", (long)status];
}

/// Reads the assistant text out of a plain chat-completion body.
- (nullable NSString *)textFromPlainJSON:(NSString *)body {
    NSString *trimmed = [body stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if (!trimmed.length) { return nil; }
    id json = [NSJSONSerialization JSONObjectWithData:[trimmed dataUsingEncoding:NSUTF8StringEncoding]
                                               options:0
                                                 error:nil];
    if (![json isKindOfClass:NSDictionary.class]) { return nil; }
    id choices = ((NSDictionary *)json)[@"choices"];
    if (![choices isKindOfClass:NSArray.class] || ![choices count]) { return nil; }
    id first = choices[0];
    if (![first isKindOfClass:NSDictionary.class]) { return nil; }
    NSDictionary *choice = (NSDictionary *)first;
    id message = choice[@"message"];
    if ([message isKindOfClass:NSDictionary.class]) {
        NSString *content = [self stringFromContent:((NSDictionary *)message)[@"content"]];
        if (content.length) { return content; }
    }
    NSString *text = [self stringFromContent:choice[@"text"]];
    if (text.length) { return text; }
    // Some gateways answer with the delta shape even without streaming.
    id delta = choice[@"delta"];
    if ([delta isKindOfClass:NSDictionary.class]) {
        return [self stringFromContent:((NSDictionary *)delta)[@"content"]];
    }
    return nil;
}

@end

// MARK: - Checking the settings

@interface TYPolishCheckRunner : NSObject <TYPolishStreamDelegate>
@property (nonatomic, strong, nullable) TYPolishCheckRunner *selfKeepAlive;
@property (nonatomic, copy) void (^completion)(BOOL ok, NSString *message);
@property (nonatomic, strong) NSMutableString *text;
/// Keeps the stream alive while the check runs. The stream holds the
/// runner weakly, so one of the two has to hold the other.
@property (nonatomic, strong, nullable) TYPolishStream *stream;
@end

@implementation TYPolishCheckRunner

- (instancetype)init {
    self = [super init];
    if (self) {
        _text = [NSMutableString string];
    }
    return self;
}

- (void)polishStream:(TYPolishStream *)stream didReceiveText:(NSString *)text {
    fprintf(stderr, "[check] chunk %.20s\n", [text UTF8String]);
    [self.text appendString:text];
}

- (void)polishStream:(TYPolishStream *)stream didFinishWithError:(NSError *)error {
    fprintf(stderr, "[check] finish err=%s\n", error ? [[error localizedDescription] UTF8String] : "(none)");
    // Retain the weak delegate until the request has delivered its result.
    self.selfKeepAlive = nil;
    self.stream = nil;
    if (error) {
        if (self.completion) {
            self.completion(NO, error.localizedDescription ?: @"连接失败。");
        }
        return;
    }
    NSString *answer = [self.text stringByTrimmingCharactersInSet:
        [NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if (!answer.length) {
        if (self.completion) {
            self.completion(NO, @"模型没有返回文字，换一个模型名试试。");
        }
        return;
    }
    // The answer is cut short, so a long reply does not fill the window.
    NSString *shortAnswer = answer;
    if (shortAnswer.length > 40) {
        shortAnswer = [[shortAnswer substringToIndex:40] stringByAppendingString:@"…"];
    }
    if (self.completion) {
        self.completion(YES, [NSString stringWithFormat:@"连接正常。模型回答：%@", shortAnswer]);
    }
}

@end

@implementation TYPolishCheck

+ (void)runWithBase:(NSString *)base
                 key:(NSString *)key
               model:(NSString *)model
          completion:(void (^)(BOOL ok, NSString *message))completion {
    NSString *text = [base stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    if (!text.length) {
        completion(NO, @"先填写接口地址。");
        return;
    }
    NSURL *url = [NSURL URLWithString:text];
    NSString *scheme = url.scheme.lowercaseString;
    if (!url.host.length || !([scheme isEqualToString:@"https"] || [scheme isEqualToString:@"http"])) {
        completion(NO, @"接口地址不对，要以 http:// 或 https:// 开头。");
        return;
    }
    NSString *keyText = [key stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    if (!keyText.length) {
        completion(NO, @"先填写密钥。");
        return;
    }
    NSString *modelText = [model stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
    if (!modelText.length) {
        completion(NO, @"先填写模型名。");
        return;
    }

    TYPolishCheckRunner *runner = [[TYPolishCheckRunner alloc] init];
    runner.completion = completion;
    runner.selfKeepAlive = runner;

    TYPolishStream *stream = [[TYPolishStream alloc] init];
    stream.delegate = runner;
    // The stream holds the runner weakly, so it is kept alive here until
    // the request ends.
    runner.stream = stream;

    NSArray *messages = @[
        @{@"role": @"user", @"content": @"只回答两个字：你好"}
    ];
    [stream startWithURL:url key:keyText model:modelText messages:messages];
}

@end
