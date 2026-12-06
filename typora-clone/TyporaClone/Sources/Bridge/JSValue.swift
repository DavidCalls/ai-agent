import Foundation

/// Lightweight JSON-ish value type used to shuttle data across the native ⇄ JS bridge.
///
/// The renderer (`TypeMark/appsrc/main.js`) speaks plain JSON. The native side
/// occasionally needs to represent "missing" versus "null", which JSON cannot
/// express, so this enum mirrors the semantics the original `YPObject` family of
/// classes provided in the reference binary.
enum JSValue {
    case undefined
    case null
    case bool(Bool)
    case int(Int)
    case double(Double)
    case string(String)
    case array([JSValue])
    case object([String: JSValue])

    // MARK: - Conversions

    var isUndefined: Bool { if case .undefined = self { return true }; return false }

    var boolValue: Bool {
        switch self {
        case .bool(let b): return b
        case .int(let i): return i != 0
        case .double(let d): return d != 0
        case .string(let s): return !(s.isEmpty || s == "0" || s.lowercased() == "false")
        case .null, .undefined: return false
        case .array(let a): return !a.isEmpty
        case .object(let o): return !o.isEmpty
        }
    }

    var intValue: Int {
        switch self {
        case .int(let i): return i
        case .double(let d): return Int(d)
        case .bool(let b): return b ? 1 : 0
        case .string(let s): return Int(s) ?? 0
        default: return 0
        }
    }

    var doubleValue: Double {
        switch self {
        case .double(let d): return d
        case .int(let i): return Double(i)
        case .bool(let b): return b ? 1 : 0
        case .string(let s): return Double(s) ?? 0
        default: return 0
        }
    }

    var stringValue: String {
        switch self {
        case .string(let s): return s
        case .int(let i): return String(i)
        case .double(let d): return String(d)
        case .bool(let b): return b ? "true" : "false"
        case .null: return ""
        case .undefined: return ""
        case .array(let a): return a.map(\.stringValue).joined(separator: ",")
        case .object(let o):
            return o.keys.sorted().map { "\($0)=\(o[$0]!.stringValue)" }.joined(separator: ",")
        }
    }

    var arrayValue: [JSValue] {
        if case .array(let a) = self { return a }
        return []
    }

    var objectValue: [String: JSValue] {
        if case .object(let o) = self { return o }
        return [:]
    }

    /// Subscript access that tolerates a missing key (returns `.undefined`).
    subscript(key: String) -> JSValue {
        get { objectValue[key] ?? .undefined }
        set {
            var o = objectValue
            o[key] = newValue
            self = .object(o)
        }
    }

    /// Reads `self[key]` as an optional string — `nil` when absent or null.
    func optionalString(_ key: String) -> String? {
        let v = self[key]
        switch v {
        case .undefined, .null: return nil
        case .string(let s): return s
        default: return v.stringValue
        }
    }

    func optionalBool(_ key: String) -> Bool? {
        let v = self[key]
        switch v {
        case .undefined, .null: return nil
        case .bool(let b): return b
        default: return v.boolValue
        }
    }

    func optionalInt(_ key: String) -> Int? {
        let v = self[key]
        switch v {
        case .undefined, .null: return nil
        case .int(let i): return i
        default: return v.intValue
        }
    }

    func optionalArray(_ key: String) -> [JSValue]? {
        let v = self[key]
        if case .array(let a) = v { return a }
        if case .undefined = v { return nil }
        if case .null = v { return nil }
        return []
    }

    // MARK: - JSON bridging

    init(json: Any?) {
        guard let any = json else { self = .undefined; return }
        switch any {
        case is NSNull: self = .null
        case let n as NSNumber:
            // Distinguish boolean NSNumber(0/1) from numeric.
            if CFGetTypeID(n) == CFBooleanGetTypeID() {
                self = .bool(n.boolValue)
            } else if let i = Int(exactly: n) {
                self = .int(i)
            } else {
                self = .double(n.doubleValue)
            }
        case let s as String: self = .string(s)
        case let a as [Any]: self = .array(a.map { JSValue(json: $0) })
        case let d as [String: Any]: self = .object(d.mapValues { JSValue(json: $0) })
        default: self = .undefined
        }
    }

    var jsonObject: Any {
        switch self {
        case .undefined: return NSNull()
        case .null: return NSNull()
        case .bool(let b): return NSNumber(value: b)
        case .int(let i): return NSNumber(value: i)
        case .double(let d): return NSNumber(value: d)
        case .string(let s): return s
        case .array(let a): return a.map(\.jsonObject)
        case .object(let o):
            var out: [String: Any] = [:]
            for (k, v) in o { out[k] = v.jsonObject }
            return out
        }
    }

    /// Serializes to a JSON string suitable for `evaluateJavaScript`.
    var jsonString: String {
        let obj = jsonObject
        if JSONSerialization.isValidJSONObject(obj),
           let data = try? JSONSerialization.data(withJSONObject: obj, options: [.sortedKeys]),
           let s = String(data: data, encoding: .utf8) {
            return s
        }
        return "null"
    }
}

// MARK: - Convenience constructors

extension JSValue {
    static func of(_ v: String) -> JSValue { .string(v) }
    static func of(_ v: Int) -> JSValue { .int(v) }
    static func of(_ v: Bool) -> JSValue { .bool(v) }
    static func of(_ v: Double) -> JSValue { .double(v) }
    static func of(_ v: [String]) -> JSValue { .array(v.map { .string($0) }) }

    static func object(_ pairs: [String: JSValue]) -> JSValue { .object(pairs) }
}
