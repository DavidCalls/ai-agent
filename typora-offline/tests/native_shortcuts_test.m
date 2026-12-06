#import <Cocoa/Cocoa.h>
#import "TYAppDelegate.h"
@interface TYAppDelegate (MenuTesting)
- (NSMenu *)buildMainMenu;
@end
int main(int argc,const char*argv[]){@autoreleasepool{
 if(argc!=2)return 2;[NSApplication sharedApplication];
 TYAppDelegate *delegate=[[TYAppDelegate alloc]init];NSMenu *main=[delegate buildMainMenu];NSMenu *paragraph=nil;
 for(NSMenuItem *item in main.itemArray)if([item.title isEqualToString:@"段落"])paragraph=item.submenu;
 NSData *data=[NSData dataWithContentsOfFile:[NSString stringWithUTF8String:argv[1]]];NSArray *shortcuts=[NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
 int found=0,failures=0;
 for(NSDictionary *binding in shortcuts){BOOL matched=NO;for(NSMenuItem *item in paragraph.itemArray){if(![item.representedObject isEqual:binding[@"command"]])continue;NSString *key=[binding[@"key"] isEqual:@"Enter"]?@"\r":binding[@"key"];NSEventModifierFlags flags=NSEventModifierFlagCommand;if([binding[@"alt"]boolValue])flags|=NSEventModifierFlagOption;if([binding[@"shift"]boolValue])flags|=NSEventModifierFlagShift;matched=[item.keyEquivalent isEqual:key]&&item.keyEquivalentModifierMask==flags;break;}if(matched)found++;else{failures++;fprintf(stderr,"FAIL native menu shortcut %s\n",[binding[@"command"]UTF8String]);}}
 printf("native paragraph menu shortcuts: %d/%lu\n",found,(unsigned long)shortcuts.count);return failures||found!=26?1:0;
}}
