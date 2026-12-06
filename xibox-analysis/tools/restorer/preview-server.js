#!/usr/bin/env node
/**
 * Browser preview of the reconstructed mini program.
 *
 *   node preview-server.js <project-dir> [port]
 *
 * Serves every restored page with its real WXML markup and WXSS, wrapped in a
 * phone frame with the original tab bar icons.  rpx is converted with the
 * official ratio (750rpx = screen width).
 */
const fs = require("fs");
const path = require("path");
const http = require("http");

const ROOT = path.resolve(process.argv[2] || ".");
const PORT = parseInt(process.argv[3] || "8973", 10);

const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
    ".gif": "image/gif", ".svg": "image/svg+xml", ".webp": "image/webp",
    ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf"
};

/* ----------------------------------------------------------- wxml -> html */

const TAG_MAP = {
    view: "div", text: "span", image: "img", "scroll-view": "div",
    button: "button", input: "input", "cover-view": "div", "cover-image": "img",
    swiper: "div", "swiper-item": "div", navigator: "div", "rich-text": "div",
    progress: "div", slider: "div", switch: "div", textarea: "textarea",
    form: "div", label: "label", icon: "span", "movable-area": "div",
    "movable-view": "div", canvas: "canvas", video: "video", audio: "audio",
    map: "div", "web-view": "div", picker: "div", radio: "input", checkbox: "input"
};

function rpxToPx(css) {
    return css.replace(/(-?[\d.]+)rpx/g, (_, n) => (parseFloat(n) / 2).toFixed(3) + "px");
}

