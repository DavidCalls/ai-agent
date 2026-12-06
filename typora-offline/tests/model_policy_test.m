#import <Foundation/Foundation.h>
#import "TYPolishStream.h"
@interface TYPolishStream (PolicyTesting)
+ (NSDictionary *)modelPolicyForURL:(NSURL *)url model:(NSString *)model;
@end
int main(int argc,const char*argv[]){@autoreleasepool{
 if(argc!=2)return 2;
 NSData *data=[NSData dataWithContentsOfFile:[NSString stringWithUTF8String:argv[1]]];NSArray *cases=[NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
 int failures=0;
 for(NSDictionary *item in cases){NSDictionary *policy=[TYPolishStream modelPolicyForURL:[NSURL URLWithString:item[@"endpoint"]] model:item[@"model"]];BOOL pass=[item[@"blocked"] boolValue] ? [policy[@"error"] length]>0 : [(policy[@"params"]?:@{}) isEqual:item[@"params"]];fprintf(pass?stdout:stderr,"%s native model policy %s\n",pass?"ok":"FAIL",[item[@"model"] UTF8String]);if(!pass)failures++;}
 return failures?1:0;
}}
