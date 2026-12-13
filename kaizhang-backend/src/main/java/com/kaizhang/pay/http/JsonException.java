package com.kaizhang.pay.http;

/** JSON 解析失败。 */
public class JsonException extends RuntimeException {

    public JsonException(String message) {
        super(message);
    }
}
