//
//  TYAppDelegate.h
//

#import <Cocoa/Cocoa.h>

NS_ASSUME_NONNULL_BEGIN

@interface TYAppDelegate : NSObject <NSApplicationDelegate>

/// Reflects the sidebar state in the 显示 menu.
- (void)updateMenuState:(NSDictionary *)state;

@end

NS_ASSUME_NONNULL_END
