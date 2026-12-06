// Probe the service-layer bundle: what does it register, and how?
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = process.argv[2] || "/Users/longjianwei/Desktop/ai-agent/xibox-analysis/unpacked/__APP__";

const pages = [];
const components = [];
const apps = [];

function mkWxApi() {
    const noop = () => {};
    const task = {onSuccess: noop, onFail: noop, onComplete: noop, abort: noop};
    return new Proxy({
        getApp: () => ({globalData: {}}),
        getCurrentPages: () => [],
        Page: (cfg) => { pages.push(cfg); },
        Component: (cfg) => { components.push(cfg); },
        App: (cfg) => { apps.push(cfg); },
        Behavior: (cfg) => cfg,
        requirePlugin: () => ({}),
        definePlugin: () => {},
        request: () => task,
        uploadFile: () => task,
        downloadFile: () => task,
        connectSocket: () => task,
        navigateTo: noop, redirectTo: noop, switchTab: noop, navigateBack: noop, reLaunch: noop,
        showToast: noop, hideToast: noop, showLoading: noop, hideLoading: noop, showModal: noop,
        showActionSheet: noop, setClipboardData: noop, previewImage: noop, previewMedia: noop,
        chooseImage: noop, chooseMedia: noop, chooseVideo: noop, saveImageToPhotosAlbum: noop,
        getStorage: () => task, setStorage: () => task, removeStorage: () => task,
        getStorageSync: () => "", setStorageSync: noop, removeStorageSync: noop, clearStorageSync: noop,
        getSystemInfoSync: () => ({platform: "ios", windowWidth: 375, windowHeight: 812, pixelRatio: 2, statusBarHeight: 20, safeArea: {top: 20, bottom: 812}}),
        getSystemInfo: (o) => { o && o.success && o.success({}); },
        getAccountInfoSync: () => ({miniProgram: {appId: "wx5cbadb79ad885413", envVersion: "release"}}),
        login: () => task, checkSession: () => task, getUserProfile: () => task,
        vibrateShort: noop, vibrateLong: noop, setKeepScreenOn: noop,
        createInnerAudioContext: () => ({onPlay: noop, onError: noop, play: noop, pause: noop, destroy: noop}),
        createAudioContext: () => ({onPlay: noop, onError: noop, play: noop, pause: noop, destroy: noop}),
        createVideoContext: () => ({}),
        createSelectorQuery: () => ({select: () => ({boundingClientRect: () => ({exec: noop})}), exec: noop}),
        createIntersectionObserver: () => ({relativeToViewport: () => ({observe: noop}), observe: noop}),
        getMenuButtonBoundingClientRect: () => ({top: 24, bottom: 56, left: 300, right: 360, width: 60, height: 32}),
        nextTick: (fn) => fn && fn(),
        createRewardedVideoAd: () => ({onClose: noop, load: noop, show: noop}),
        createInterstitialAd: () => ({onClose: noop, load: noop, show: noop}),
        getUpdateManager: () => ({onUpdateReady: noop, onCheckForUpdate: noop, applyUpdate: noop}),
        onAppShow: noop, onAppHide: noop, onError: noop, onUnhandledRejection: noop, onThemeChange: noop,
        getWindowInfo: () => ({windowWidth: 375, windowHeight: 812, pixelRatio: 2, statusBarHeight: 20}),
        getDeviceInfo: () => ({platform: "ios"}),
        getAppBaseInfo: () => ({SDKVersion: "3.0.0"}),
        reportAnalytics: noop, reportEvent: noop,
    }, {
        get(target, prop) {
            if (prop in target) return target[prop];
            return () => task;
        }
    });
}

const modules = new Map();

const sandbox = {
    console,
    setTimeout, clearTimeout, setInterval, clearInterval,
    wx: mkWxApi(),
    global: {},
    globalThis: null,
    define(name, deps, factory) {
        if (typeof deps === "function") { factory = deps; deps = []; }
        let mod;
        try { mod = factory ? factory() : {}; } catch (e) { mod = {}; }
        modules.set(name, mod);
        return mod;
    },
    require(name) {
        if (modules.has(name)) return modules.get(name);
        return {};
    },
    Promise, Map, Set, WeakMap, WeakSet, Symbol, Proxy, Reflect, JSON, Math, Date,
    Array, Object, String, Number, Boolean, Error, RegExp, Function, parseInt, parseFloat,
    isNaN, isFinite, encodeURIComponent, decodeURIComponent, encodeURI, decodeURI,
    atob: (s) => Buffer.from(s, "base64").toString("binary"),
    btoa: (s) => Buffer.from(s, "binary").toString("base64"),
};
sandbox.globalThis = sandbox;
sandbox.global = sandbox;
sandbox.self = sandbox;
const ctx = vm.createContext(sandbox);

const order = ["app-service.js", "appservice.app.js"];
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".appservice.js")).sort(
    (a, b) => parseInt((a.match(/_(\d+)/) || [0, 0])[1], 10) - parseInt((b.match(/_(\d+)/) || [0, 0])[1], 10))) {
    if (!order.includes(f)) order.push(f);
}

for (const f of order) {
    const p = path.join(dir, f);
    if (!fs.existsSync(p)) continue;
    try {
        vm.runInContext(fs.readFileSync(p, "utf8"), ctx, {timeout: 240000, filename: f});
        console.log(`[ok] ${f}`);
    } catch (e) {
        console.log(`[ERR] ${f}: ${e.message}`);
    }
}

console.log("\nApp registrations:", apps.length);
console.log("Page registrations:", pages.length);
console.log("Component registrations:", components.length);
for (const [i, p] of pages.slice(0, 8).entries()) {
    const keys = Object.keys(p);
    console.log(`  page[${i}] keys=${keys.join(",")}`);
    console.log(`     route=${p.route || p.__route__ || "?"}  data=${JSON.stringify(p.data || {}).slice(0, 120)}`);
}
if (components.length) {
    console.log("\ncomponent sample:");
    for (const c of components.slice(0, 5)) {
        console.log("  ", Object.keys(c).join(","), "path=", c.path || c.__path__ || "");
    }
}
