// Checks the polish stream parsing rules against a local stub server.
//
// The native hosts (Objective-C and Go) each carry their own SSE parser.
// This file exercises the same rules from the editor side, so a change to
// the frame format cannot silently break one end only.
//
// Usage: MODE=sse PORT=8899 node tests/polish_stream.test.js

const http = require("http");

const mode = process.env.MODE || "sse";
const port = Number(process.env.PORT || 0);

function fail(message) {
    console.error("FAIL " + message);
    process.exit(1);
}

// The frame rules the native parsers implement.
function unwrapPolish(text) {
    var trimmed = String(text || "").replace(/^\uFEFF/, "").trim();
    trimmed = trimmed.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
    trimmed = trimmed.replace(/^<think>[\s\S]*$/i, "").trim();
    var fence = /^```(?:markdown|md|text)?[ \t]*\n?([\s\S]*?)\n?```$/.exec(trimmed);
    return fence ? fence[1].trim() : trimmed;
}

function splitPolish(raw) {
    var text = unwrapPolish(raw);
    var mark = text.indexOf("<<<MARKDOWN>>>");
    if (mark === -1) { return { markdown: text, notes: "" }; }
    var body = text.slice(mark + "<<<MARKDOWN>>>".length).trim();
    var notes = "";
    var cut = body.indexOf("<<<NOTES>>>");
    if (cut !== -1) {
        notes = body.slice(cut + "<<<NOTES>>>".length).trim();
        body = body.slice(0, cut).trim();
    }
    return {
        markdown: body.replace(/<<<\/?(?:MARKDOWN|NOTES)>>>/g, "").trim(),
        notes: notes.replace(/<<<\/?(?:MARKDOWN|NOTES)>>>/g, "").trim()
    };
}

function contentText(content) {
    if (typeof content === "string") { return content; }
    if (Array.isArray(content)) {
        var joined = "";
        for (var i = 0; i < content.length; i += 1) {
            var piece = content[i];
            if (piece && typeof piece.text === "string") { joined += piece.text; }
        }
        return joined;
    }
    return "";
}

// Parses one SSE frame payload, matching the native extractors.
function frameText(payload) {
    var object;
    try { object = JSON.parse(payload); } catch (e) { return ""; }
    if (!object || !Array.isArray(object.choices) || !object.choices.length) { return ""; }
    var choice = object.choices[0] || {};
    if (choice.delta) {
        var fromDelta = contentText(choice.delta.content);
        if (fromDelta) { return fromDelta; }
    }
    if (choice.message) {
        var fromMessage = contentText(choice.message.content);
        if (fromMessage) { return fromMessage; }
    }
    return contentText(choice.text);
}

// Buffers bytes and yields complete frames, like the native readers.
function makeReader() {
    var buffer = "";
    return {
        push: function (chunk) {
            buffer += chunk;
            var frames = [];
            var index;
            while ((index = buffer.indexOf("\n")) !== -1) {
                var line = buffer.slice(0, index).replace(/\r$/, "");
                buffer = buffer.slice(index + 1);
                if (!line) { continue; }
                if (line.charAt(0) === ":") { continue; }
                if (line === "data: [DONE]") { continue; }
                if (line.indexOf("data:") !== 0) { continue; }
                frames.push(line.slice(5).trim());
            }
            return frames;
        }
    };
}

const request = http.request({
    hostname: "127.0.0.1",
    port: port,
    path: "/v1/chat/completions",
    method: "POST",
    headers: { "Content-Type": "application/json" }
}, function (response) {
    var reader = makeReader();
    var text = "";
    var frames = 0;

    response.setEncoding("utf8");
    var isStream = String(response.headers["content-type"] || "").indexOf("text/event-stream") !== -1;
    response.on("data", function (chunk) {
        if (!isStream) {
            // Plain JSON: the whole body is one completion object.
            text += chunk;
            return;
        }
        var payloads = reader.push(chunk);
        for (var i = 0; i < payloads.length; i += 1) {
            frames += 1;
            text += frameText(payloads[i]);
        }
    });
    response.on("end", function () {
        if (mode === "json") {
            // The server ignored "stream": true and answered in one piece.
            var whole = JSON.parse(text);
            var wholeText = contentText(((whole.choices || [])[0] || {}).message
                ? whole.choices[0].message.content : "");
            if (wholeText.indexOf("庭前芍药妖无格") === -1) { fail("json fallback lost the text"); }
            console.log(wholeText);
            return;
        }
        // The frames must arrive as separate reads, so a chunk split across
        // two TCP writes still yields one frame.
        if (mode === "sse") {
            if (frames < 4) { fail("expected at least 4 frames, got " + frames); }
            if (text.indexOf("庭前芍药妖无格") === -1) { fail("missing first poem line"); }
            if (text.indexOf("唯有牡丹真国色") === -1) { fail("missing split-frame line"); }
            if (text.indexOf("只有牡丹") !== -1) { fail("unexpected text"); }
        }
        console.log(text);
    });
});

request.on("error", function (error) { fail(error.message); });

request.end(JSON.stringify({
    model: "test-model",
    stream: true,
    messages: [{ role: "user", content: "润色" }]
}));

// The editor also relies on these two helpers; keep them honest.
const parts = splitPolish("<<<MARKDOWN>>>\n# 标题\n\n正文\n<<<NOTES>>>\n- 改了一处");
if (parts.markdown !== "# 标题\n\n正文") { fail("markdown split wrong: " + parts.markdown); }
if (parts.notes !== "- 改了一处") { fail("notes split wrong: " + parts.notes); }

const fenced = splitPolish("```markdown\n# 围栏里的标题\n```");
if (fenced.markdown !== "# 围栏里的标题") { fail("fence unwrap wrong: " + fenced.markdown); }
