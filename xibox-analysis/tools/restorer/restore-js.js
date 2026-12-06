#!/usr/bin/env node
/**
 * Restore per-file JavaScript from a compiled mini-program package.
 *
 *   node restore-js.js <unpacked-dir> <out-dir>
 *
 * WeChat's compiler keeps the original module boundaries: every source file
 * becomes one `define("<original/path>.js", function (require, module, ...) {…})`
 * call.  Replaying the bundle with a `define` hook therefore yields the
 * original file layout together with the compiled body of each file.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const TOOL = path.resolve(__dirname, "../../tools/wxappUnpacker");
const {jsBeautify} = require(path.join(TOOL, "node_modules/js-beautify"));

function mkTask() {
    const noop = () => {};
    return {onSuccess: noop, onFail: noop, onComplete: noop, abort: noop};
}

function makeSandbox(captured) {
    const task = mkTask();
    const wx = new Proxy({
        getApp: () => ({globalData: {}}),
        getCurrentPages: () => [],
        Page: () => {}, Component: () => {}, App: () => {},
        Behavior: (c) => c, requirePlugin: () => ({}), definePlugin: () => {},
    }, {get(t, p) { return p in t ? t[p] : () => task; }});

    const sb = {
        console,
        setTimeout, clearTimeout, setInterval, clearInterval,
        wx,
        global: {},
        define(name, deps, factory) {
            if (typeof deps === "function") { factory = deps; deps = []; }
            captured.set(name, {deps: deps || [], factory});
        },
        require: () => ({}),
        Promise, Map, Set, WeakMap, WeakSet, Symbol, Proxy, Reflect, JSON, Math, Date,
        Array, Object, String, Number, Boolean, Error, RegExp, Function,
        parseInt, parseFloat, isNaN, isFinite,
        encodeURIComponent, decodeURIComponent, encodeURI, decodeURI,
    };
    sb.globalThis = sb;
    sb.self = sb;
    return sb;
}

/** Extract the body of a function source, dropping the wrapper. */
function functionBody(src) {
    const start = src.indexOf("{");
    const end = src.lastIndexOf("}");
    if (start < 0 || end <= start) return src;
    let body = src.slice(start + 1, end);
    body = body.replace(/^\s*["']use strict["'];?/, "");
    return body.replace(/^\s*\(function\(\)\{/, "").replace(/\}\)\(\);?\s*$/, "}");
}

function main() {
    const [, , dir, outDir] = process.argv;
    if (!dir || !outDir) {
        console.error("usage: restore-js.js <unpacked-dir> <out-dir>");
        process.exit(2);
    }

    const captured = new Map();
    const sb = makeSandbox(captured);
    const ctx = vm.createContext(sb);

    const files = fs.readdirSync(dir).filter(f =>
        f === "app-service.js" || f === "appservice.app.js" || /\.appservice\.js$/.test(f));
    files.sort((a, b) => {
        const rank = f => (f === "app-service.js" ? 0 : f === "appservice.app.js" ? 1 : 2);
        if (rank(a) !== rank(b)) return rank(a) - rank(b);
        const na = parseInt((a.match(/_(\d+)/) || [0, 0])[1], 10);
        const nb = parseInt((b.match(/_(\d+)/) || [0, 0])[1], 10);
        return na - nb;
    });

    for (const f of files) {
        const p = path.join(dir, f);
        if (!fs.existsSync(p)) continue;
        try {
            vm.runInContext(fs.readFileSync(p, "utf8"), ctx, {timeout: 240000, filename: f});
        } catch (e) {
            console.log(`[warn] load ${f}: ${e.message}`);
        }
    }

    console.log(`[js] ${captured.size} modules captured`);
    let written = 0, failed = 0;
    for (const [name, mod] of captured) {
        if (!name || !mod.factory) { failed++; continue; }
        let src;
        try {
            src = mod.factory.toString();
        } catch (e) { failed++; continue; }
        let body = functionBody(src);
        let pretty;
        try {
            pretty = jsBeautify(body);
        } catch (e) {
            pretty = body;
        }
        const dest = path.join(outDir, name);
        fs.mkdirSync(path.dirname(dest), {recursive: true});
        fs.writeFileSync(dest, pretty);
        written++;
    }
    console.log(`[js] wrote ${written} files, ${failed} skipped`);
    const names = [...captured.keys()].sort();
    for (const n of names.slice(0, 40)) console.log("   ", n);
    if (names.length > 40) console.log(`    ... +${names.length - 40} more`);
}

main();