/** Very small WXML reader: enough for the markup WeChat's compiler emits. */
function wxmlToHtml(src, baseDir, depth = 0) {
    let out = "";
    let i = 0;
    const stack = [];

    while (i < src.length) {
        const lt = src.indexOf("<", i);
        if (lt < 0) { out += escapeText(src.slice(i)); break; }
        out += escapeText(src.slice(i, lt));

        if (src.startsWith("<!--", lt)) {
            const end = src.indexOf("-->", lt);
            i = end < 0 ? src.length : end + 3;
            continue;
        }
        if (src.startsWith("<!", lt)) {
            const end = src.indexOf(">", lt);
            i = end < 0 ? src.length : end + 1;
            continue;
        }
        const gt = src.indexOf(">", lt);
        if (gt < 0) { out += escapeText(src.slice(lt)); break; }
        let tag = src.slice(lt + 1, gt).trim();
        const selfClose = tag.endsWith("/");
        if (selfClose) tag = tag.slice(0, -1).trim();

        const closing = tag.startsWith("/");
        if (closing) {
            const name = tag.slice(1).trim().split(/\s/)[0];
            const open = stack.pop();
            out += `</${open || "div"}>`;
            i = gt + 1;
            continue;
        }

        const nameMatch = tag.match(/^([\w-]+)/);
        const name = nameMatch ? nameMatch[1] : "div";
        const attrs = parseAttrs(tag.slice(name.length));

        // <import src="..."/>  -> inline the imported template's styles
        if (name === "import") {
            const rel = (attrs.src || "").replace(/^\.\//, "");
            if (rel && depth < 3) {
                const p = path.join(baseDir, rel);
                if (fs.existsSync(p)) {
                    out += `<template data-import="${rel}"></template>`;
                }
            }
            i = gt + 1;
            continue;
        }
        if (name === "include") {
            i = gt + 1;
            continue;
        }
        if (name === "template") {
            // <template is="x" data="..."/>  -> marker only
            out += `<div class="wx-template" data-is="${attrs.is || ""}"></div>`;
            i = gt + 1;
            continue;
        }
        if (name === "wxs") {
            i = gt + 1;
            continue;
        }

        const htmlTag = TAG_MAP[name] || "div";
        const kept = [];
        for (const [k, v] of Object.entries(attrs)) {
            if (k.startsWith("wx:") || k.startsWith("bind") || k.startsWith("catch")) continue;
            if (k === "class" || k === "id" || k === "style") kept.push([k, v]);
            else if (k === "src" || k === "mode" || k === "type" || k === "value" ||
                     k === "placeholder" || k === "disabled" || k === "hover-class") {
                kept.push([k === "hover-class" ? "data-hover" : k, v]);
            }
        }
        const attrStr = kept.map(([k, v]) => ` ${k}="${escapeAttr(v)}"`).join("");
        if (htmlTag === "img") {
            const src = resolveAsset(attrs.src, baseDir);
            out += `<img${attrStr} src="${escapeAttr(src || "")}" alt="">`;
        } else {
            out += `<${htmlTag}${attrStr} data-wx="${name}">`;
            stack.push(htmlTag);
        }
        if (selfClose) {
            if (htmlTag !== "img") { stack.pop(); out += `</${htmlTag}>`; }
        }
        i = gt + 1;
    }
    while (stack.length) out += `</${stack.pop()}>`;
    return out;
}

function resolveAsset(src, baseDir) {
    if (!src || /^(https?:)?\/\//.test(src)) return src;
    const p = path.join(baseDir, src.replace(/^\.\//, ""));
    if (fs.existsSync(p)) return "/" + path.relative(ROOT, p).split(path.sep).join("/");
    return null;
}

function parseAttrs(s) {
    const attrs = {};
    const re = /([\w:.\-]+)\s*=\s*("([^"]*)"|'([^']*)')/g;
    let m;
    while ((m = re.exec(s)) !== null) attrs[m[1]] = m[3] !== undefined ? m[3] : m[4];
    return attrs;
}

function escapeText(t) {
    return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeAttr(t) {
    return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

/* --------------------------------------------------------------- assembling */

function collectWxss(wxssPath) {
    const parts = [];
    const appWxss = path.join(ROOT, "app.wxss");
    if (fs.existsSync(appWxss)) parts.push(fs.readFileSync(appWxss, "utf8"));
    if (wxssPath && fs.existsSync(wxssPath)) parts.push(fs.readFileSync(wxssPath, "utf8"));
    return parts.join("\n");
}

function tabBarHtml(appJson) {
    if (!appJson.tabBar) return "";
    const items = appJson.tabBar.list.map(t => {
        const icon = t.iconData ? `data:image/png;base64,${t.iconData}` : "";
        const sel = t.selectedIconData ? `data:image/png;base64,${t.selectedIconData}` : "";
        return `<div class="tb-item" data-page="${t.pagePath}">
            <img src="${sel || icon}" alt=""><span>${escapeText(t.text)}</span></div>`;
    }).join("");
    return `<div class="tabbar">${items}</div>`;
}

function pageList(appJson) {
    return [...new Set([...appJson.pages, ...appJson.subPackages.flatMap(s => s.pages)])];
}

/** Every restored wxml that is not a page: components with real markup. */
function componentList() {
    const out = [];
    const walk = (dir, rel) => {
        for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
            if (e.isDirectory()) walk(path.join(dir, e.name), rel ? rel + "/" + e.name : e.name);
            else if (e.name === "index.wxml") out.push(rel);
        }
    };
    walk(ROOT, "");
    return out;
}

function renderPage(rel) {
    // "pages/home/index" -> pages/home/index.wxml
    const wxmlPath = path.join(ROOT, rel + ".wxml");
    const wxssPath = path.join(ROOT, rel + ".wxss");
    const pageDir = path.dirname(wxmlPath);
    const wxml = fs.existsSync(wxmlPath) ? fs.readFileSync(wxmlPath, "utf8") : "";
    const appJson = JSON.parse(fs.readFileSync(path.join(ROOT, "app.json"), "utf8"));
    const css = rpxToPx(collectWxss(wxssPath));
    const body = wxmlToHtml(wxml, pageDir);
    const title = (appJson.window && appJson.window.navigationBarTitleText) || "小程序";

    return `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeText(rel)}</title>
<style>
  * { box-sizing: border-box; -webkit-font-smoothing: antialiased; }
  body { margin:0; background:#111; font-family:-apple-system,"PingFang SC",sans-serif; }
  .stage { display:flex; gap:40px; padding:24px; flex-wrap:wrap; align-items:flex-start; }
  .phone { width:390px; height:844px; transform:scale(.88); transform-origin:top left; background:#fff; border-radius:44px; overflow:hidden;
           position:relative; box-shadow:0 18px 60px rgba(0,0,0,.55); border:10px solid #1c1c1e; }
  .statusbar { height:44px; display:flex; align-items:center; justify-content:space-between;
               padding:0 22px; font-size:13px; color:#111; font-weight:600; }
  .navbar { height:44px; display:flex; align-items:center; justify-content:center;
            font-size:17px; font-weight:600; color:#111; position:relative; }
  .navbar .back { position:absolute; left:14px; font-size:19px; color:#111; }
  .screen { position:absolute; top:88px; background:#fff; left:0; right:0; bottom:56px; overflow:auto; }
  .tabbar { position:absolute; left:0; right:0; bottom:0; height:56px; display:flex;
            border-top:1px solid #eee; background:#fff; }
  .tb-item { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center;
             font-size:10px; color:#999; }
  .tb-item img { width:22px; height:22px; }
  .meta { color:#8a8a8a; font-size:12px; line-height:1.7; }
  .meta h3 { color:#e6e6e6; font-size:15px; margin:0 0 6px; }
  .meta code { color:#7fd1a0; }
  ${css}
</style></head>
<body>
<div class="stage">
  <div>
    <div class="phone">
      <div class="statusbar"><span>9:41</span><span>●●● ⌁ ▮</span></div>
      <div class="navbar"><span class="back">‹</span>${escapeText(title)}</div>
      <div class="screen">${body || '<div style="padding:24px;color:#999">(该页为 Taro 数据驱动页，结构由运行期 React 树生成)</div>'}</div>
      ${tabBarHtml(appJson)}
    </div>
  </div>
  <div class="meta">
    <h3>${escapeText(rel)}</h3>
    <div>还原来源：<code>wxapkg → V1MMWX 解密 → WXML 解释器回放</code></div>
    <div>WXML ${fs.existsSync(wxmlPath) ? fs.statSync(wxmlPath).size : 0} B ·
         WXSS ${fs.existsSync(path.join(pageDir, "index.wxss")) ? fs.statSync(path.join(pageDir, "index.wxss")).size : 0} B</div>
  </div>
</div>
</body></html>`;
}

function renderIndex(appJson) {
    const pages = pageList(appJson);
    const groups = {};
    for (const p of pages) {
        const root = p.includes("/") ? p.split("/")[0] : "(main)";
        (groups[root] = groups[root] || []).push(p);
    }
    const list = Object.entries(groups).map(([root, ps]) => `
      <section><h3>${escapeText(root)} <em>${ps.length}</em></h3>
      <div class="grid">${ps.map(p => `<a href="/p/${p}">${escapeText(p)}</a>`).join("")}</div></section>`).join("");

    const comps = componentList().filter(c => !pages.includes(c) && c !== "comp" && c !== "custom-wrapper");
    const compHtml = comps.length ? `
      <section><h3>组件（有真实 WXML 结构） <em>${comps.length}</em></h3>
      <div class="grid">${comps.map(p => `<a href="/p/${p}">${escapeText(p)}</a>`).join("")}</div></section>` : "";

    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<title>喜播学堂GO · 还原预览</title><style>
 body{margin:0;background:#0f1114;color:#e8e8e8;font:14px/1.6 -apple-system,"PingFang SC",sans-serif;padding:32px}
 h1{font-size:22px;margin:0 0 6px} h3{font-size:14px;color:#9aa;margin:26px 0 10px;font-weight:600}
 h3 em{font-style:normal;color:#F05030;margin-left:6px}
 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}
 a{display:block;padding:9px 12px;background:#181c22;border:1px solid #262c34;border-radius:8px;
   color:#cfd6e0;text-decoration:none;font-size:12.5px;font-family:ui-monospace,Menlo,monospace}
 a:hover{background:#F05030;color:#fff;border-color:#F05030}
 .sub{color:#7d8794;font-size:12px}
</style></head><body>
<h1>喜播学堂GO · 还原预览</h1>
<div class="sub">${pages.length} 个已还原页面 · 共 ${Object.keys(groups).length} 个分区</div>
${list}
${compHtml}
<section><h3>素材库 <em><a href="/assets" style="color:#F05030;text-decoration:none">查看全部 →</a></em></h3></section>
</body></html>`;
}

/* ------------------------------------------------------------ asset gallery */

function assetList() {
    const out = [];
    const walk = (dir, rel) => {
        for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
            if (e.isDirectory()) walk(path.join(dir, e.name), rel ? rel + "/" + e.name : e.name);
            else if (/\.(png|jpe?g|gif|svg|webp)$/i.test(e.name))
                out.push({rel: rel ? rel + "/" + e.name : e.name, size: fs.statSync(path.join(dir, e.name)).size});
        }
    };
    walk(ROOT, "");
    return out;
}

function renderAssets() {
    const list = assetList();
    const cards = list.map(a => `<figure><img src="/${a.rel.split(path.sep).join("/")}" alt="">
        <figcaption>${escapeText(a.rel)}<em>${a.size} B</em></figcaption></figure>`).join("");
    const appJson = JSON.parse(fs.readFileSync(path.join(ROOT, "app.json"), "utf8"));
    const tb = (appJson.tabBar ? appJson.tabBar.list : []).map(t => `
      <figure class="tb"><img src="data:image/png;base64,${t.selectedIconData || t.iconData}" alt="">
      <figcaption>${escapeText(t.text)}<em>tabBar</em></figcaption></figure>`).join("");
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<title>素材库</title><style>
 body{margin:0;background:#0f1114;color:#e8e8e8;font:14px/1.6 -apple-system,"PingFang SC",sans-serif;padding:28px}
 h1{font-size:20px;margin:0 0 4px} .sub{color:#7d8794;font-size:12px;margin-bottom:20px}
 h2{font-size:14px;color:#9aa;margin:26px 0 12px;font-weight:600}
 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
 figure{margin:0;background:#171b21;border:1px solid #242a32;border-radius:10px;padding:12px;text-align:center}
 figure img{max-width:100%;height:84px;object-fit:contain;background:
   repeating-conic-gradient(#1e232b 0 25%,#191d23 0 50%) 50%/14px 14px;border-radius:6px}
 figure.tb img{height:34px;background:none}
 figcaption{margin-top:8px;font-size:10.5px;color:#96a0ad;word-break:break-all;font-family:ui-monospace,Menlo,monospace}
 figcaption em{display:block;color:#F05030;font-style:normal;margin-top:3px}
 a{color:#7fd1a0}
</style></head><body>
<h1>素材库 · 逐字节还原</h1>
<div class="sub">${list.length} 个图片/图标资源 + ${(appJson.tabBar ? appJson.tabBar.list.length : 0)} 个 tabBar 图标（来自 app-config.json 内联 base64）</div>
<h2>tabBar</h2><div class="grid">${tb}</div>
<h2>页面/组件资源</h2><div class="grid">${cards}</div>
<p><a href="/">← 返回索引</a></p>
</body></html>`;
}

/* ------------------------------------------------------------------- server */

http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    try {
        const appJson = JSON.parse(fs.readFileSync(path.join(ROOT, "app.json"), "utf8"));
        if (url === "/" ) {
            res.writeHead(200, {"Content-Type": MIME[".html"]});
            return res.end(renderIndex(appJson));
        }
        if (url === "/assets") {
            res.writeHead(200, {"Content-Type": MIME[".html"]});
            return res.end(renderAssets());
        }
        if (url.startsWith("/p/")) {
            const rel = url.slice(3);
            res.writeHead(200, {"Content-Type": MIME[".html"]});
            return res.end(renderPage(rel));
        }
        const file = path.join(ROOT, url);
        if (file.startsWith(ROOT) && fs.existsSync(file) && fs.statSync(file).isFile()) {
            res.writeHead(200, {"Content-Type": MIME[path.extname(file)] || "application/octet-stream"});
            return res.end(fs.readFileSync(file));
        }
        res.writeHead(404, {"Content-Type": "text/plain; charset=utf-8"});
        res.end("not found: " + url);
    } catch (e) {
        res.writeHead(500, {"Content-Type": "text/plain; charset=utf-8"});
        res.end(String(e && e.stack || e));
    }
}).listen(PORT, () => console.log(`preview server on http://127.0.0.1:${PORT}`));
