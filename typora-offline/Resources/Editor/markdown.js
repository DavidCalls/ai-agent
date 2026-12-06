/*
 * 墨笺的 Markdown 解析、排版和菜单变换。不依赖外部编辑器。
 * 公式和图表的绘制由页面里另外引入的 KaTeX、Mermaid 完成。
 */
(function (root, factory) {
    var api = factory();
    if (typeof module === "object" && module.exports) {
        module.exports = api;
    }
    if (root) {
        root.MojianMarkdown = api;
    }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
    var INLINE = {
        strong: ["**", "**"],
        em: ["*", "*"],
        underline: ["<u>", "</u>"],
        code: ["`", "`"],
        strike: ["~~", "~~"],
        highlight: ["==", "=="],
        inlineMath: ["$", "$"],
        sup: ["<sup>", "</sup>"],
        sub: ["<sub>", "</sub>"],
        comment: ["<!-- ", " -->"]
    };

    function escapeHTML(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function fenceOpen(line) {
        var match = /^( {0,3})(`{3,}|~{3,})([^`]*)$/.exec(line);
        if (!match) {
            return null;
        }
        return { marker: match[2], lang: match[3].trim() };
    }

    function fenceClose(line, open) {
        var match = /^( {0,3})(`{3,}|~{3,})\s*$/.exec(line);
        return !!(match && match[2][0] === open.marker[0] && match[2].length >= open.marker.length);
    }

    function isHR(line) {
        return /^( {0,3})((\*[ \t]*){3,}|(-[ \t]*){3,}|(_[ \t]*){3,})$/.test(line);
    }

    function isTableSep(line) {
        var value = String(line || "").trim().replace(/^\|/, "").replace(/\|$/, "");
        return value.split("|").every(function (cell) { return /^\s*:?-{3,}:?\s*$/.test(cell); });
    }

    function listInfo(line) {
        var match = /^( {0,3})([-*+]|\d+[.)])\s+(\[[ xX]\][ \t]+)?([\s\S]*)$/.exec(line);
        if (!match) {
            return null;
        }
        var bullet = match[2];
        var task = match[3] || "";
        var kind = "ul";
        if (task) {
            kind = "task";
        } else if (/^\d/.test(bullet)) {
            kind = "ol";
        }
        return { kind: kind, bullet: bullet, task: task.trim(), rest: match[4], indent: match[1].length };
    }

    function startsBlock(line, next) {
        if (!line || !line.trim()) {
            return true;
        }
        if (fenceOpen(line) || line.trim() === "$$" || /^#{1,6}\s+/.test(line) || isHR(line)) {
            return true;
        }
        if (/^\s*(\[TOC\]|\[toc\]|\{:toc\})\s*$/.test(line) || /^ {0,3}>/.test(line) || listInfo(line)) {
            return true;
        }
        if (line.indexOf("|") !== -1 && next && isTableSep(next)) {
            return true;
        }
        if (/^\[\^[^\]]+\]:/.test(line) || /^ {0,3}\[[^\]]+\]:\s+\S+/.test(line)) {
            return true;
        }
        return false;
    }

    function parseBlocks(markdown) {
        var text = String(markdown || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
        var lines = text.split("\n");
        var blocks = [];
        var i = 0;
        if (lines[0] === "---") {
            var end = 1;
            while (end < lines.length && lines[end] !== "---") {
                end += 1;
            }
            if (end < lines.length) {
                blocks.push({ type: "yaml", raw: lines.slice(0, end + 1).join("\n") });
                i = end + 1;
            }
        }
        while (i < lines.length) {
            if (!lines[i].trim()) {
                i += 1;
                continue;
            }
            var line = lines[i];
            var open = fenceOpen(line);
            if (open) {
                var j = i + 1;
                while (j < lines.length && !fenceClose(lines[j], open)) {
                    j += 1;
                }
                var fenceEnd = j < lines.length ? j : lines.length - 1;
                var rawFence = lines.slice(i, fenceEnd + 1).join("\n");
                var code = lines.slice(i + 1, j < lines.length ? j : lines.length).join("\n");
                var lang = open.lang.split(/\s+/)[0].toLowerCase();
                var type = lang === "mermaid" ? "mermaid" : (lang === "math" || lang === "katex" ? "math" : "code");
                blocks.push({ type: type, raw: rawFence, lang: lang, code: code, tex: code });
                i = fenceEnd + 1;
                continue;
            }
            if (line.trim() === "$$") {
                var m = i + 1;
                while (m < lines.length && lines[m].trim() !== "$$") {
                    m += 1;
                }
                var mathEnd = m < lines.length ? m : lines.length - 1;
                blocks.push({
                    type: "math",
                    raw: lines.slice(i, mathEnd + 1).join("\n"),
                    tex: lines.slice(i + 1, m < lines.length ? m : lines.length).join("\n")
                });
                i = mathEnd + 1;
                continue;
            }
            var heading = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line);
            if (heading) {
                blocks.push({ type: "heading", level: heading[1].length, text: heading[2], raw: line });
                i += 1;
                continue;
            }
            if (/^\s*(\[TOC\]|\[toc\]|\{:toc\})\s*$/.test(line)) {
                blocks.push({ type: "toc", raw: line.trim() });
                i += 1;
                continue;
            }
            if (isHR(line)) {
                blocks.push({ type: "hr", raw: line.trim() });
                i += 1;
                continue;
            }
            if (/^ {0,3}>/.test(line)) {
                var q = i + 1;
                while (q < lines.length && (/^ {0,3}>/.test(lines[q]) || !lines[q].trim())) {
                    if (!lines[q].trim() && !/^ {0,3}>/.test(lines[q + 1] || "")) {
                        break;
                    }
                    q += 1;
                }
                blocks.push({ type: "quote", raw: lines.slice(i, q).join("\n") });
                i = q;
                continue;
            }
            if (listInfo(line)) {
                var L = i + 1;
                while (L < lines.length) {
                    if (!lines[L].trim()) {
                        if (listInfo(lines[L + 1] || "") || /^( {2,}|\t)/.test(lines[L + 1] || "")) {
                            L += 1;
                            continue;
                        }
                        break;
                    }
                    if (listInfo(lines[L]) || /^( {2,}|\t)/.test(lines[L])) {
                        L += 1;
                        continue;
                    }
                    break;
                }
                var listRaw = lines.slice(i, L).join("\n");
                var kind = listInfo(line).kind;
                blocks.push({ type: kind === "task" ? "task" : kind, raw: listRaw });
                i = L;
                continue;
            }
            if (line.indexOf("|") !== -1 && isTableSep(lines[i + 1] || "")) {
                var t = i + 2;
                while (t < lines.length && lines[t].trim() && lines[t].indexOf("|") !== -1) {
                    t += 1;
                }
                blocks.push({ type: "table", raw: lines.slice(i, t).join("\n") });
                i = t;
                continue;
            }
            var foot = /^\[\^([^\]]+)\]:\s*([\s\S]*)$/.exec(line);
            if (foot) {
                var f = i + 1;
                while (f < lines.length && (/^\s+\S/.test(lines[f]) || !lines[f].trim())) {
                    if (!lines[f].trim() && !/^\s+\S/.test(lines[f + 1] || "")) {
                        break;
                    }
                    f += 1;
                }
                blocks.push({ type: "footnote", id: foot[1], raw: lines.slice(i, f).join("\n") });
                i = f;
                continue;
            }
            var link = /^ {0,3}\[([^\]]+)\]:\s+(\S+)/.exec(line);
            if (link) {
                blocks.push({ type: "linkdef", id: link[1], url: link[2], raw: line });
                i += 1;
                continue;
            }
            var p = i + 1;
            while (p < lines.length && lines[p].trim() && !startsBlock(lines[p], lines[p + 1])) {
                p += 1;
            }
            blocks.push({ type: "paragraph", raw: lines.slice(i, p).join("\n") });
            i = p;
        }
        return blocks;
    }

    function serialize(blocks) {
        return blocks.map(function (block) {
            return String(block.raw || "").replace(/\s+$/g, "");
        }).filter(function (raw) {
            return raw.length > 0;
        }).join("\n\n");
    }

    function holdSlot(slots, html) {
        slots.push(html);
        return "\u0000" + (slots.length - 1) + "\u0000";
    }

    function safeURL(url) {
        var value = String(url || "").trim();
        if (/^(javascript|data|vbscript):/i.test(value)) {
            return "#";
        }
        return value;
    }

    function imageURL(url, folder) {
        var raw = String(url || "").trim();
        if (raw.charAt(0) === "<" && raw.charAt(raw.length - 1) === ">") {
            raw = raw.slice(1, -1);
        }
        if (/^https?:\/\//i.test(raw)) {
            return raw;
        }
        if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) {
            return "";
        }
        var abs = raw;
        if (raw.charAt(0) !== "/") {
            var base = String(folder || "").replace(/\/$/, "");
            abs = base ? base + "/" + raw : raw;
        }
        return "mjimg://local?path=" + encodeURIComponent(abs);
    }

    function renderInline(source, ctx) {
        var slots = [];
        var text = String(source || "");
        text = text.replace(/`([^`\n]+)`/g, function (_, code) {
            return holdSlot(slots, "<code>" + escapeHTML(code) + "</code>");
        });
        text = text.replace(/\$([^\s$][^$\n]*?)\$/g, function (_, tex) {
            return holdSlot(slots, '<span class="math" data-tex="' + escapeHTML(tex) + '"></span>');
        });
        text = text.replace(/!\[([^\]]*)\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g, function (_, alt, url) {
            var src = imageURL(url, ctx && ctx.folder);
            if (!src) {
                return escapeHTML(alt);
            }
            return holdSlot(slots, '<img alt="' + escapeHTML(alt) + '" src="' + escapeHTML(src) + '" data-origin="' + escapeHTML(url) + '">');
        });
        text = text.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, function (_, label, url) {
            return holdSlot(slots, '<a href="' + escapeHTML(safeURL(url)) + '">' + escapeHTML(label) + "</a>");
        });
        text = text.replace(/\[([^\]]+)\]\[([^\]]*)\]/g, function (_, label, id) {
            var key = id || label;
            var href = (ctx && ctx.links && ctx.links[key]) || "";
            if (!href) {
                return holdSlot(slots, escapeHTML(label));
            }
            return holdSlot(slots, '<a href="' + escapeHTML(safeURL(href)) + '">' + escapeHTML(label) + "</a>");
        });
        text = text.replace(/\[\^([^\]]+)\]/g, function (_, id) {
            return holdSlot(slots, '<sup class="fnref"><a href="#fn-' + escapeHTML(id) + '">' + escapeHTML(id) + "</a></sup>");
        });
        text = text.replace(/<!--([\s\S]*?)-->/g, function (_, comment) {
            return holdSlot(slots, '<span class="comment">' + escapeHTML(comment) + "</span>");
        });
        text = text.replace(/<\/?(u|sup|sub)>/gi, function (tag) {
            return holdSlot(slots, tag.toLowerCase());
        });
        text = text.replace(/\\([\\|])/g, function (_, value) {
            return holdSlot(slots, escapeHTML(value));
        });
        text = text.replace(/<br\s*\/?>/gi, function () { return holdSlot(slots, "<br>"); });
        text = escapeHTML(text);
        text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        text = text.replace(/__([^_]+)__/g, "<strong>$1</strong>");
        text = text.replace(/(^|[^\*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
        text = text.replace(/(^|[^_])_([^_\n]+)_(?!_)/g, "$1<em>$2</em>");
        text = text.replace(/~~([^~]+)~~/g, "<del>$1</del>");
        text = text.replace(/==([^=\n]+)==/g, "<mark>$1</mark>");
        text = text.replace(/\u0000(\d+)\u0000/g, function (_, index) {
            return slots[Number(index)] || "";
        });
        return text;
    }

    function splitRow(line) {
        var value = line.trim();
        if (value.charAt(0) === "|") {
            value = value.slice(1);
        }
        if (value.charAt(value.length - 1) === "|") {
            value = value.slice(0, -1);
        }
        var cells = [], cell = "";
        for (var i = 0; i < value.length; i += 1) {
            if (value[i] === "\\" && (value[i + 1] === "|" || value[i + 1] === "\\")) {
                cell += value[i] + value[i + 1];
                i += 1;
            } else if (value[i] === "|") {
                cells.push(cell.trim());
                cell = "";
            } else { cell += value[i]; }
        }
        cells.push(cell.trim());
        return cells;
    }

    function slug(text, used) {
        var base = String(text || "").trim().toLowerCase().replace(/\s+/g, "-").replace(/[^\w\u4e00-\u9fff-]/g, "");
        if (!base) {
            base = "section";
        }
        var name = base;
        var n = 2;
        while (used[name]) {
            name = base + "-" + n;
            n += 1;
        }
        used[name] = true;
        return name;
    }

    function highlight(code, lang) {
        var escaped = escapeHTML(code);
        var words = {
            js: "const|let|var|function|return|if|else|for|while|class|new|this|import|export|from|async|await",
            javascript: "const|let|var|function|return|if|else|for|while|class|new|this|import|export|from|async|await",
            ts: "const|let|var|function|return|if|else|interface|type|class|import|export|from",
            py: "def|class|return|if|elif|else|for|while|import|from|as|with|try|except|lambda|None|True|False",
            python: "def|class|return|if|elif|else|for|while|import|from|as|with|try|except|lambda|None|True|False",
            sh: "if|then|else|fi|for|in|do|done|case|esac|echo|export|function",
            bash: "if|then|else|fi|for|in|do|done|case|esac|echo|export|function",
            css: "color|background|margin|padding|display|font|border|width|height",
            html: "html|head|body|div|span|script|style|link",
            json: "true|false|null",
            go: "func|package|import|return|if|else|for|range|type|struct|var|const",
            java: "class|public|private|static|void|return|if|else|new|import|package",
            c: "int|void|return|if|else|for|while|struct|const|include",
            cpp: "int|void|return|if|else|for|while|class|namespace|const|include"
        };
        Object.assign(words, {
            rust: "fn|let|mut|pub|struct|enum|impl|trait|use|mod|match|if|else|for|while|return|Self|self|Some|None|Ok|Err",
            csharp: "class|public|private|protected|static|void|return|using|namespace|async|await|var|new|if|else|interface|record",
            kotlin: "fun|val|var|class|object|when|if|else|return|package|import|suspend|data|sealed|interface",
            swift: "func|let|var|class|struct|enum|protocol|import|return|if|else|guard|async|await|some|nil",
            sql: "SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|ON|INSERT|INTO|VALUES|UPDATE|DELETE|CREATE|TABLE|ALTER|DROP|GROUP|BY|ORDER|LIMIT|NULL|select|from|where|join|insert|update|delete|create",
            php: "php|function|class|public|private|return|if|else|foreach|new|namespace|use|echo|null|true|false",
            ruby: "def|end|class|module|return|if|else|elsif|unless|do|each|require|nil|true|false",
            lua: "function|local|end|return|if|then|else|elseif|for|in|do|while|nil|true|false",
            dart: "void|class|final|const|var|import|return|if|else|async|await|Future|new|null",
            scala: "def|val|var|class|object|trait|extends|import|package|match|case|if|else|return",
            powershell: "function|param|if|else|foreach|return|Write-Host|Get-Content|Set-Content|Import-Module",
            yaml: "true|false|null|yes|no",
            toml: "true|false",
            dockerfile: "FROM|RUN|COPY|ADD|WORKDIR|ENV|ARG|EXPOSE|CMD|ENTRYPOINT|USER|LABEL"
        });
        var aliases = { "c++": "cpp", "c#": "csharp", cs: "csharp", rs: "rust", kt: "kotlin", rb: "ruby", yml: "yaml", ps1: "powershell", shell: "bash", zsh: "bash", "objective-c": "c" };
        if (!lang) {
            if (/\b(const|let|function)\b/.test(code)) { lang = "javascript"; }
            else if (/\b(public\s+class|System\.out)\b/.test(code)) { lang = "java"; }
            else if (/^\s*(def |from |import )/m.test(code)) { lang = "python"; }
            else if (/\b(SELECT|INSERT INTO|CREATE TABLE)\b/.test(code)) { lang = "sql"; }
            else if (/^\s*[{[]/.test(code) && /"[^"\n]+"\s*:/.test(code)) { lang = "json"; }
        }
        var list = words[aliases[lang] || lang];
        if (!list) {
            return escaped;
        }
        var keywords = new Set(list.split("|"));
        var tokens = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\x60(?:\\.|[^\x60\\])*\x60|\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|--[^\n]*|\b(?:0x[\da-fA-F]+|\d+(?:\.\d+)?)\b|\b[A-Za-z_]\w*\b/g;
        var html = "", cursor = 0, match;
        while ((match = tokens.exec(String(code)))) {
            html += escapeHTML(String(code).slice(cursor, match.index));
            var token = match[0], kind = "";
            if (/^["'`]/.test(token)) { kind = "string"; }
            else if (/^(\/\/|\/\*|#|--)/.test(token)) { kind = "comment"; }
            else if (/^\d/.test(token)) { kind = "number"; }
            else if (keywords.has(token)) { kind = "keyword"; }
            else if (/^\s*\(/.test(String(code).slice(tokens.lastIndex))) { kind = "function"; }
            html += kind ? '<span class="token ' + kind + '">' + escapeHTML(token) + '</span>' : escapeHTML(token);
            cursor = tokens.lastIndex;
        }
        return html + escapeHTML(String(code).slice(cursor));
    }

    function quoteBody(raw) {
        return String(raw || "").split("\n").map(function (line) {
            return line.replace(/^ {0,3}>\s?/, "");
        }).join("\n");
    }

    function renderBlock(block, ctx) {
        if (block.type === "heading") {
            var id = block.id || slug(block.text, ctx.used);
            block.id = id;
            return "<h" + block.level + ' id="' + id + '">' + renderInline(block.text, ctx) + "</h" + block.level + ">";
        }
        if (block.type === "code") {
            return '<pre class="code" data-lang="' + escapeHTML(block.lang || "") + '"><code>' +
                highlight(block.code || "", block.lang || "") + "</code></pre>";
        }
        if (block.type === "mermaid") {
            return '<div class="diagram"><div class="mermaid">' + escapeHTML(block.code || "") + "</div></div>";
        }
        if (block.type === "math") {
            return '<div class="math-block" data-tex="' + escapeHTML(block.tex || "") + '"><pre class="tex-source">' +
                escapeHTML(block.tex || "") + "</pre></div>";
        }
        if (block.type === "quote") {
            return "<blockquote>" + quoteBody(block.raw).split("\n").map(function (line) {
                return renderInline(line, ctx);
            }).join("<br>\n") + "</blockquote>";
        }
        if (block.type === "hr") {
            return "<hr>";
        }
        if (block.type === "toc") {
            var items = (ctx.headings || []).map(function (heading) {
                return '<li class="toc-l' + heading.level + '"><a href="#' + heading.id + '">' +
                    escapeHTML(heading.text) + "</a></li>";
            }).join("");
            return '<nav class="toc"><p>目录</p><ul>' + items + "</ul></nav>";
        }
        if (block.type === "ul" || block.type === "ol" || block.type === "task") {
            var tag = block.type === "ol" ? "ol" : "ul";
            var cls = block.type === "task" ? ' class="task"' : "";
            var itemsHtml = String(block.raw || "").split("\n").map(function (line) {
                if (!line.trim()) {
                    return "";
                }
                var info = listInfo(line);
                var body = info ? info.rest : line.trim();
                var bodyHtml = renderInline(body, ctx) || "<br>";
                if (info && info.task) {
                    var done = /\[[xX]\]/.test(info.task);
                    return "<li" + (done ? ' class="done"' : "") + ">" + bodyHtml + "</li>";
                }
                return "<li>" + bodyHtml + "</li>";
            }).join("");
            return "<" + tag + cls + ">" + itemsHtml + "</" + tag + ">";
        }
        if (block.type === "table") {
            var rows = String(block.raw || "").split("\n").filter(function (row) {
                return row.trim();
            });
            if (rows.length < 2) {
                return "<p>" + renderInline(block.raw, ctx) + "</p>";
            }
            var head = splitRow(rows[0]);
            var bodyRows = rows.slice(2).map(function (row) {
                var cells = splitRow(row).map(function (cell) {
                    return "<td>" + renderInline(cell, ctx) + "</td>";
                }).join("");
                return "<tr>" + cells + "</tr>";
            }).join("");
            var headHtml = head.map(function (cell) {
                return "<th>" + renderInline(cell, ctx) + "</th>";
            }).join("");
            return "<table><thead><tr>" + headHtml + "</tr></thead><tbody>" + bodyRows + "</tbody></table>";
        }
        if (block.type === "yaml") {
            return '<pre class="yaml">' + escapeHTML(block.raw) + "</pre>";
        }
        if (block.type === "footnote") {
            var id = block.id || "";
            var bodyText = String(block.raw || "").replace(/^\[\^[^\]]+\]:\s?/, "");
            return '<p class="footnote" id="fn-' + escapeHTML(id) + '"><sup>' + escapeHTML(id) + "</sup> " +
                renderInline(bodyText, ctx) + "</p>";
        }
        if (block.type === "linkdef") {
            return "";
        }
        return "<p>" + String(block.raw || "").split("\n").map(function (line) {
            return renderInline(line, ctx);
        }).join("<br>\n") + "</p>";
    }

    function renderPieces(markdown, options) {
        return renderBlockList(parseBlocks(markdown), options);
    }

    function renderBlockList(blocks, options) {
        var list = blocks || [];
        var ctx = buildContext(list, options && options.folder);
        return list.map(function (block) {
            if (block.type === "paragraph" && !String(block.raw || "").trim()) {
                return "<p><br></p>";
            }
            if (block.type === "heading" && !String(block.text || "").trim()) {
                var level = block.level || 1;
                return "<h" + level + ' id="' + escapeHTML(block.id || "") + '"><br></h' + level + ">";
            }
            if (block.type === "quote" && !quoteBody(block.raw).trim()) {
                return "<blockquote><br></blockquote>";
            }
            return renderBlock(block, ctx);
        });
    }

    function buildContext(blocks, folder) {
        var ctx = { folder: folder || "", links: {}, headings: [], used: {} };
        blocks.forEach(function (block) {
            if (block.type === "heading") {
                block.id = slug(block.text, ctx.used);
                ctx.headings.push(block);
            }
            if (block.type === "linkdef") {
                ctx.links[block.id] = block.url;
            }
        });
        return ctx;
    }

    function renderHTML(markdown, options) {
        var blocks = parseBlocks(markdown);
        var ctx = buildContext(blocks, options && options.folder);
        return blocks.map(function (block) {
            return renderBlock(block, ctx);
        }).join("\n");
    }

    function plainText(markdown) {
        return renderHTML(markdown, {}).replace(/<[^>]+>/g, " ")
            .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
            .replace(/\s+/g, " ").trim();
    }

    function counts(markdown) {
        var text = plainText(markdown);
        var chars = text.replace(/\s/g, "").length;
        var words = (text.match(/[A-Za-z0-9]+(?:'[A-Za-z0-9]+)?|[\u4e00-\u9fff]/g) || []).length;
        return { chars: chars, words: words, text: text };
    }

    function toggleWrap(text, start, end, left, right) {
        var sel = text.slice(start, end);
        var before = text.slice(Math.max(0, start - left.length), start);
        var after = text.slice(end, end + right.length);
        if (before === left && after === right) {
            return {
                text: text.slice(0, start - left.length) + sel + text.slice(end + right.length),
                start: start - left.length,
                end: end - left.length
            };
        }
        if (sel.indexOf(left) === 0 && sel.slice(sel.length - right.length) === right && sel.length >= left.length + right.length) {
            var inner = sel.slice(left.length, sel.length - right.length);
            return { text: text.slice(0, start) + inner + text.slice(end), start: start, end: start + inner.length };
        }
        return {
            text: text.slice(0, start) + left + sel + right + text.slice(end),
            start: start + left.length,
            end: end + left.length
        };
    }

    function lineBounds(text, start, end) {
        var from = text.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
        var to = text.indexOf("\n", Math.max(start, end - 1));
        if (to < 0) {
            to = text.length;
        }
        return [from, to];
    }

    function stripMarker(line) {
        return String(line || "")
            .replace(/^ {0,3}#{1,6}\s+/, "")
            .replace(/^ {0,3}>\s?/, "")
            .replace(/^ {0,3}([-*+]|\d+[.)])\s+(\[[ xX]\]\s+)?/, "");
    }

    function mapContent(chunk, fn) {
        return String(chunk || "").split("\n").map(function (line) {
            if (!line.trim()) {
                return line;
            }
            return fn(line);
        }).join("\n");
    }

    function setHeading(line, level) {
        var body = stripMarker(line);
        if (!level) {
            return body;
        }
        return Array(level + 1).join("#") + " " + body;
    }

    function headingLevel(line) {
        var match = /^(#{1,6})\s+/.exec(line);
        return match ? match[1].length : 0;
    }

    function everyContent(chunk, test) {
        var lines = String(chunk || "").split("\n").filter(function (line) {
            return line.trim();
        });
        return lines.length > 0 && lines.every(test);
    }

    function toggleQuote(chunk) {
        var quoted = everyContent(chunk, function (line) {
            return /^ {0,3}>/.test(line);
        });
        return mapContent(chunk, function (line) {
            if (quoted) {
                return line.replace(/^ {0,3}>\s?/, "");
            }
            return "> " + line;
        });
    }

    function toggleList(chunk, kind) {
        var active = everyContent(chunk, function (line) {
            var info = listInfo(line);
            if (!info) {
                return false;
            }
            if (kind === "task") {
                return info.kind === "task";
            }
            if (kind === "ol") {
                return info.kind === "ol";
            }
            return info.kind === "ul";
        });
        var number = 1;
        return mapContent(chunk, function (line) {
            var body = stripMarker(line);
            if (active) {
                return body;
            }
            if (kind === "ol") {
                var current = number;
                number += 1;
                return current + ". " + body;
            }
            if (kind === "task") {
                return "- [ ] " + body;
            }
            return "- " + body;
        });
    }

    function toggleTask(chunk) {
        return mapContent(chunk, function (line) {
            if (/\[[ xX]\]/.test(line)) {
                return /\[[xX]\]/.test(line) ? line.replace(/\[[xX]\]/, "[ ]") : line.replace(/\[[ ]\]/, "[x]");
            }
            var info = listInfo(line);
            if (info) {
                return line.replace(/^ {0,3}([-*+]|\d+[.)])\s+/, "- [ ] ");
            }
            return "- [ ] " + line;
        });
    }

    function indentChunk(chunk, out) {
        return String(chunk || "").split("\n").map(function (line) {
            if (!line.trim()) {
                return line;
            }
            if (out) {
                return line.replace(/^( {1,2}|\t)/, "");
            }
            return "  " + line;
        }).join("\n");
    }

    function wrapFence(chunk, left, right) {
        var text = String(chunk || "");
        if (text.indexOf(left) === 0 && text.lastIndexOf(right) === text.length - right.length) {
            return text.slice(left.length, text.length - right.length).replace(/^\n/, "").replace(/\n$/, "");
        }
        return left + "\n" + text + "\n" + right;
    }

    function transformChunk(chunk, name) {
        if (/^h[1-6]$/.test(name)) {
            return mapContent(chunk, function (line) {
                return setHeading(line, Number(name.slice(1)));
            });
        }
        if (name === "paragraph") {
            return mapContent(chunk, function (line) {
                return setHeading(line, 0);
            });
        }
        if (name === "headingUp" || name === "headingDown") {
            return mapContent(chunk, function (line) {
                var level = headingLevel(line);
                if (name === "headingUp") {
                    if (level === 0) {
                        return setHeading(line, 6);
                    }
                    return setHeading(line, Math.max(1, level - 1));
                }
                if (level === 0) {
                    return line;
                }
                if (level >= 6) {
                    return setHeading(line, 0);
                }
                return setHeading(line, level + 1);
            });
        }
        if (name === "quote") {
            return toggleQuote(chunk);
        }
        if (name === "ol" || name === "ul" || name === "task") {
            return toggleList(chunk, name);
        }
        if (name === "toggleTask") {
            return toggleTask(chunk);
        }
        if (name === "indent" || name === "outdent") {
            return indentChunk(chunk, name === "outdent");
        }
        if (name === "codeFence") {
            return wrapFence(chunk, "```", "```");
        }
        if (name === "mathBlock") {
            return wrapFence(chunk, "$$", "$$");
        }
        if (name === "hr") {
            return isHR(String(chunk || "").trim()) ? "" : "---";
        }
        if (name === "toc") {
            return "[TOC]";
        }
        if (name === "table") {
            if (isTableSep(String(chunk || "").split("\n")[1] || "")) {
                return chunk;
            }
            return "| 列 1 | 列 2 |\n| --- | --- |\n|  |  |";
        }
        return chunk;
    }

    function replaceBetween(text, start, end, insert) {
        return text.slice(0, start) + insert + text.slice(end);
    }

    function applyCommand(markdown, start, end, name) {
        var text = String(markdown || "");
        start = Math.max(0, Math.min(start || 0, text.length));
        end = Math.max(start, Math.min(end == null ? start : end, text.length));
        if (INLINE[name]) {
            return toggleWrap(text, start, end, INLINE[name][0], INLINE[name][1]);
        }
        if (name === "link") {
            var selected = text.slice(start, end) || "链接";
            var insert = "[" + selected + "](https://)";
            return { text: replaceBetween(text, start, end, insert), start: start + selected.length + 3, end: start + insert.length - 1 };
        }
        if (name === "image") {
            var alt = text.slice(start, end) || "图片";
            var image = "![" + alt + "]()";
            return { text: replaceBetween(text, start, end, image), start: start + image.length - 1, end: start + image.length - 1 };
        }
        if (name === "clear") {
            var cleared = text.slice(start, end)
                .replace(/\*\*|__|~~|==|`/g, "")
                .replace(/<\/?(u|sup|sub)>/gi, "")
                .replace(/<!--|-->/g, "");
            return { text: replaceBetween(text, start, end, cleared), start: start, end: start + cleared.length };
        }
        if (name === "yaml") {
            if (/^---\n[\s\S]*?\n---/.test(text)) {
                return { text: text, start: start, end: end };
            }
            var yaml = "---\ntitle: \n---\n\n";
            return { text: yaml + text, start: 4, end: 10 };
        }
        if (name === "footnote") {
            var max = 0;
            text.replace(/\[\^(\d+)\]/g, function (_, n) {
                max = Math.max(max, Number(n));
                return _;
            });
            var id = String(max + 1);
            var ref = "[^" + id + "]";
            var withRef = replaceBetween(text, start, end, ref);
            var def = "\n\n[^" + id + "]: ";
            return { text: withRef + def, start: withRef.length + def.length, end: withRef.length + def.length };
        }
        if (name === "linkRef") {
            var refId = "ref";
            var n = 1;
            while (text.indexOf("[" + refId + "]:") !== -1) {
                n += 1;
                refId = "ref" + n;
            }
            var use = "[" + (text.slice(start, end) || "文字") + "][" + refId + "]";
            var next = replaceBetween(text, start, end, use) + "\n\n[" + refId + "]: https://";
            return { text: next, start: next.length, end: next.length };
        }
        if (name === "insertBefore" || name === "insertAfter") {
            var bounds = lineBounds(text, start, end);
            if (name === "insertBefore") {
                var added = "\n\n";
                var at = bounds[0];
                return { text: text.slice(0, at) + added + text.slice(at), start: at, end: at };
            }
            var after = bounds[1];
            return { text: text.slice(0, after) + "\n\n" + text.slice(after), start: after + 2, end: after + 2 };
        }
        var range = lineBounds(text, start, end);
        var chunk = text.slice(range[0], range[1]);
        var transformed = transformChunk(chunk, name);
        var updated = text.slice(0, range[0]) + transformed + text.slice(range[1]);
        var caret = range[0] + transformed.length;
        return { text: updated, start: caret, end: caret };
    }

    function docxRuns(source) {
        var text = String(source || "");
        var pattern = /(\*\*[^*]+\*\*|\*[^*\n]+\*|~~[^~]+~~|`[^`\n]+`)/g;
        var html = "";
        var last = 0;
        var match;
        function run(value, style) {
            var open = style ? "<w:rPr>" + style + "</w:rPr>" : "";
            return "<w:r>" + open + '<w:t xml:space="preserve">' + escapeHTML(value) + "</w:t></w:r>";
        }
        while ((match = pattern.exec(text))) {
            if (match.index > last) {
                html += run(text.slice(last, match.index), "");
            }
            var token = match[0];
            if (token.indexOf("**") === 0) {
                html += run(token.slice(2, -2), "<w:b/>");
            } else if (token.charAt(0) === "*") {
                html += run(token.slice(1, -1), "<w:i/>");
            } else if (token.indexOf("~~") === 0) {
                html += run(token.slice(2, -2), "<w:strike/>");
            } else {
                html += run(token.slice(1, -1), '<w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/>');
            }
            last = match.index + token.length;
        }
        if (last < text.length) {
            html += run(text.slice(last), "");
        }
        if (!html) {
            html = run("", "");
        }
        return html;
    }

    function docxParagraph(text, style) {
        var prop = style ? '<w:pPr><w:pStyle w:val="' + style + '"/></w:pPr>' : "";
        return "<w:p>" + prop + docxRuns(text) + "</w:p>";
    }

    function docxDocument(markdown) {
        var blocks = parseBlocks(markdown);
        var body = blocks.map(function (block) {
            if (block.type === "heading") {
                return docxParagraph(block.text, "Heading" + block.level);
            }
            if (block.type === "hr") {
                return docxParagraph("────────", "");
            }
            if (block.type === "code" || block.type === "mermaid" || block.type === "yaml") {
                return docxParagraph(block.code || block.raw, "Code");
            }
            if (block.type === "math") {
                return docxParagraph(block.tex || block.raw, "Code");
            }
            if (block.type === "quote") {
                return docxParagraph(quoteBody(block.raw).replace(/\n/g, " "), "Quote");
            }
            if (block.type === "ul" || block.type === "ol" || block.type === "task") {
                return String(block.raw || "").split("\n").filter(function (line) {
                    return line.trim();
                }).map(function (line, index) {
                    var info = listInfo(line);
                    var prefix = block.type === "ol" ? (index + 1) + ". " : "• ";
                    if (info && info.task) {
                        prefix = (/\[[xX]\]/.test(info.task) ? "☑ " : "☐ ");
                    }
                    return docxParagraph(prefix + (info ? info.rest : line), "");
                }).join("");
            }
            if (block.type === "table") {
                var rows = String(block.raw || "").split("\n").filter(function (row) {
                    return row.trim() && !isTableSep(row);
                });
                var table = rows.map(function (row) {
                    var cells = splitRow(row).map(function (cell) {
                        return '<w:tc><w:tcPr><w:tcW w:w="4500" w:type="dxa"/></w:tcPr>' + docxParagraph(cell, "") + "</w:tc>";
                    }).join("");
                    return "<w:tr>" + cells + "</w:tr>";
                }).join("");
                return '<w:tbl><w:tblPr><w:tblW w:w="9000" w:type="dxa"/></w:tblPr>' + table + "</w:tbl>";
            }
            if (block.type === "linkdef" || block.type === "toc") {
                return "";
            }
            return docxParagraph(String(block.raw || "").replace(/\n/g, " "), "");
        }).join("");
        return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
            "<w:body>" + body +
            '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr>' +
            "</w:body></w:document>";
    }

    var exportCSS = [
        "body{font:16px/1.7 'Songti SC','Iowan Old Style',Palatino,serif;color:#221c16;max-width:760px;margin:40px auto;padding:0 24px;}",
        "pre,code{font-family:'SF Mono',ui-monospace,Menlo,monospace;} pre{background:#f4f0e8;padding:12px 14px;overflow:auto;}",
        "table{border-collapse:collapse;width:100%;} td,th{border:1px solid #d9d0c3;padding:6px 8px;}",
        "blockquote{border-left:3px solid #b9a48a;margin-left:0;padding-left:14px;color:#4d453c;}",
        "img{max-width:100%;} mark{background:#f3df9a;} .token{color:#8c3b2a;}"
    ].join("");

    function exportDocument(markdown, title, withStyle, folder) {
        var body = renderHTML(markdown, { folder: folder });
        var style = withStyle ? "<style>" + exportCSS + "</style>" : "";
        return "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>" +
            escapeHTML(title || "墨笺") + "</title>" + style + "</head><body>" + body + "</body></html>";
    }

    function selfTest() {
        var failures = [];
        function check(name, cond) {
            if (!cond) {
                failures.push(name);
            }
        }
        var strong = applyCommand("hello", 0, 5, "strong");
        check("strong", strong.text === "**hello**");
        var again = applyCommand(strong.text, 2, 7, "strong");
        check("strong-off", again.text === "hello");
        var heading = applyCommand("正文", 0, 2, "h1");
        check("h1", heading.text === "# 正文");
        var html = renderHTML("# 标题\n\n正文 **粗**\n\n- 一项\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\n$$\nx\n$$\n\n```mermaid\ngraph TD\n```\n\n[TOC]\n", {});
        check("render-h1", html.indexOf("<h1") !== -1 && html.indexOf("标题") !== -1);
        check("render-strong", html.indexOf("<strong>粗</strong>") !== -1);
        check("render-list", html.indexOf("<li>") !== -1 && html.indexOf("一项") !== -1);
        check("render-table", html.indexOf("<table>") !== -1 && html.indexOf("<td>") !== -1);
        check("render-math", html.indexOf("math-block") !== -1 && html.indexOf("data-tex") !== -1);
        check("render-mermaid", html.indexOf("mermaid") !== -1 && html.indexOf("graph TD") !== -1);
        check("render-toc", html.indexOf('href="#') !== -1);
        var round = serialize(parseBlocks("# 甲\n\n乙"));
        check("roundtrip", round === "# 甲\n\n乙");
        var docx = docxDocument("# 标题\n\n文字");
        check("docx", docx.indexOf("标题") !== -1 && docx.indexOf("<w:document") !== -1);
        var quote = applyCommand("句子", 0, 2, "quote");
        check("quote", quote.text === "> 句子");
        var task = applyCommand("待办", 0, 2, "task");
        check("task", task.text === "- [ ] 待办");
        var flipped = applyCommand(task.text, 0, task.text.length, "toggleTask");
        check("task-flip", flipped.text.indexOf("[x]") !== -1);
        check("unsafe-link", renderHTML("[x](javascript:alert(1))", {}).indexOf("javascript:") === -1);
        var blanks = renderBlockList([
            { type: "paragraph", raw: "上一行" },
            { type: "paragraph", raw: "" },
            { type: "paragraph", raw: "下一行" }
        ], {});
        check("blank-line", blanks.length === 3 && blanks[1] === "<p><br></p>" && blanks[2].indexOf("下一行") !== -1);
        return failures;
    }

    return {
        parseBlocks: parseBlocks,
        serialize: serialize,
        renderHTML: renderHTML,
        renderPieces: renderPieces,
        renderBlockList: renderBlockList,
        renderInline: renderInline,
        highlight: highlight,
        plainText: plainText,
        counts: counts,
        applyCommand: applyCommand,
        docxDocument: docxDocument,
        exportDocument: exportDocument,
        selfTest: selfTest
    };
});
