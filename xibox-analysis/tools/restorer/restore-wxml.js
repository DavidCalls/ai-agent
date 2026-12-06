#!/usr/bin/env node
/**
 * Restore .wxml sources from a compiled mini-program package.
 *
 *   node restore-wxml.js <unpacked-dir> <out-dir>
 *
 * The current WeChat compiler emits the WXML of every page/component as a
 * `$gwx` module:
 *
 *   e_[path] = { f: <template fn>, ... }      the element tree builder
 *   d_[path] = { taro_tmpl: <fn>, ... }        imported sub-templates
 *   __WXML_GLOBAL__.ops_cached["$gwx_XC_n_m"] = ops array of that template
 *
 * Loading the bundle in a VM executes the module tables.  Calling a template
 * function materialises its op array; the op array plus the template source
 * are then replayed through the WXML interpreter to rebuild the markup.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const TOOL = path.resolve(__dirname, "../../tools/wxappUnpacker");
const wuWxml = require(path.join(TOOL, "wuWxml.js"));
const wuRestoreZ = require(path.join(TOOL, "wuRestoreZ.js"));

/* ----------------------------------------------------------------- mocks */

function mkEl() {
    return {
        style: {}, children: [], childNodes: [], innerHTML: "", textContent: "",
        setAttribute() {}, removeAttribute() {}, appendChild() {},
        classList: {add() {}, remove() {}}
    };
}

function makeSandbox() {
    const doc = {
        dispatchEvent() {}, createEvent() { return {}; },
        getElementsByTagName() { return [mkEl()]; },
        getElementById() { return mkEl(); },
        createElement() { return mkEl(); },
        createTextNode() { return mkEl(); },
        head: mkEl(), body: mkEl()
    };
    const sb = {
        console,
        setTimeout, clearTimeout, setInterval, clearInterval,
        window: {
            screen: {width: 375, height: 812},
            devicePixelRatio: 2,
            __mainPageFrameReady__() {},
            __checkDeviceWidth__() {},
            addEventListener() {},
            document: doc
        },
        navigator: {userAgent: "iPhone"},
        document: doc,
        __WXML_GLOBAL__: {entrys: {}, defines: {}, modules: {}, ops: []},
        __GWX_GLOBAL__: {entrys: {}, defines: {}, modules: {}, ops: []},
        __vd_version_info__: {},
        __wxAppCode__: {},
        __g: {}
    };
    sb.globalThis = sb;
    sb.window.globalThis = sb;
    return sb;
}

/* --------------------------------------------------------------- helpers */

