//
//  TYPolishStream.h
//
//  Talks to a chat completion endpoint.
//
//  Two things are needed from the endpoint:
//
//    * a whole answer, which is what the polish uses
//    * a short check, which is what the 「测试连接」 button uses
//
//  The wire format is detected from the answer itself, so a server that
//  streams and a server that does not are both handled.
//
//  Two wire formats are supported:
//
//    * Server-Sent Events — lines of `data: {...}` terminated by a blank
//      line, ending with `data: [DONE]`.
//    * Plain JSON — the whole body is one chat-completion object.
//
//  Streaming is asked for first (`"stream": true`). A server that ignores
//  the flag still works, because the same reader handles a plain body.
//

#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

@class TYPolishStream;

@protocol TYPolishStreamDelegate <NSObject>

/// A piece of assistant text. May be empty for keep-alive frames.
- (void)polishStream:(TYPolishStream *)stream didReceiveText:(NSString *)text;

/// The request finished. `error` is nil on success.
- (void)polishStream:(TYPolishStream *)stream didFinishWithError:(nullable NSError *)error;

@optional
- (void)polishStream:(TYPolishStream *)stream didChangePhase:(NSString *)phase;
@end

@interface TYPolishStream : NSObject
+ (NSDictionary *)modelPolicyForURL:(nullable NSURL *)url model:(NSString *)model;

/// The object that receives the text and the final result.
///
/// This is held weakly, so the owner must keep itself alive for the length
/// of the request. The stream keeps itself alive until the request ends.
@property (nonatomic, weak, nullable) id<TYPolishStreamDelegate> delegate;

/// Text accumulated so far.
@property (nonatomic, readonly, copy) NSString *text;

/// The status code the server answered with, or 0 when it never answered.
@property (nonatomic, readonly, assign) NSInteger status;

/// Starts the request. `messages` is an array of `@{@"role": ..., @"content": ...}`.
- (void)startWithURL:(NSURL *)url
                  key:(NSString *)key
                model:(NSString *)model
            messages:(NSArray<NSDictionary *> *)messages;

/// Stops the request. The delegate will not be called afterwards.
- (void)cancel;

@end

/// Checks that the endpoint, the key and the model all work.
///
/// It sends the shortest possible request and reports what came back:
/// the model name, a short piece of the answer, and how long it took.
/// The errors are written for the reader, not for a log.
@interface TYPolishCheck : NSObject

/// Runs the check. `completion` is called with the message to show and
/// whether it succeeded.
+ (void)runWithBase:(NSString *)base
                 key:(NSString *)key
               model:(NSString *)model
          completion:(void (^)(BOOL ok, NSString *message))completion;

@end

NS_ASSUME_NONNULL_END
