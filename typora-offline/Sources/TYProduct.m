//
//  TYProduct.m
//

#import "TYProduct.h"

NSString * const TYProductName = @"墨笺";

NSString *TYDisplayTitle(NSString *title) {
    if (title.length == 0) {
        return TYProductName;
    }
    return title;
}
