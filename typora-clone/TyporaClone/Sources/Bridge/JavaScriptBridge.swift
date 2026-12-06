import Foundation
import WebKit

/// Native ⇄ JavaScript bridge.
///
/// The wire protocol is dictated by the renderer's bootstrap in
/// `TypeMark/index.html` (reused verbatim from the reference app), so this type
/// mirrors that protocol exactly rather than inventing a new one:
///
/// **Renderer → native** (`window.bridge.callHandler(name, data, cb)`)
/// ```
/// { "data": <payload>,
///   "callbackId": "cb_<n>_<ms>",   // present only when a response is expected
///   "handlerName": "<name>" }
/// ```
/// delivered through `webkit.messageHandlers["_bridge"].postMessage(...)`.
///
/// **Native → renderer**
/// ```
/// { "handlerName": "<name>",
///   "data": <payload>,
///   "callbackId": "<id>" }          // request a response back
/// ```
/// or
/// ```
/// { "responseId": "<id>",
///   "responseData": <payload> }    // deliver a response to a pending callback
/// ```
/// injected via `window._handleMessageFromObjC(<json string>)`.
///
/// A handler registered by the renderer under name `X` is a *native→renderer*
/// handler; a `callHandler("X")` from the renderer is a *native-side* handler.
final class JavaScriptBridge: NSObject {

    /// Registry of native-side handlers, keyed by the `handlerName` the renderer uses.
    private var nativeHandlers: [String: (JSValue, @escaping (JSValue) -> Void) -> Void] = [:]

    /// Registry of renderer-side handlers the native side may call.
    private var rendererHandlers: Set<String> = []

    private weak var webView: WKWebView?

    /// Serializes access to the handler table (calls arrive on the main thread,
    /// but responses may be scheduled from background queues).
    private let lock = NSLock()

    private let messageHandlerName = "_bridge"

    // MARK: - Lifecycle

    init(webView: WKWebView) {
        self.webView = webView
        super.init()
    }

    /// Installs the WKScriptMessageHandler. Must be called after the web view is
    /// created and before the page loads.
    func attach() {
        let controller = WKUserContentController()
        controller.add(self, name: messageHandlerName)
        webView?.configuration.userContentController = controller
    }

    func detach() {
        webView?.configuration.userContentController.removeScriptMessageHandler(forName: messageHandlerName)
    }

    // MARK: - Registration

    /// Registers a native-side handler. `name` is what the renderer passes to
    /// `bridge.callHandler(name, data, callback)`.
    func register(_ name: String, handler: @escaping (JSValue, @escaping (JSValue) -> Void) -> Void) {
        lock.lock(); defer { lock.unlock() }
        nativeHandlers[name] = handler
    }

    /// Registers a native-side handler that produces a value synchronously.
    /// The result is delivered through the optional response callback.
    func register(_ name: String, handler: @escaping (JSValue) -> JSValue) {
        register(name) { data, reply in
            reply(handler(data))
        }
    }

    /// Registers a native-side handler that performs a side effect only.
    func register(_ name: String, handler: @escaping (JSValue) -> Void) {
        register(name) { data, _ in handler(data) }
    }

    /// Notes that the renderer has registered a handler it can be called on.
    func noteRendererHandler(_ name: String) {
        lock.lock(); defer { lock.unlock() }
        rendererHandlers.insert(name)
    }

    func hasRendererHandler(_ name: String) -> Bool {
        lock.lock(); defer { lock.unlock() }
        return rendererHandlers.contains(name)
    }

    // MARK: - Native → renderer

    /// Calls a handler that the renderer registered, delivering the payload.
    /// The renderer may answer via the `responseCallback`.
    @discardableResult
    func callRenderer(_ name: String, data: JSValue = .undefined, completion: ((JSValue) -> Void)? = nil) -> Bool {
        guard let webView else { return false }
        var message: [String: Any] = ["handlerName": name, "data": data.jsonObject]
        let callbackId = "native_cb_\(UUID().uuidString)"
        message["callbackId"] = callbackId
        let payload = JSValue.object(["payload": .object(message)]).jsonString
        DispatchQueue.main.async {
            webView.evaluateJavaScript("window._handleMessageFromObjC(\(payload))") { _, error in
                if let error {
                    NSLog("[Bridge] callRenderer(\(name)) failed: \(error.localizedDescription)")
                }
            }
        }
        if let completion {
            pendingResponses[callbackId] = completion
        }
        return true
    }

    /// Delivers a response to a renderer-issued `callHandler` that asked for one.
    func reply(toCallbackId callbackId: String, data: JSValue) {
        guard let webView else { return }
        let message: [String: Any] = ["responseId": callbackId, "responseData": data.jsonObject]
        let payload = JSValue.object(message).jsonString
        DispatchQueue.main.async {
            webView.evaluateJavaScript("window._handleMessageFromObjC(\(payload))")
        }
    }

    /// Pending renderer→native response callbacks, keyed by callback id.
    private var pendingResponses: [String: (JSValue) -> Void] = [:]

    // MARK: - Evaluated script

    /// Runs JavaScript in the renderer.
    func evaluate(_ script: String, completion: ((Any?, Error?) -> Void)? = nil) {
        DispatchQueue.main.async { [weak self] in
            guard let self, let webView = self.webView else { return }
            webView.evaluateJavaScript(script) { value, error in
                completion?(value, error)
            }
        }
    }
}

// MARK: - WKScriptMessageHandler

extension JavaScriptBridge: WKScriptMessageHandler {

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard message.name == messageHandlerName else { return }

        let body = message.body
        guard let dict = body as? [String: Any] else { return }

        let handlerName = dict["handlerName"] as? String ?? ""
        let data = JSValue(json: dict["data"])
        let callbackId = dict["callbackId"] as? String

        lock.lock()
        let handler = nativeHandlers[handlerName]
        lock.unlock()

        guard let handler else {
            NSLog("[Bridge] no native handler for '\(handlerName)'")
            if let callbackId { reply(toCallbackId: callbackId, data: .null) }
            return
        }

        handler(data) { [weak self] response in
            if let callbackId {
                self?.reply(toCallbackId: callbackId, data: response)
            }
        }
    }
}
