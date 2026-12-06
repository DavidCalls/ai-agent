#import <Foundation/Foundation.h>
#import "TYPolishStream.h"
@interface TYPolishStream (RequestTesting)
+ (NSDictionary *)requestBodyForURL:(NSURL *)url model:(NSString *)model messages:(NSArray *)messages;
@end
int main(void){@autoreleasepool{
 NSDictionary *body=[TYPolishStream requestBodyForURL:[NSURL URLWithString:@"https://api.deepseek.com/v1/chat/completions"] model:@"deepseek-v4-pro" messages:@[]];
 if(![body[@"thinking"][@"type"] isEqual:@"disabled"]||![body[@"stream"] boolValue])return 1;
 NSDictionary *other=[TYPolishStream requestBodyForURL:[NSURL URLWithString:@"https://example.test/v1/chat/completions"] model:@"other" messages:@[]];
 if(other[@"thinking"])return 1;
 puts("ok native DeepSeek non-thinking request and provider isolation");return 0;
}}