function balanced(text, start, open, close) {
    let depth = 0, quote = null;
    for (let i = start; i < text.length; i++) {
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

function extractPathTables(code) {
    const tables = [];
    const re = /var\s+x\s*=\s*\[/g;
    let m;
    while ((m = re.exec(code)) !== null) {
        const open = m.index + m[0].length - 1;
        const span = balanced(code, open, "[", "]");
        if (!span) continue;
        let arr = [];
        try {
            arr = vm.runInNewContext("(" + code.slice(span.start, span.end + 1) + ")", {}, {timeout: 5000});
        } catch (e) { /* ignore */ }
        if (Array.isArray(arr) && arr.length) tables.push(arr);
        re.lastIndex = span.end;
    }
    return tables;
}

function bundleFiles(dir) {
    const all = fs.readdirSync(dir);
    const frames = [];
    for (const n of ["app-wxss.js", "page-frame.js", "page-frame.html"]) {
        const p = path.join(dir, n);
        if (fs.existsSync(p) && fs.statSync(p).size > 0) frames.push(n);
    }
    const chunks = all
        .filter(f => f.endsWith(".webview.js"))
        .sort((a, b) => (parseInt((a.match(/_(\d+)/) || [0, 0])[1], 10)) -
                        (parseInt((b.match(/_(\d+)/) || [0, 0])[1], 10)));
    return frames.concat(chunks);
}

/* ------------------------------------------------------------------ main */

function main() {
    const [, , dir, outDir] = process.argv;
    if (!dir || !outDir) {
        console.error("usage: restore-wxml.js <unpacked-dir> <out-dir>");
        process.exit(2);
    }
    const files = bundleFiles(dir);
    console.log("[wxml] bundles:", files.join(", "));

    const pathOwner = new Map();
    for (const f of files) {
        const code = fs.readFileSync(path.join(dir, f), "utf8");
        for (const tbl of extractPathTables(code)) {
            for (const p of tbl) if (!pathOwner.has(p)) pathOwner.set(p, tbl);
        }
    }

    const sb = makeSandbox();
    const ctx = vm.createContext(sb);
    for (const f of files) {
        const code = fs.readFileSync(path.join(dir, f), "utf8");
        try {
            vm.runInContext(code, ctx, {timeout: 240000, filename: f});
        } catch (e) {
            console.log(`[warn] load ${f}: ${e.message}`);
        }
    }

    const gwx = sb.__GWX_GLOBAL__;
    const wxmlGlobal = sb.__WXML_GLOBAL__;
    const entrys = gwx.entrys || {};
    const defines = gwx.defines || {};
    console.log(`[wxml] ${Object.keys(entrys).length} entries, ${Object.keys(defines).length} template sets`);

    // materialise every op group by invoking the template that owns it
    const root = {tag: "wx-page", children: []};
    const env = {};
    for (const [p, entry] of Object.entries(entrys)) {
        const fn = entry && typeof entry.f === "function" ? entry.f : null;
        if (!fn) continue;
        try {
            fn(env, {}, root, {f: {}});
        } catch (e) { /* the interpreter is allowed to fail once ops are cached */ }
    }
    // read the cache only now: the bundle creates it lazily
    const opsCached = wxmlGlobal.ops_cached || {};
    console.log(`[wxml] ${Object.keys(opsCached).length} op groups materialised`);

    // raw op arrays -> markup strings (same conversion the runtime performs)
    const stringOps = {};
    for (const [k, v] of Object.entries(opsCached)) {
        try { stringOps[k] = wuRestoreZ.restoreAll(v); } catch (e) { stringOps[k] = v; }
    }

    let ok = 0, fail = 0;
    const failed = [];
    for (const [wxmlPath, entry] of Object.entries(entrys)) {
        const outRel = wxmlPath.replace(/^\.\//, "");
        const defs = defines[wxmlPath] || {};
        const templates = {};
        for (const [name, fn] of Object.entries(defs)) {
            if (typeof fn === "function") templates[name] = fn;
        }
        // prefer the concrete template over the page wrapper
        let code = null;
        for (const cand of [templates.taro_tmpl, templates["tmpl_0"]]) {
            if (typeof cand === "function") { code = cand.toString(); break; }
        }
        if (!code && entry && typeof entry.f === "function") code = entry.f.toString();
        if (!code) { fail++; failed.push(outRel); continue; }

        const gm = /gz\$gwx([A-Za-z0-9_]+)\s*\(/.exec(code);
        const groupKey = gm ? "$gwx" + gm[1] : null;
        let z = groupKey ? stringOps[groupKey] : null;
        if (!z) {
            const keys = Object.keys(stringOps);
            z = keys.length ? stringOps[keys[0]] : [];
        }
        z.mul = z.mul || {};
        // the interpreter addresses groups by the suffix after "gz$gwx"
        for (const [k, v] of Object.entries(stringOps)) z.mul[k.replace(/^\$gwx/, "")] = v;

        if (process.env.WXML_DEBUG) console.log(`  dbg ${outRel} group=${groupKey} zLen=${z.length} mulKeys=${Object.keys(z.mul||{}).length} has=${!!(z.mul&&z.mul[groupKey])}`);
        const xPool = pathOwner.get(wxmlPath) || [wxmlPath];
        const state = [null];
        try {
            wuWxml.doWxml(state, outDir, outRel, code, z, xPool, templates, {}, false, (gm ? gm[1] : "0"));
            ok++;
        } catch (e) {
            fail++;
            failed.push(`${outRel} (${e.message})`);
            if (process.env.WXML_DEBUG) console.log(`[warn] ${outRel}: ${e.stack}`);
        }
    }
    console.log(`[wxml] restored ${ok}, failed ${fail}`);
    for (const f of failed.slice(0, 12)) console.log("   fail:", f);
}

main();
