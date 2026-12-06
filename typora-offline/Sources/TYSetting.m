//
//  TYSetting.m
//

#import "TYSetting.h"

@implementation TYSetting

+ (instancetype)shared {
    static TYSetting *shared;
    static dispatch_once_t onceToken;
    dispatch_once(&onceToken, ^{ shared = [TYSetting new]; });
    return shared;
}

/// The preferences suite the app reads.
///
/// A test can point the app at its own suite with the MOJIAN_PREFS
/// environment variable, so running the tests never touches the settings
/// of the real app.
+ (NSUserDefaults *)defaults {
    NSString *suite = NSProcessInfo.processInfo.environment[@"MOJIAN_PREFS"];
    if (suite.length) {
        NSUserDefaults *scoped = [[NSUserDefaults alloc] initWithSuiteName:suite];
        if (scoped) { return scoped; }
    }
    return NSUserDefaults.standardUserDefaults;
}

- (nullable id)valueForKey:(NSString *)key {
    if (!key.length) { return nil; }
    return [[TYSetting defaults] objectForKey:key];
}

- (void)setValue:(nullable id)value forKey:(NSString *)key {
    if (!key.length) { return; }
    if (value == nil) {
        [[TYSetting defaults] removeObjectForKey:key];
    } else {
        [[TYSetting defaults] setObject:value forKey:key];
    }
}

@end
