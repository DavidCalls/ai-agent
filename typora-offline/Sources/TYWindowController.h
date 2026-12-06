//
//  TYWindowController.h
//  One document window. The page is the editor we ship ourselves.
//

#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>
#import "TYPolishStream.h"

NS_ASSUME_NONNULL_BEGIN

@interface TYWindowController : NSWindowController <WKUIDelegate, WKScriptMessageHandler, WKNavigationDelegate, NSWindowDelegate, TYPolishStreamDelegate>

@property (nonatomic, strong, readonly) WKWebView *webView;
@property (nonatomic, copy, nullable) NSString *documentPath;

- (instancetype)initWithDocumentPath:(nullable NSString *)path;
- (void)openDocumentAtPath:(nullable NSString *)path;
- (void)evaluateScript:(NSString *)script;
- (void)exportHTMLWithoutStyles:(BOOL)withoutStyles;
- (void)exportPDF:(id)sender;
- (void)exportDocx:(id)sender;
- (void)saveDocument:(nullable id)sender;
- (void)saveDocumentAs:(nullable id)sender;
- (void)insertPlainText:(NSString *)text;

@end

NS_ASSUME_NONNULL_END
