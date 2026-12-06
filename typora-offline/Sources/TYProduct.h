//
//  TYProduct.h
//

#import <Foundation/Foundation.h>

FOUNDATION_EXPORT NSString * const _Nonnull TYProductName;

/// Empty titles become the product name. Any other title is kept.
FOUNDATION_EXPORT NSString * _Nonnull TYDisplayTitle(NSString * _Nullable title);
