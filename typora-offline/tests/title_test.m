//
//  title_test.m
//

#import <Foundation/Foundation.h>
#import "TYProduct.h"

static int failures = 0;

static void expect(NSString *got, NSString *want, const char *name) {
    if ([got isEqualToString:want]) {
        return;
    }
    failures++;
    fprintf(stderr, "FAIL %s\n  got  %s\n  want %s\n",
            name,
            got.UTF8String ?: "(null)",
            want.UTF8String ?: "(null)");
}

int main(void) {
    @autoreleasepool {
        expect(TYDisplayTitle(nil), @"墨笺", "nil");
        expect(TYDisplayTitle(@""), @"墨笺", "empty");
        expect(TYDisplayTitle(@"readme"), @"readme", "name");
        expect(TYDisplayTitle(@"笔记"), @"笔记", "chinese");
        if (![TYProductName isEqualToString:@"墨笺"]) {
            failures++;
            fprintf(stderr, "FAIL product name\n");
        }
    }
    if (failures) {
        fprintf(stderr, "%d title checks failed\n", failures);
        return 1;
    }
    printf("title checks passed\n");
    return 0;
}
