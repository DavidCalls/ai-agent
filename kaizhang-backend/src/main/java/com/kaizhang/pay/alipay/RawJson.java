package com.kaizhang.pay.alipay;

/**
 * 从原始报文里截取某个节点的<b>原始</b> JSON 片段。
 *
 * <p>为什么需要它：支付宝的响应验签，验的是 {@code xxx_response} 节点在报文里的
 * <b>原样字符串</b>。我们自己的 JSON 解析器会把对象重新序列化一遍（空格、转义都可能变），
 * 拿重新序列化的结果去验签一定失败。
 *
 * <p>官方 SDK 也是这么干的（{@code AlipaySignature.extractSignContent}）。
 */
final class RawJson {

    private RawJson() {
    }

    /**
     * 取出 {@code key} 这个顶层节点的原始 JSON 片段（对象或字符串，含首尾括号/引号）。
     *
     * @return 找不到就返回 null
     */
    static String extractObject(String raw, String key) {
        if (raw == null || key == null) {
            return null;
        }
        int i = 0;
        int depth = 0;
        int n = raw.length();
        while (i < n) {
            char c = raw.charAt(i);
            if (c == '"') {
                int end = stringEnd(raw, i);
                String token = raw.substring(i, Math.min(end + 1, n));
                i = end + 1;
                if (depth == 1 && token.equals("\"" + key + "\"")) {
                    int j = i;
                    while (j < n && Character.isWhitespace(raw.charAt(j))) {
                        j++;
                    }
                    if (j < n && raw.charAt(j) == ':') {
                        j++;
                        while (j < n && Character.isWhitespace(raw.charAt(j))) {
                            j++;
                        }
                        if (j < n && raw.charAt(j) == '{') {
                            return raw.substring(j, objectEnd(raw, j) + 1);
                        }
                        if (j < n && raw.charAt(j) == '"') {
                            return raw.substring(j, stringEnd(raw, j) + 1);
                        }
                    }
                }
                continue;
            }
            if (c == '{' || c == '[') {
                depth++;
            } else if (c == '}' || c == ']') {
                depth--;
            }
            i++;
        }
        return null;
    }

    /** 返回字符串结束引号的下标。 */
    private static int stringEnd(String raw, int start) {
        int i = start + 1;
        int n = raw.length();
        while (i < n) {
            char c = raw.charAt(i);
            if (c == '\\') {
                i += 2;
                continue;
            }
            if (c == '"') {
                return i;
            }
            i++;
        }
        return n;
    }

    /** 返回与 {@code start} 处 '{' 配对的 '}' 的下标。 */
    private static int objectEnd(String raw, int start) {
        int depth = 0;
        int i = start;
        int n = raw.length();
        while (i < n) {
            char c = raw.charAt(i);
            if (c == '"') {
                i = stringEnd(raw, i) + 1;
                continue;
            }
            if (c == '{') {
                depth++;
            } else if (c == '}') {
                depth--;
                if (depth == 0) {
                    return i;
                }
            }
            i++;
        }
        return n - 1;
    }
}
