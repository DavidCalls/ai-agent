#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>
int main(int argc, const char *argv[]) {
 @autoreleasepool {
  if (argc != 3) return 2;
  [NSApplication sharedApplication];
  [NSApp setActivationPolicy:NSApplicationActivationPolicyAccessory];
  [NSApp finishLaunching];
  NSWindow *window = [[NSWindow alloc] initWithContentRect:NSMakeRect(100,100,1100,780) styleMask:NSWindowStyleMaskTitled backing:NSBackingStoreBuffered defer:NO];
  WKWebView *web = [[WKWebView alloc] initWithFrame:window.contentView.bounds];
  window.contentView = web;
  [window makeKeyAndOrderFront:nil];
  NSURL *url = [NSURL fileURLWithPath:[NSString stringWithUTF8String:argv[1]]];
  [web loadFileURL:url allowingReadAccessToURL:[url URLByDeletingLastPathComponent]];
  NSString *script = [NSString stringWithContentsOfFile:[NSString stringWithUTF8String:argv[2]] encoding:NSUTF8StringEncoding error:nil];
  __block BOOL busy = NO, started = NO, done = NO;
  __block int status = 1;
  NSDate *deadline = [NSDate dateWithTimeIntervalSinceNow:30];
  while (!done && deadline.timeIntervalSinceNow > 0) {
   if (!busy) {
    busy=YES;
    NSString *probe=started ? @"window.__viewportTestResult || null" : @"typeof window.mojian === 'object'";
    [web evaluateJavaScript:probe completionHandler:^(id result, NSError *error) {
     busy=NO;
     if (!started && [result respondsToSelector:@selector(boolValue)] && [result boolValue]) {
      started=YES;
      [web evaluateJavaScript:script completionHandler:^(id value, NSError *failure) {
       if (failure) { fprintf(stderr,"%s\n",failure.localizedDescription.UTF8String);done=YES; }
      }];
     } else if (started && [result isKindOfClass:NSDictionary.class]) {
      NSData *data=[NSJSONSerialization dataWithJSONObject:result options:NSJSONWritingPrettyPrinted error:nil];
      puts([[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding].UTF8String);
      status=[result[@"ok"] boolValue] ? 0 : 1;done=YES;
     }
    }];
   }
   [[NSRunLoop currentRunLoop] runUntilDate:[NSDate dateWithTimeIntervalSinceNow:0.05]];
  }
  if (!done) fprintf(stderr,"WebKit test timed out\n");
  [window orderOut:nil];
  return status;
 }
}
