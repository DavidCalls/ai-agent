//
//  main.m
//  墨笺 — markdown editor shell.
//

#import <Cocoa/Cocoa.h>
#import "TYAppDelegate.h"

int main(int argc, const char *argv[]) {
    @autoreleasepool {
        NSApplication *application = NSApplication.sharedApplication;
        TYAppDelegate *delegate = [TYAppDelegate new];
        application.delegate = delegate;
        [application setActivationPolicy:NSApplicationActivationPolicyRegular];
        [application run];
    }
    return 0;
}
