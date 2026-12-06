#!/usr/bin/env node
/**
 * Build a runnable preview project from the reconstructed replica.
 *
 * The replica declares all 129 pages, but only the pages whose subpackage was
 * present in the WeChat cache have been restored.  WeChat DevTools refuses to
 * compile a project with missing page files, so this emits a trimmed project
 * that contains only restored pages.
 *
 *   node make-preview.js <replica-dir> <preview-dir>
 */
const fs = require("fs");
const path = require("path");

const [, , replica, preview] = process.argv;
if (!replica || !preview) {
    console.error("usage: make-preview.js <replica-dir> <preview-dir>");
    process.exit(2);
}

function hasPage(rel) {
    // a page path "pages/home/index" maps to pages/home/index.{js,wxml,...}
    const base = path.join(replica, rel);
    return fs.existsSync(base + ".wxml") && fs.existsSync(base + ".js");
}

const cfg = JSON.parse(fs.readFileSync(path.join(replica, "app.json"), "utf8"));
const raw = JSON.parse(fs.readFileSync(path.join(replica, "app-config.json"), "utf8"));

const keptPages = cfg.pages.filter(hasPage);
const keptSubs = cfg.subPackages
    .map(sp => ({root: sp.root, pages: sp.pages.filter(hasPage)}))
    .filter(sp => sp.pages.length);

// tabBar paths in app-config use the internal ".html" suffix
const tabBar = cfg.tabBar && {
    ...cfg.tabBar,
    list: cfg.tabBar.list
        .map(t => ({...t, pagePath: t.pagePath.replace(/\.html$/, "")}))
        .filter(t => keptPages.includes(t.pagePath))
};

const appJson = {
    pages: keptPages,
    window: cfg.window || {},
    ...(tabBar && tabBar.list.length ? {tabBar} : {}),
    subPackages: keptSubs,
    ...(cfg.preloadRule ? {preloadRule: cfg.preloadRule} : {}),
    ...(cfg.entryPagePath ? {entryPagePath: cfg.entryPagePath.replace(/\.html$/, "")} : {}),
    ...(cfg.requiredBackgroundModes ? {requiredBackgroundModes: cfg.requiredBackgroundModes} : {}),
    ...(cfg.componentFramework ? {componentFramework: cfg.componentFramework} : {}),
    ...(raw.usingComponents ? {usingComponents: raw.usingComponents} : {}),
};

// copy the project tree, then overwrite app.json with the trimmed variant
function copyDir(src, dst) {
    fs.mkdirSync(dst, {recursive: true});
    for (const e of fs.readdirSync(src, {withFileTypes: true})) {
        const s = path.join(src, e.name);
        const d = path.join(dst, e.name);
        if (e.isDirectory()) copyDir(s, d);
        else fs.copyFileSync(s, d);
    }
}
fs.rmSync(preview, {recursive: true, force: true});
copyDir(replica, preview);
fs.writeFileSync(path.join(preview, "app.json"), JSON.stringify(appJson, null, 2) + "\n");

console.log(`[preview] pages kept: ${keptPages.length}/${cfg.pages.length}`);
console.log(`[preview] subPackages kept: ${keptSubs.length}/${cfg.subPackages.length}`);
for (const sp of keptSubs) console.log(`   ${sp.root}  (${sp.pages.length})`);
console.log(`[preview] tabBar: ${(tabBar?.list || []).map(t => t.text).join(" / ") || "none"}`);
console.log(`[preview] -> ${preview}`);
