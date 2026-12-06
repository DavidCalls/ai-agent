// Probe: load the compiled webview bundle and inspect what it exposes.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = process.argv[2] || "/Users/longjianwei/Desktop/ai-agent/xibox-analysis/unpacked/__APP__";

const sandbox = {
    console,
    setTimeout, clearTimeout, setInterval, clearInterval,
    window: {
        screen: {width: 375, height: 812},
        devicePixelRatio: 2,
        __mainPageFrameReady__() {},
        __checkDeviceWidth__() {},
        addEventListener() {},
    },
    navigator: {userAgent: "iPhone"},
    document: {dispatchEvent() {}, createEvent() { return {}; }},
    __WXML_GLOBAL__: {entrys: {}, defines: {}, modules: {}, ops: []},
    __GWX_GLOBAL__: {entrys: {}, defines: {}, modules: {}, ops: []},
    __vd_version_info__: {globalThis: null},
    __wxAppCode__: {},
    __g: {},
};
sandbox.globalThis = sandbox;
sandbox.window.globalThis = sandbox;
const ctx = vm.createContext(sandbox);

function run(file) {
    const code = fs.readFileSync(path.join(dir, file), "utf8");
    try {
        vm.runInContext(code, ctx, {timeout: 120000, filename: file});
        console.log(`[ok] ${file}`);
    } catch (e) {
        console.log(`[ERR] ${file}: ${e.message}`);
    }
}

const files = fs.readdirSync(dir).filter(f => f.endsWith(".webview.js")).sort(
    (a, b) => (parseInt(a.match(/_(\d+)/)[1], 10)) - (parseInt(b.match(/_(\d+)/)[1], 10)));
console.log("files:", files);
for (const f of files) run(f);

const gw = sandbox.__GWX_GLOBAL__;
console.log("\n__GWX_GLOBAL__ keys:", Object.keys(gw));
console.log("entrys:", Object.keys(gw.entrys || {}).length);
console.log("defines:", Object.keys(gw.defines || {}).length);
console.log("modules:", Object.keys(gw.modules || {}).length);
console.log("\ncontext globals:", Object.keys(sandbox).filter(k => /^(\$gwx|__)/.test(k)).slice(0, 40));
if (sandbox.$gwx) console.log("typeof $gwx =", typeof sandbox.$gwx, "arity", sandbox.$gwx.length);
for (let i = 0; i < 12; i++) {
    const f = sandbox["$gwx" + "_XC_" + i] || sandbox["$gwx_XC_" + i];
    if (f) console.log(`  $gwx_XC_${i}:`, typeof f, "arity", f.length);
}
console.log("\nsample entries:", Object.keys(gw.entrys || {}).slice(0, 10));
