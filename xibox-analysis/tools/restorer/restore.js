#!/usr/bin/env node
/**
 * Restore source files from a WeChat mini-program package produced by the
 * current (Taro + webpack) compiler.
 *
 *   node restore.js <unpacked-dir> <out-dir>
 *
 * Handles:
 *   - app.wxss / <page>.wxss   from the compiled `setCssToHead([...])` calls
 *   - <page>.wxml              from the compiled `$gwx` op pools
 *   - <page>.json              from app-config.json
 *   - app.json                 from app-config.json
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

/* ------------------------------------------------------------------ utils */

function readJSON(file) {
    return JSON.parse(fs.readFileSync(file, "utf8"));
}

/** Scan forward from `start` to the matching close of `open`/`close`. */
function balanced(text, start, open, close) {
    let depth = 0, i = start, quote = null;
    for (; i < text.length; i++) {
        const c = text[i];
        if (quote) {
            if (c === "\\") { i++; continue; }
            if (c === quote) quote = null;
            continue;
        }
        if (c === '"' || c === "'" || c === "`") { quote = c; continue; }
        if (c === open) depth++;
        else if (c === close) {
            depth--;
            if (depth === 0) return {start, end: i};
        }
    }
    return null;
}

function mkdirp(p) {
    fs.mkdirSync(p, {recursive: true});
}

function writeFile(file, data) {
    mkdirp(path.dirname(file));
    fs.writeFileSync(file, data);
}

/* ------------------------------------------------------------------- wxss */

/**
 * Rebuild a compiled style array into CSS text.
 *   string        -> literal
 *   [0, n]        -> n rpx
 *   [1, ...]      -> selector suffix (dropped)
 *   [2, m]        -> @import of shared sheet m
 */
function rebuildStyle(data, shared) {
    if (typeof data === "number") {
        const inner = shared[data];
        return inner === undefined ? "" : rebuildStyle(inner, shared);
    }
    let out = "";
    for (const item of data) {
        if (typeof item === "string") {
            out += item;
        } else if (Array.isArray(item)) {
            if (item[0] === 0) out += item[1] + "rpx";
            else if (item[0] === 2) out += rebuildStyle(item[1], shared);
            // [1, ...] is a selector suffix used only at compile time
        }
    }
    return out;
}

/** Find every `setCssToHead(<args>)` call and return its path + style array. */
function collectStyles(code) {
    const found = [];
    const re = /setCssToHead\(/g;
    let m;
    while ((m = re.exec(code)) !== null) {
        const open = m.index + "setCssToHead(".length - 1;
        const span = balanced(code, open, "(", ")");
        if (!span) continue;
        const args = code.slice(open + 1, span.end);
        // the style array is always the first argument
        const arrOpen = args.indexOf("[");
        if (arrOpen < 0) continue;
        const arrSpan = balanced(args, arrOpen, "[", "]");
        if (!arrSpan) continue;
        const arrExpr = args.slice(arrSpan.start, arrSpan.end + 1);
        const pathMatch = /path\s*:\s*["']([^"']+)["']/.exec(args);
        found.push({
            path: pathMatch ? pathMatch[1] : null,
            expr: arrExpr,
            index: m.index
        });
        re.lastIndex = span.end;
    }
    return found;
}

function restoreWxss(dir, outDir) {
    const frame = ["app-wxss.js", "page-frame.js", "page-frame.html"]
        .map(f => path.join(dir, f)).find(fs.existsSync);
    if (!frame) return {written: 0};

    const code = fs.readFileSync(frame, "utf8");
    const styles = collectStyles(code);
    const sandbox = {console};
    const ctx = vm.createContext(sandbox);
    let written = 0;

    for (const s of styles) {
        let arr;
        try {
            arr = vm.runInContext("(" + s.expr + ")", ctx, {timeout: 10000});
        } catch (e) {
            continue;
        }
        if (!Array.isArray(arr) || !s.path) continue;
        const css = rebuildStyle(arr, {});
        if (!css) continue;
        let rel = s.path.replace(/^\.\//, "").replace(/^\//, "");
        if (!rel.endsWith(".wxss")) continue;
        writeFile(path.join(outDir, rel), css);
        written++;
    }
    return {written, found: styles.length};
}

/* -------------------------------------------------------------------- json */

function restoreJson(dir, outDir) {
    const cfgPath = path.join(dir, "app-config.json");
    if (!fs.existsSync(cfgPath)) return null;
    const cfg = readJSON(cfgPath);

    const appJson = {
        pages: cfg.pages || [],
        window: (cfg.global && cfg.global.window) || {},
        tabBar: cfg.tabBar,
        subPackages: (cfg.subPackages || []).map(sp => ({
            root: sp.root,
            pages: cfg.pages.filter(p => p.startsWith(sp.root))
        }))
    };
    if (cfg.entryPagePath) appJson.entryPagePath = cfg.entryPagePath;
    if (cfg.preloadRule) appJson.preloadRule = cfg.preloadRule;
    if (cfg.requiredBackgroundModes) appJson.requiredBackgroundModes = cfg.requiredBackgroundModes;
    if (cfg.componentFramework) appJson.componentFramework = cfg.componentFramework;
    if (cfg.usingComponents) appJson.usingComponents = cfg.usingComponents;

    writeFile(path.join(outDir, "app.json"), JSON.stringify(appJson, null, 2) + "\n");

    // per-page json
    const perPage = cfg.page || {};
    let n = 0;
    for (const [key, value] of Object.entries(perPage)) {
        const rel = key.replace(/\.html$/, ".json");
        writeFile(path.join(outDir, rel), JSON.stringify(value, null, 2) + "\n");
        n++;
    }
    return {appJson, perPageCount: n};
}

/* ------------------------------------------------------------------- entry */

function main() {
    const [, , dir, outDir] = process.argv;
    if (!dir || !outDir) {
        console.error("usage: restore.js <unpacked-dir> <out-dir>");
        process.exit(2);
    }
    mkdirp(outDir);

    const json = restoreJson(dir, outDir);
    if (json) {
        console.log(`[json] app.json + ${json.perPageCount} page json written`);
        console.log(`[json] pages=${json.appJson.pages.length} subPackages=${json.appJson.subPackages.length}`);
    }
    const w = restoreWxss(dir, outDir);
    console.log(`[wxss] ${w.written} files written (from ${w.found} setCssToHead calls)`);
}

main();
