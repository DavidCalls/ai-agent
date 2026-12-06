(function () {
    var md = window.MojianMarkdown;
    var state = {
        markdown: "",
        saved: "",
        path: "",
        folder: "",
        files: [],
        theme: "paper",
        fontSize: 18,
        sourceMode: false,
        typewriter: false,
        focus: false,
        sidebar: false,
        panel: "outline",
        editing: null,
        current: 0,
        undo: [],
        redo: [],
        undoArmed: false,
        polishJob: 0,
        polishTarget: null,
        polishText: "",
        polishOrigin: "",
        polishPrevious: "",
        polishHistory: [],
        polishPending: "",
        polishRound: 0,
        polishView: "origin",
        polishNotes: "",
        polishTurns: [],
        polishStyle: "polish",
        polishChunks: 0,
        polishError: "",
        polishDone: false
    };

    function $(id) { return document.getElementById(id); }

    // 主题。与原生「格式 → 主题」菜单一致。
    var THEMES = [
        { id: "paper", label: "素纸", dark: false },
        { id: "whitey", label: "白", dark: false },
        { id: "github", label: "Github", dark: false },
        { id: "gothic", label: "Gothic", dark: false },
        { id: "newsprint", label: "报刊", dark: false },
        { id: "pixyll", label: "Pixyll", dark: false },
        { id: "night", label: "夜色", dark: true },
        { id: "ink", label: "松烟", dark: true },
        { id: "press", label: "钤印", dark: false }
    ];

    function isDarkTheme(theme) {
        for (var i = 0; i < THEMES.length; i += 1) {
            if (THEMES[i].id === theme) { return THEMES[i].dark; }
        }
        return false;
    }

    function post(name, data) {
        try {
            window.webkit.messageHandlers.mojian.postMessage({ name: name, data: data || {} });
        } catch (error) {
            /* 页面单独打开时没有原生宿主。 */
        }
    }

    function blocks() {
        var list = state.liveBlocks || md.parseBlocks(state.markdown);
        return list.slice();
    }

    function writeBlocks(next) {
        var kept = [];
        (next || []).forEach(function (block) {
            var raw = String(block && block.raw || "");
            if (!raw.trim()) {
                kept.push({ type: "paragraph", raw: "" });
                return;
            }
            var parsed = md.parseBlocks(raw);
            if (!parsed.length) {
                kept.push({ type: "paragraph", raw: "" });
                return;
            }
            parsed.forEach(function (part) { kept.push(part); });
        });
        state.liveBlocks = kept;
        state.markdown = md.serialize(kept);
    }

    function assignMarkdown(text) {
        state.markdown = text;
        state.liveBlocks = null;
    }

    function markDirty() {
        var dirty = state.markdown !== state.saved;
        post("dirty", { dirty: dirty });
    }

    function pushUndo() {
        if (state.undo.length && state.undo[state.undo.length - 1] === state.markdown) {
            return;
        }
        state.undo.push(state.markdown);
        if (state.undo.length > 80) {
            state.undo.shift();
        }
        state.redo = [];
        state.undoArmed = true;
    }

    function activeField() {
        var field = document.activeElement;
        if (field && (field.tagName === "TEXTAREA" || field.isContentEditable)) {
            return field;
        }
        return null;
    }

    function resize(field) {
        field.style.height = "auto";
        field.style.height = Math.max(field.scrollHeight, 28) + "px";
    }

    function commitField() {
        if (state.sourceMode) {
            assignMarkdown($("source").value);
            return;
        }
        var live = document.activeElement && document.activeElement.closest && document.activeElement.closest(".block");
        if (live) { storeSection(live); }
    }

    function decorate(root) {
        if (window.katex) {
            root.querySelectorAll(".math[data-tex], .math-block[data-tex]").forEach(function (node) {
                try {
                    window.katex.render(node.getAttribute("data-tex") || "", node, {
                        throwOnError: false,
                        displayMode: node.classList.contains("math-block")
                    });
                } catch (error) {
                    node.textContent = node.getAttribute("data-tex") || "";
                }
            });
        }
        if (window.mermaid) {
            var nodes = [].slice.call(root.querySelectorAll(".mermaid")).filter(function (node) {
                return node.dataset.processed !== "true" && !node.mojianRendering;
            });
            if (!nodes.length) {
                return Promise.resolve();
            }
            try {
                var dark = isDarkTheme(state.theme);
                window.mermaid.initialize({
                    startOnLoad: false,
                    securityLevel: "strict",
                    theme: dark ? "dark" : "default"
                });
                nodes.forEach(function (node) { node.mojianRendering = true; });
                return Promise.resolve(window.mermaid.run({ nodes: nodes })).catch(function () {
                    // Mermaid already shows its parse error inside the diagram.
                }).finally(function () {
                    nodes.forEach(function (node) { node.mojianRendering = false; });
                });
            } catch (error) {
                nodes.forEach(function (node) {
                    node.textContent = node.textContent;
                });
            }
        }
        return Promise.resolve();
    }

    function renderSidebar() {
        var body = $("sidebody");
        body.innerHTML = "";
        var list = blocks();
        if (state.panel === "outline") {
            list.forEach(function (block, index) {
                if (block.type !== "heading") {
                    return;
                }
                var button = document.createElement("button");
                button.className = "outline-item l" + block.level;
                button.textContent = block.text || "标题";
                button.dataset.index = String(index);
                button.classList.toggle("current", index === state.current);
                button.addEventListener("click", function () {
                    revealBlock(index, false);
                });
                body.appendChild(button);
            });
            if (!body.childNodes.length) {
                body.textContent = "还没有标题";
            }
            return;
        }
        var files = state.files || [];
        files.forEach(function (file) {
            var button = document.createElement("button");
            button.className = "side-item" + (file.dir ? " dir" : "");
            button.textContent = file.name;
            button.addEventListener("click", function () {
                post("openPath", { path: file.path, dir: !!file.dir });
            });
            body.appendChild(button);
        });
        if (!files.length) {
            body.textContent = "这个文件夹里没有可显示的条目";
        }
    }

    function updateStatus() {
        var count = md.counts(state.markdown);
        var name = state.path ? state.path.split("/").pop() : "未命名";
        $("status-text").textContent = name + " · " + count.words + " 词 · " + count.chars + " 字";
        $("status-mode").textContent = state.sourceMode ? "源码" : "正文";
    }

    function inlineMarkdown(node) {
        var out = "";
        function walk(current) {
            if (!current) { return; }
            current.childNodes.forEach(function (child) {
                if (child.nodeType === 3) {
                    out += child.textContent.replace(/\u00a0/g, " ");
                    return;
                }
                var name = child.nodeName;
                if (name === "BR") { out += "\n"; return; }
                if (name === "STRONG" || name === "B") { out += "**"; walk(child); out += "**"; return; }
                if (name === "EM" || name === "I") { out += "*"; walk(child); out += "*"; return; }
                if (name === "DEL" || name === "S" || name === "STRIKE") { out += "~~"; walk(child); out += "~~"; return; }
                if (name === "MARK") { out += "=="; walk(child); out += "=="; return; }
                if (name === "CODE" && (!child.parentNode || child.parentNode.nodeName !== "PRE")) {
                    out += "`" + child.textContent + "`";
                    return;
                }
                if (name === "A") {
                    out += "[";
                    walk(child);
                    out += "](" + (child.getAttribute("href") || "") + ")";
                    return;
                }
                if (name === "IMG") {
                    var origin = child.getAttribute("data-origin") || "";
                    out += "![" + (child.getAttribute("alt") || "") + "](" + origin + ")";
                    return;
                }
                if (name === "DIV" || name === "P") {
                    if (out && !out.endsWith("\n")) { out += "\n"; }
                    walk(child);
                    if (!out.endsWith("\n")) { out += "\n"; }
                    return;
                }
                walk(child);
            });
        }
        walk(node);
        return out;
    }

    function sectionToRaw(section) {
        var kind = section.dataset.kind;
        if (kind === "heading") {
            var level = Number(section.dataset.level || "1");
            var head = section.querySelector("h1,h2,h3,h4,h5,h6") || section;
            return Array(level + 1).join("#") + " " + inlineMarkdown(head).replace(/\n/g, " ").trim();
        }
        if (kind === "quote") {
            var quoted = inlineMarkdown(section.querySelector("blockquote") || section);
            return quoted.split("\n").map(function (line) { return "> " + line; }).join("\n");
        }
        if (kind === "ul" || kind === "ol" || kind === "task") {
            var lines = [];
            section.querySelectorAll("li").forEach(function (item, i) {
                var text = inlineMarkdown(item).trim();
                if (kind === "ol") { lines.push((i + 1) + ". " + text); }
                else if (kind === "task") { lines.push("- [" + (item.classList.contains("done") ? "x" : " ") + "] " + text); }
                else { lines.push("- " + text); }
            });
            return lines.join("\n");
        }
        if (kind === "code") {
            var code = section.querySelector("code");
            var content = code ? code.textContent : "";
            var fenceLength = 3;
            (content.match(/`{3,}/g) || []).forEach(function (run) { fenceLength = Math.max(fenceLength, run.length + 1); });
            var fence = Array(fenceLength + 1).join("`");
            return fence + (section.dataset.lang || "") + "\n" + content + "\n" + fence;
        }
        if (kind === "math") {
            var live = section.querySelector(".source-inline");
            var tex = live ? live.textContent : (section.dataset.tex || "");
            return "$$\n" + tex.replace(/\n$/, "") + "\n$$";
        }
        if (kind === "table") {
            var table = section.querySelector("table");
            if (!table) { return (blocks()[Number(section.dataset.index)] || {}).raw || ""; }
            var rows = [].slice.call(table.rows).map(function (row) {
                return "| " + [].slice.call(row.cells).map(function (cell) {
                    return inlineMarkdown(cell).replace(/\n$/, "").replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/\n/g, "<br>").trim();
                }).join(" | ") + " |";
            });
            var previous = (blocks()[Number(section.dataset.index)] || {}).raw || "";
            var separator = section.dataset.separator || previous.split("\n")[1] || "| " + [].slice.call(table.rows[0].cells).map(function () { return "---"; }).join(" | ") + " |";
            rows.splice(1, 0, separator);
            return rows.join("\n");
        }
        if (kind === "yaml" || kind === "mermaid") {
            var source = section.querySelector(".source-inline");
            if (!source) { return (blocks()[Number(section.dataset.index)] || {}).raw || ""; }
            var value = source.innerText.replace(/\n$/, "");
            return kind === "mermaid" ? "```mermaid\n" + value + "\n```" : value;
        }
        if (kind === "hr") { return "---"; }
        var para = section.querySelector("p") || section.querySelector("[contenteditable='true']") || section;
        return inlineMarkdown(para).replace(/\n$/, "");
    }

    function storeSection(section) {
        if (!section) { return; }
        section.mojianRenderKey = null;
        var index = Number(section.dataset.index);
        var raw = sectionToRaw(section);
        var list = blocks();
        if (!list[index]) {
            writeBlocks([{ type: "paragraph", raw: raw }]);
        } else {
            list[index] = { type: list[index].type, raw: raw };
            writeBlocks(list);
        }
        markDirty();
        updateStatus();
        renderSidebar();
    }

    function focusEditable(index, atEnd, itemIndex, offset) {
        var section = document.querySelector('#doc .block[data-index="' + index + '"]');
        if (!section) { return; }
        var nodes = section.querySelectorAll("[contenteditable='true']");
        var el = nodes[itemIndex || 0] || nodes[0];
        if (!el) { return; }
        el.focus({ preventScroll: true });
        var range = document.createRange();
        if (offset != null) {
            var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            var node, remaining = offset;
            range.selectNodeContents(el);
            range.collapse(false);
            while ((node = walker.nextNode())) {
                if (remaining <= node.textContent.length) {
                    range.setStart(node, remaining);
                    range.collapse(true);
                    break;
                }
                remaining -= node.textContent.length;
            }
        } else if (!atEnd && el.childNodes.length === 1 && el.firstChild.nodeName === "BR") {
            range.setStart(el, 0);
            range.collapse(true);
        } else {
            range.selectNodeContents(el);
            range.collapse(!atEnd);
        }
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        var box = range.getBoundingClientRect();
        if (!box.height) { box = el.getBoundingClientRect(); }
        if (box.top < 16) { window.scrollBy(0, box.top - 16); }
        else if (box.bottom > window.innerHeight - 48) { window.scrollBy(0, box.bottom - window.innerHeight + 48); }
    }

    function replaceBlockMarkdown(index, raw, focusIndex, atEnd) {
        var list = blocks();
        var parts = md.parseBlocks(raw);
        if (!parts.length) { parts = [{ type: "paragraph", raw: "" }]; }
        if (!list.length) {
            writeBlocks(parts);
        } else {
            var args = [index, 1].concat(parts);
            list.splice.apply(list, args);
            writeBlocks(list);
        }
        if (focusIndex === -1) {
            state.focusIndex = null;
        } else {
            state.current = focusIndex == null ? index : focusIndex;
            state.focusIndex = state.current;
        }
        state.focusItem = 0;
        state.caretAtEnd = !!atEnd;
        markDirty();
        render();
    }

    function applyLiveShortcut(section) {
        var editable = section.querySelector("[contenteditable='true']");
        if (!editable || section.dataset.kind !== "paragraph" && section.dataset.kind !== "heading") { return false; }
        var text = editable.innerText.replace(/\u00a0/g, " ").replace(/\n$/, "");
        var index = Number(section.dataset.index);
        if (section.dataset.kind === "paragraph") {
            var heading = /^(#{1,6}) (.*)$/.exec(text);
            if (heading) { replaceBlockMarkdown(index, heading[1] + " " + heading[2], index, true); return true; }
            if (/^[-*+] /.test(text)) { replaceBlockMarkdown(index, text.replace(/^[+*] /, "- "), index, true); return true; }
            if (/^\d+\. /.test(text)) { replaceBlockMarkdown(index, text, index, true); return true; }
            if (/^> /.test(text)) { replaceBlockMarkdown(index, text, index, true); return true; }
            if (/^```[\w-]*$/.test(text)) {
                replaceBlockMarkdown(index, "```" + text.slice(3) + "\n\n```", index, false);
                return true;
            }
            if (text.trim() === "$$") { replaceBlockMarkdown(index, "$$\n\n$$", index, false); return true; }
            if (/^(-{3,}|\*{3,}|_{3,})$/.test(text.trim())) { replaceBlockMarkdown(index, "---", index, false); return true; }
        }
        if (/\*\*[^*\n]+\*\*|(^|[^*])\*[^*\n]+\*|~~[^~\n]+~~|`[^`\n]+`|==[^=\n]+==/.test(text)) {
            replaceBlockMarkdown(index, sectionToRaw(section), index, true);
            return true;
        }
        return false;
    }

    function rangeBox(range) {
        var box = document.createElement("div");
        box.appendChild(range.cloneContents());
        return box;
    }

    function caretAtStart(editable) {
        var sel = window.getSelection();
        if (!sel.rangeCount || !sel.isCollapsed) { return false; }
        var range = sel.getRangeAt(0);
        if (!editable.contains(range.startContainer)) { return false; }
        var pre = document.createRange();
        pre.selectNodeContents(editable);
        pre.setEnd(range.startContainer, range.startOffset);
        return pre.toString().length === 0;
    }

    function caretAtEnd(editable) {
        var sel = window.getSelection();
        if (!sel.rangeCount || !sel.isCollapsed) { return false; }
        var range = sel.getRangeAt(0);
        if (!editable.contains(range.endContainer)) { return false; }
        var after = document.createRange();
        after.selectNodeContents(editable);
        after.setStart(range.endContainer, range.endOffset);
        return after.toString().length === 0;
    }

    function selectionHalves(editable) {
        var sel = window.getSelection();
        if (!sel.rangeCount || !editable.contains(sel.getRangeAt(0).startContainer)) { return null; }
        var range = sel.getRangeAt(0);
        var before = document.createRange();
        before.selectNodeContents(editable);
        before.setEnd(range.startContainer, range.startOffset);
        var after = document.createRange();
        after.selectNodeContents(editable);
        after.setStart(range.endContainer, range.endOffset);
        return {
            left: inlineMarkdown(rangeBox(before)).replace(/\n$/, ""),
            right: inlineMarkdown(rangeBox(after)).replace(/^\n/, "")
        };
    }

    function commitSplit(index, parts, focusIndex, itemIndex) {
        var list = blocks();
        if (!list.length) { list = [{ type: "paragraph", raw: "" }]; }
        var at = Math.min(index, list.length - 1);
        list.splice.apply(list, [at, 1].concat(parts));
        writeBlocks(list);
        state.current = focusIndex;
        state.focusIndex = focusIndex;
        state.focusItem = itemIndex || 0;
        state.caretAtEnd = false;
        markDirty();
        render();
    }

    function onListEnter(section, editable) {
        var kind = section.dataset.kind;
        var index = Number(section.dataset.index);
        var items = [].slice.call(section.querySelectorAll("li"));
        var which = Math.max(0, items.indexOf(editable));
        var halves = selectionHalves(editable) || { left: inlineMarkdown(editable).replace(/\n/g, " ").trim(), right: "" };
        var left = halves.left.replace(/\n/g, " ").trim();
        var right = halves.right.replace(/\n/g, " ").trim();
        var texts = items.map(function (item) { return inlineMarkdown(item).replace(/\n/g, " ").trim(); });
        var done = items.map(function (item) { return item.classList.contains("done"); });
        if (!left && !right) {
            var kept = texts.filter(function (_, i) { return i !== which; });
            var keptDone = done.filter(function (_, i) { return i !== which; });
            var parts = [];
            if (kept.length) {
                parts.push({
                    type: kind,
                    raw: kept.map(function (text, i) {
                        if (kind === "ol") { return (i + 1) + ". " + text; }
                        if (kind === "task") { return "- [" + (keptDone[i] ? "x" : " ") + "] " + text; }
                        return "- " + text;
                    }).join("\n")
                });
            }
            parts.push({ type: "paragraph", raw: "" });
            commitSplit(index, parts, index + (kept.length ? 1 : 0), 0);
            return;
        }
        var next = [];
        var nextDone = [];
        texts.forEach(function (text, i) {
            if (i !== which) {
                next.push(text);
                nextDone.push(done[i]);
                return;
            }
            next.push(left);
            nextDone.push(done[i]);
            next.push(right);
            nextDone.push(false);
        });
        var raw = next.map(function (text, i) {
            if (kind === "ol") { return (i + 1) + ". " + text; }
            if (kind === "task") { return "- [" + (nextDone[i] ? "x" : " ") + "] " + text; }
            return "- " + text;
        }).join("\n");
        commitSplit(index, [{ type: kind, raw: raw }], index, which + 1);
    }

    var TABLE_ACTIONS = [
        ["rowBefore", "上方插入行"], ["rowAfter", "下方插入行"],
        ["columnBefore", "左侧插入列"], ["columnAfter", "右侧插入列"],
        ["deleteRow", "删除行"], ["deleteColumn", "删除列"]
    ];

    function tableAction(section, action) {
        var table = section.querySelector("table");
        if (!table) { return; }
        storeSection(section);
        pushUndo();
        var index = Number(section.dataset.index);
        var row = Number(section.dataset.row || 0);
        var col = Number(section.dataset.column || 0);
        var rows = [].slice.call(table.rows).map(function (tr) {
            return [].slice.call(tr.cells).map(function (cell) { return cell.innerHTML; });
        });
        var count = rows[0].length;
        var raw = (blocks()[index] || {}).raw || "";
        var alignment = (raw.split("\n")[1] || "").split("|").map(function (value) { return value.trim(); }).filter(Boolean);
        if (alignment.length !== count) { alignment = Array(count).fill("---"); }
        if (action === "rowBefore" || action === "rowAfter") {
            row += action === "rowAfter" ? 1 : 0;
            rows.splice(row, 0, Array(count).fill(""));
        } else if (action === "columnBefore" || action === "columnAfter") {
            col += action === "columnAfter" ? 1 : 0;
            rows.forEach(function (cells) { cells.splice(col, 0, ""); });
            alignment.splice(col, 0, "---");
        } else if (action === "deleteRow") {
            rows.splice(row, 1);
            row = Math.min(row, rows.length - 1);
        } else if (action === "deleteColumn") {
            rows.forEach(function (cells) { cells.splice(col, 1); });
            alignment.splice(col, 1);
            col = Math.min(col, alignment.length - 1);
        } else { return; }
        if (!rows.length || !rows[0].length) {
            var list = blocks();
            list.splice(index, 1);
            if (!list.length) { list.push({ type: "paragraph", raw: "" }); }
            writeBlocks(list);
            state.current = Math.min(index, list.length - 1);
            state.focusIndex = state.current;
            state.focusItem = 0;
        } else {
            var next = document.createElement("table");
            var head = next.createTHead();
            var body = next.createTBody();
            rows.forEach(function (cells, r) {
                var tr = (r === 0 ? head : body).insertRow();
                cells.forEach(function (value) {
                    var cell = document.createElement(r === 0 ? "th" : "td");
                    cell.innerHTML = value;
                    tr.appendChild(cell);
                });
            });
            table.replaceWith(next);
            section.dataset.separator = "| " + alignment.join(" | ") + " |";
            storeSection(section);
            state.current = index;
            state.focusIndex = index;
            state.focusItem = row * rows[0].length + col;
        }
        state.caretAtEnd = false;
        markDirty();
        render();
    }

    function deleteCodeBlock(section) {
        storeSection(section);
        pushUndo();
        var list = blocks(), index = Number(section.dataset.index);
        list.splice(index, 1);
        if (!list.length) { list.push({ type: "paragraph", raw: "" }); }
        writeBlocks(list);
        state.current = Math.min(index, list.length - 1);
        state.focusIndex = state.current;
        state.focusItem = 0;
        state.caretOffset = 0;
        markDirty();
        render();
    }

    function highlightCodeInput(editable, section) {
        var selection = window.getSelection(), range = selection.rangeCount ? selection.getRangeAt(0) : null;
        var start = null, end = null;
        if (range && editable.contains(range.startContainer) && editable.contains(range.endContainer)) {
            var prefix = document.createRange();
            prefix.selectNodeContents(editable);
            prefix.setEnd(range.startContainer, range.startOffset);
            start = prefix.toString().length;
            prefix.setEnd(range.endContainer, range.endOffset);
            end = prefix.toString().length;
        }
        var text = editable.innerText.replace(/\r\n/g, "\n");
        editable.innerHTML = md.highlight(text, section.dataset.lang || "") || "<br>";
        if (start == null) { return; }
        function point(offset) {
            var walker = document.createTreeWalker(editable, NodeFilter.SHOW_TEXT), node;
            while ((node = walker.nextNode())) {
                if (offset <= node.textContent.length) { return [node, offset]; }
                offset -= node.textContent.length;
            }
            return [editable, editable.childNodes.length];
        }
        var from = point(start), to = point(end), restored = document.createRange();
        restored.setStart(from[0], from[1]);
        restored.setEnd(to[0], to[1]);
        selection.removeAllRanges();
        selection.addRange(restored);
    }

    function onRichKeydown(event) {
        if (event.isComposing || event.keyCode === 229) { return; }
        var editable = event.currentTarget;
        var section = editable.closest(".block");
        if (!section) { return; }
        var kind = section.dataset.kind;
        var index = Number(section.dataset.index);
        if (kind === "code" && (event.key === "Backspace" || event.key === "Delete") && !editable.textContent.trim()) {
            event.preventDefault();
            deleteCodeBlock(section);
            return;
        }
        if (kind === "code" && event.key === "Tab") {
            event.preventDefault();
            document.execCommand("insertText", false, "    ");
            storeSection(section);
            return;
        }
        if (kind === "table") {
            if (event.key === "Tab") {
                event.preventDefault();
                var cells = [].slice.call(section.querySelectorAll("th,td"));
                var next = cells.indexOf(editable) + (event.shiftKey ? -1 : 1);
                if (next >= cells.length) {
                    pushUndo();
                    var table = section.querySelector("table");
                    var row = table.tBodies[0].insertRow();
                    for (var col = 0; col < table.rows[0].cells.length; col += 1) {
                        var cell = row.insertCell();
                        cell.contentEditable = "true";
                        bindEditable(cell, section);
                    }
                    storeSection(section);
                    cells = [].slice.call(section.querySelectorAll("th,td"));
                }
                if (next >= 0 && cells[next]) { cells[next].focus(); }
            } else if (event.key === "Enter") {
                event.preventDefault();
                pushUndo();
                document.execCommand("insertLineBreak");
                storeSection(section);
            }
            return;
        }
        if (event.key === "Enter" && (kind === "code" || editable.classList.contains("source-inline"))) {
            event.preventDefault();
            document.execCommand("insertText", false, "\n");
            if (kind === "code") { storeSection(section); }
            return;
        }
        if (event.key === "Enter" && event.shiftKey) {
            if (kind === "paragraph" || kind === "quote" || kind === "ul" || kind === "ol" || kind === "task") {
                event.preventDefault();
                document.execCommand("insertLineBreak");
                storeSection(section);
            }
            return;
        }
        if (event.key === "Enter" && (kind === "ul" || kind === "ol" || kind === "task")) {
            event.preventDefault();
            pushUndo();
            onListEnter(section, editable);
            return;
        }
        if (event.key === "Enter" && (kind === "paragraph" || kind === "heading" || kind === "quote")) {
            event.preventDefault();
            pushUndo();
            var halves = selectionHalves(editable);
            if (!halves) { halves = { left: inlineMarkdown(editable).replace(/\n$/, ""), right: "" }; }
            var leftRaw = halves.left;
            var rightRaw = halves.right;
            if (kind === "heading") {
                leftRaw = Array(Number(section.dataset.level || "1") + 1).join("#") + " " + halves.left.replace(/\n/g, " ").trim();
                rightRaw = halves.right.replace(/\n/g, " ").trim();
            }
            if (kind === "quote") {
                if (!halves.left.trim() && !halves.right.trim()) {
                    commitSplit(index, [{ type: "paragraph", raw: "" }], index, 0);
                    return;
                }
                leftRaw = "> " + halves.left;
                rightRaw = "> " + halves.right;
            }
            var leftParts = leftRaw.trim() ? md.parseBlocks(leftRaw) : [];
            var rightParts = rightRaw.trim() ? md.parseBlocks(rightRaw) : [];
            if (!leftParts.length) { leftParts = [{ type: "paragraph", raw: "" }]; }
            if (!rightParts.length) {
                rightParts = [{ type: kind === "quote" ? "quote" : "paragraph", raw: kind === "quote" ? ">" : "" }];
            }
            commitSplit(index, leftParts.concat(rightParts), index + leftParts.length, 0);
            return;
        }
        var backward = event.key === "Backspace" && caretAtStart(editable);
        var forward = event.key === "Delete" && caretAtEnd(editable);
        if (!backward && !forward) { return; }
        if (kind === "ul" || kind === "ol" || kind === "task") {
            event.preventDefault();
            var items = [].slice.call(section.querySelectorAll("li"));
            var which = items.indexOf(editable);
            if (forward && which === items.length - 1) { return; }
            pushUndo();
            function itemRaw(item, i) {
                var prefix = kind === "ol" ? (i + 1) + ". " : "- ";
                if (kind === "task") { prefix = "- [" + (item.classList.contains("done") ? "x" : " ") + "] "; }
                return prefix + inlineMarkdown(item).replace(/\n$/, "");
            }
            if (backward && which === 0) {
                var first = inlineMarkdown(items[0]).replace(/\n$/, "");
                var rest = items.slice(1).map(itemRaw).join("\n");
                var replacement = [{ type: "paragraph", raw: first }].concat(rest ? md.parseBlocks(rest) : []);
                state.caretOffset = 0;
                commitSplit(index, replacement, index, 0);
                return;
            }
            var left = backward ? which - 1 : which;
            state.caretOffset = items[left].textContent.length;
            items[left].innerHTML += items[left + 1].innerHTML;
            items.splice(left + 1, 1);
            commitSplit(index, md.parseBlocks(items.map(itemRaw).join("\n")), index, left);
            return;
        }
        if (!/^(paragraph|heading|quote)$/.test(kind)) { return; }
        var neighborIndex = index + (backward ? -1 : 1);
        var neighbor = document.querySelector('#doc .block[data-index="' + neighborIndex + '"]');
        if (!neighbor) { return; }
        event.preventDefault();
        if (!/^(paragraph|heading|quote)$/.test(neighbor.dataset.kind) ||
                (kind === "quote") !== (neighbor.dataset.kind === "quote")) { return; }
        pushUndo();
        var leftSection = backward ? neighbor : section;
        var rightSection = backward ? section : neighbor;
        var leftField = leftSection.querySelector("[contenteditable='true']");
        var rightField = rightSection.querySelector("[contenteditable='true']");
        var merged = inlineMarkdown(leftField).replace(/\n$/, "") + inlineMarkdown(rightField).replace(/\n$/, "");
        if (leftSection.dataset.kind === "heading") {
            merged = Array(Number(leftSection.dataset.level) + 1).join("#") + " " + merged;
        } else if (leftSection.dataset.kind === "quote") {
            merged = merged.split("\n").map(function (line) { return "> " + line; }).join("\n");
        }
        var at = Math.min(index, neighborIndex);
        var all = blocks();
        var parts = md.parseBlocks(merged);
        if (!parts.length) { parts = [{ type: "paragraph", raw: "" }]; }
        all.splice.apply(all, [at, 2].concat(parts));
        state.caretOffset = leftField.textContent.length;
        writeBlocks(all);
        state.current = at;
        state.focusIndex = at;
        state.focusItem = 0;
        markDirty();
        render();
    }

    function bindEditable(editable, section) {
        editable.addEventListener("input", function (event) {
            if (event.isComposing) { return; }
            if (!state.undoArmed) { pushUndo(); }
            if (section.dataset.kind === "code") {
                highlightCodeInput(editable, section);
                storeSection(section);
                return;
            }
            if (applyLiveShortcut(section)) { return; }
            storeSection(section);
        });
        editable.addEventListener("compositionend", function () {
            if (section.dataset.kind === "code") { highlightCodeInput(editable, section); }
            storeSection(section);
        });
        editable.addEventListener("keydown", onRichKeydown);
        editable.addEventListener("paste", function (event) {
            if (!event.clipboardData || editable.classList.contains("source-inline")) { return; }
            event.preventDefault();
            insertText(event.clipboardData.getData("text/plain"));
        });
        editable.addEventListener("focus", function () {
            state.current = Number(section.dataset.index);
            section.classList.add("active");
            if (section.dataset.kind === "table") {
                section.dataset.row = String(editable.parentNode.rowIndex);
                section.dataset.column = String(editable.cellIndex);

            }
        });
        editable.addEventListener("blur", function () {
            state.undoArmed = false;
            if (state.rendering || !section.isConnected) { return; }
            if (editable.classList.contains("source-inline")) {
                replaceBlockMarkdown(Number(section.dataset.index), sectionToRaw(section), -1, false);
            }
        });
    }

    function markEditable(section, block) {
        if (block.type === "math" || block.type === "mermaid" || block.type === "yaml") {
            section.addEventListener("click", function () {
                if (section.querySelector(".source-inline")) { return; }
                var pre = document.createElement("div");
                pre.contentEditable = "true";
                pre.className = "source-inline";
                pre.textContent = block.type === "math" ? (block.tex || "") : (block.code || block.raw || "");
                section.innerHTML = "";
                section.appendChild(pre);
                bindEditable(pre, section);
                pre.focus();
            });
            return;
        }
        if (block.type === "hr" || block.type === "toc" || block.type === "linkdef" || block.type === "footnote") { return; }
        var nodes = [];
        if (block.type === "table") { nodes = section.querySelectorAll("th,td"); }
        else if (block.type === "code") { nodes = section.querySelectorAll("code"); }
        else if (block.type === "ul" || block.type === "ol" || block.type === "task") { nodes = section.querySelectorAll("li"); }
        else { nodes = section.querySelectorAll("p,h1,h2,h3,h4,h5,h6,blockquote"); }
        if (!nodes.length) {
            var p = document.createElement("p");
            p.innerHTML = "<br>";
            section.appendChild(p);
            nodes = [p];
        }
        Array.prototype.forEach.call(nodes, function (node) {
            node.contentEditable = "true";
            node.spellcheck = block.type !== "code";
            if (block.type === "code") {
                node.setAttribute("autocorrect", "off");
                node.setAttribute("autocapitalize", "off");
                node.setAttribute("autocomplete", "off");
            }
            bindEditable(node, section);
        });
    }

    function render() {
        hideEditMenu();
        state.rendering = true;
        document.documentElement.dataset.theme = state.theme;
        document.documentElement.style.setProperty("--text", state.fontSize + "px");
        document.body.classList.toggle("source-mode", state.sourceMode);
        document.body.classList.toggle("typewriter", state.typewriter);
        document.body.classList.toggle("focus-mode", state.focus);
        document.body.classList.toggle("sidebar-on", state.sidebar);
        [].forEach.call(document.querySelectorAll(".tabs button"), function (button) {
            button.setAttribute("aria-pressed", button.dataset.panel === state.panel ? "true" : "false");
        });
        post("menuState", { sidebar: state.sidebar, panel: state.panel });
        var source = $("source");
        source.value = state.markdown;
        var doc = $("doc");
        var previous = [].slice.call(doc.children);
        var reusable = new Map();
        previous.forEach(function (section) {
            var matches = reusable.get(section.mojianRenderKey) || [];
            matches.push(section);
            reusable.set(section.mojianRenderKey, matches);
        });
        var nextSections = [];
        var list = blocks();
        if (!list.length && !state.sourceMode) {
            list = [{ type: "paragraph", raw: "" }];
        }
        var pieces = md.renderBlockList(list, { folder: state.folder });
        list.forEach(function (block, index) {
            var key = JSON.stringify([block.type, block.raw, pieces[index], state.theme, state.sourceMode, state.path]);
            var matches = reusable.get(key);
            var section = matches && matches.length ? matches.shift() : null;
            if (section) {
                section.classList.toggle("active", index === state.current);
                section.dataset.index = String(index);
                nextSections.push(section);
                return;
            }
            section = document.createElement("section");
            section.mojianRenderKey = key;
            section.className = "block block-" + block.type + (index === state.current ? " active" : "");
            section.dataset.index = String(index);
            section.dataset.kind = block.type;
            if (block.type === "heading") { section.dataset.level = String(block.level || 1); }
            if (block.type === "code") { section.dataset.lang = block.lang || ""; }
            if (block.type === "math") { section.dataset.tex = block.tex || ""; }
            section.innerHTML = pieces[index] || "<p><br></p>";
            if (!state.sourceMode) { markEditable(section, block); }
            section.addEventListener("click", function (event) {
                var link = event.target.closest && event.target.closest("a");
                if (link && (event.metaKey || event.ctrlKey)) {
                    event.preventDefault();
                    var href = link.getAttribute("href") || "";
                    if (href.charAt(0) === "#") {
                        var target = document.getElementById(href.slice(1));
                        if (target) { target.scrollIntoView(); }
                        return;
                    }
                    post("openURL", { url: link.href });
                }
            });
            nextSections.push(section);
        });
        // Keep unchanged sections, especially asynchronous diagrams and images,
        // attached to the document so editing another block cannot collapse them.
        var kept = new Set(nextSections);
        previous.forEach(function (section) { if (!kept.has(section)) { section.remove(); } });
        var cursor = doc.firstChild;
        nextSections.forEach(function (section) {
            if (section === cursor) { cursor = cursor.nextSibling; }
            else { doc.insertBefore(section, cursor); }
        });
        decorate(doc);
        if (state.focusIndex != null && !state.sourceMode) {
            var caretOffset = state.caretOffset;
            state.caretOffset = null;
            focusEditable(state.focusIndex, state.caretAtEnd, state.focusItem || 0, caretOffset);
            state.focusIndex = null;
            state.focusItem = 0;
        }
        renderSidebar();
        updateStatus();
        document.title = state.path ? state.path.split("/").pop().replace(/\.(md|markdown|txt)$/i, "") : "墨笺";
        state.rendering = false;
    }

    function applyToField(field, name) {
        var next = md.applyCommand(field.value, field.selectionStart, field.selectionEnd, name);
        field.value = next.text;
        field.setSelectionRange(next.start, next.end);
        field.dispatchEvent(new Event("input"));
    }

    function focusOutlineItem(index) {
        var button = document.querySelector('#sidebody .outline-item[data-index="' + index + '"]');
        if (!button) { button = document.querySelector("#sidebody .outline-item"); }
        if (button) { button.focus(); }
    }

    function revealBlock(index, keepOutlineFocus) {
        if (state.sourceMode) {
            commitField();
            state.liveBlocks = null;
            state.sourceMode = false;
            state.current = index;
            state.focusIndex = index;
            state.caretAtEnd = false;
            render();
        }
        var section = document.querySelector('#doc .block[data-index="' + index + '"]');
        if (!section) { return; }
        state.current = index;
        [].forEach.call(document.querySelectorAll("#doc .block.active"), function (node) {
            node.classList.remove("active");
        });
        section.classList.add("active");
        var margin = 28;
        ["findbar", "help", "polish"].forEach(function (id) {
            var node = $(id);
            if (node && !node.hidden && id !== "polish") { margin += node.offsetHeight; }
        });
        section.style.scrollMarginTop = margin + "px";
        section.scrollIntoView({ block: "start" });
        [].forEach.call(document.querySelectorAll("#sidebody .outline-item"), function (button) {
            button.classList.toggle("current", Number(button.dataset.index) === index);
        });
        var current = document.querySelector("#sidebody .outline-item.current");
        if (current && current.scrollIntoView) { current.scrollIntoView({ block: "nearest" }); }
        if (keepOutlineFocus) {
            if (current) { current.focus(); }
            return;
        }
        focusEditable(index, false, 0);
    }

    function jumpHeading(delta) {
        var headings = [];
        blocks().forEach(function (block, index) {
            if (block.type === "heading") { headings.push(index); }
        });
        if (!headings.length) { return; }
        var origin = state.current || 0;
        var live = document.activeElement && document.activeElement.closest && document.activeElement.closest("#doc .block");
        if (live) { origin = Number(live.dataset.index); }
        var target = delta > 0 ? headings[headings.length - 1] : headings[0];
        if (delta > 0) {
            for (var i = 0; i < headings.length; i += 1) {
                if (headings[i] > origin) { target = headings[i]; break; }
            }
        } else {
            for (var j = headings.length - 1; j >= 0; j -= 1) {
                if (headings[j] < origin) { target = headings[j]; break; }
            }
        }
        if (!state.sidebar || state.panel !== "outline") {
            state.sidebar = true;
            state.panel = "outline";
            state.current = target;
            render();
        }
        revealBlock(target, false);
    }

    function polishTarget() {
        commitField();
        return { scope: "document", text: state.markdown, base: state.markdown };
    }

    var POLISH_SYSTEM = "你是 Markdown 编辑，会和用户多轮修改同一篇稿子。每一轮只按下面的格式返回，不要输出 HTML，不要输出思考过程，不要用代码围栏包住全文。\n\n<<<MARKDOWN>>>\n这一轮润色后的完整 Markdown。保持原文语言，保留标题、列表、表格、引用、链接、代码块和公式。\n<<<NOTES>>>\n用中文列出这一轮相对上一稿改了什么，每条一行，以 - 开头。不要复述全文。";

    // 润色风格。每一项是一段加在系统提示词后面的补充说明。
    var POLISH_STYLES = {
        polish: { label: "默认", hint: "" },
        concise: { label: "更简洁", hint: "在保持原意的前提下尽量删减冗词，句子更短。不要删除关键信息、结论和数字。" },
        formal: { label: "更正式", hint: "改成正式、书面的书面语。去掉口语、俚语和不必要的语气词，措辞更准确。" },
        plain: { label: "更口语", hint: "改成自然、口语化的表达，读起来像人在说话。保持专业术语不变。" },
        academic: { label: "更学术", hint: "改成学术写作风格：论证更严谨，用词更精确，避免绝对化表述。" },
        vivid: { label: "更生动", hint: "在不改变事实的前提下让表达更生动，善用具体细节和比喻，避免夸张。" },
        correct: { label: "只纠错", hint: "只修正错别字、标点、语病和明显的逻辑错误。尽量不要改动原有的措辞和句式。" }
    };

    function polishStylePrompt() {
        var style = POLISH_STYLES[state.polishStyle] || POLISH_STYLES.polish;
        return style && style.hint ? "\n\n这一轮的风格要求：" + style.hint : "";
    }

    function renderStylePicker() {
        var root = $("style-picker");
        if (!root) { return; }
        root.innerHTML = Object.keys(POLISH_STYLES).map(function (key) {
            var style = POLISH_STYLES[key];
            var checked = state.polishStyle === key;
            return '<button type="button" role="radio" data-style="' + key + '" aria-checked="' +
                (checked ? "true" : "false") + '" title="' + (style.hint || "不做额外要求") + '">' +
                style.label + "</button>";
        }).join("");
    }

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

    function escapeDiff(value) {
        return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function diffSequences(a, b) {
        var n = a.length;
        var m = b.length;
        if (!n && !m) { return []; }
        if (n * m > 400000) {
            var rough = [];
            if (a.length) { rough.push({ type: "del", text: a.join("\n") }); }
            if (b.length) { rough.push({ type: "ins", text: b.join("\n") }); }
            return rough;
        }
        var dp = new Array(n + 1);
        var i, j;
        for (i = 0; i <= n; i += 1) { dp[i] = new Uint32Array(m + 1); }
        for (i = 1; i <= n; i += 1) {
            for (j = 1; j <= m; j += 1) {
                dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
        var out = [];
        i = n;
        j = m;
        while (i > 0 && j > 0) {
            if (a[i - 1] === b[j - 1]) {
                out.push({ type: "eq", text: a[i - 1] });
                i -= 1;
                j -= 1;
            } else if (dp[i][j - 1] >= dp[i - 1][j]) {
                out.push({ type: "ins", text: b[j - 1] });
                j -= 1;
            } else {
                out.push({ type: "del", text: a[i - 1] });
                i -= 1;
            }
        }
        while (i > 0) { out.push({ type: "del", text: a[i - 1] }); i -= 1; }
        while (j > 0) { out.push({ type: "ins", text: b[j - 1] }); j -= 1; }
        out.reverse();
        return out;
    }

    function lineSimilar(before, after) {
        var a = Array.from(before);
        var b = Array.from(after);
        var base = Math.max(a.length, b.length);
        if (!base || base > 180) { return false; }
        var same = 0;
        diffSequences(a, b).forEach(function (op) {
            if (op.type === "eq") { same += Array.from(op.text).length; }
        });
        return same / base >= 0.72;
    }

    function charDiffHTML(before, after) {
        var a = Array.from(before);
        var b = Array.from(after);
        if (a.length * b.length > 40000) {
            return '<span class="diff-del">' + escapeDiff(before) + '</span><span class="diff-ins">' + escapeDiff(after) + "</span>";
        }
        var ops = diffSequences(a, b);
        return ops.map(function (op) {
            if (op.type === "eq") { return escapeDiff(op.text); }
            return '<span class="diff-' + op.type + '">' + escapeDiff(op.text) + "</span>";
        }).join("");
    }

    function renderDiffHTML(before, after) {
        if (before === after) { return "<p>没有文字差异。</p>"; }
        var ops = diffSequences(String(before || "").split("\n"), String(after || "").split("\n"));
        var html = "";
        for (var i = 0; i < ops.length; i += 1) {
            var op = ops[i];
            var next = ops[i + 1];
            if (op.type === "del" && next && next.type === "ins" && op.text.indexOf("\n") === -1 && next.text.indexOf("\n") === -1 && lineSimilar(op.text, next.text)) {
                html += '<div class="diff-line">' + charDiffHTML(op.text, next.text) + "</div>";
                i += 1;
                continue;
            }
            if (op.type === "eq") { html += '<div class="diff-line">' + escapeDiff(op.text) + "</div>"; }
            if (op.type === "del") { html += '<div class="diff-line diff-del">' + escapeDiff(op.text) + "</div>"; }
            if (op.type === "ins") { html += '<div class="diff-line diff-ins">' + escapeDiff(op.text) + "</div>"; }
        }
        return html || "<p>没有文字差异。</p>";
    }

    function clipNote(value) {
        var text = String(value || "").replace(/\s+/g, " ").trim();
        return text.length > 42 ? text.slice(0, 42) + "…" : text;
    }

    function notesFromDiff(before, after) {
        var ops = diffSequences(String(before || "").split("\n"), String(after || "").split("\n"));
        var notes = [];
        for (var i = 0; i < ops.length && notes.length < 6; i += 1) {
            var op = ops[i];
            var next = ops[i + 1];
            if (op.type === "eq") { continue; }
            if (op.type === "del" && next && next.type === "ins") {
                notes.push("把「" + clipNote(op.text) + "」改成「" + clipNote(next.text) + "」");
                i += 1;
                continue;
            }
            if (op.type === "del") { notes.push("删去「" + clipNote(op.text) + "」"); }
            if (op.type === "ins") { notes.push("增加「" + clipNote(op.text) + "」"); }
        }
        return notes.map(function (line) { return "- " + line; }).join("\n");
    }

    function trimPolishHistory(history) {
        var list = (history || []).slice(-6);
        var total = list.reduce(function (sum, item) { return sum + String(item.content || "").length; }, 0);
        while (list.length > 2 && total > 14000) {
            total -= String(list[0].content || "").length;
            list.shift();
        }
        return list;
    }

    function roundStartedText(turn) {
        if (turn.startedAt == null) { return "—"; }
        var parts = new Intl.DateTimeFormat("zh-CN", {
            timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
            hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
        }).formatToParts(new Date(turn.startedAt));
        var values = {};
        parts.forEach(function (part) { values[part.type] = part.value; });
        return values.year + "-" + values.month + "-" + values.day + " " + values.hour + ":" + values.minute + ":" + values.second;
    }

    function roundElapsed(turn) {
        if (turn.elapsedMs != null) { return turn.elapsedMs; }
        return Math.max(0, turn.startedMonotonic == null ? 0 : performance.now() - turn.startedMonotonic);
    }

    function roundElapsedText(turn) {
        return "总耗时：" + (roundElapsed(turn) / 1000).toFixed(1) + " 秒" + (turn.endedAt == null ? " · 进行中" : "");
    }

    function finishPolishRound(turn) {
        if (!turn || turn.endedAt != null) { return; }
        turn.elapsedMs = roundElapsed(turn);
        turn.endedAt = Date.now();
    }

    function updateTurnMetadata(turn) {
        var index = state.polishTurns.indexOf(turn);
        var head = $("polish-thread").querySelector('.turn[data-index="' + index + '"] .turn-head');
        if (!head) { return; }
        var model = head.querySelector("[data-turn-model]");
        var elapsed = head.querySelector("[data-turn-elapsed]");
        if (model) { model.textContent = "模型：" + (turn.model || "读取中"); }
        if (elapsed) { elapsed.textContent = roundElapsedText(turn); }
    }

    function renderThread() {
        var root = $("polish-thread");
        root.innerHTML = state.polishTurns.map(function (turn, index) {
            var body = "";
            if (turn.open) {
                if (turn.error) {
                    body = '<p class="turn-error">' + escapeDiff(turn.error) + "</p>";
                } else if (turn.pending && !turn.streaming) {
                    body = '<div class="turn-thinking"><span class="ink-dot"></span><span class="ink-dot"></span><span class="ink-dot"></span>' +
                        '<span class="turn-thinking-text">正在请求全文润色</span></div>';
                } else if (turn.streaming) {
                    // Live preview: the text is painted as the model writes it.
                    var live = escapeDiff(turn.markdown || "");
                    body = '<div class="turn-live"><span class="turn-live-text">' + live + '</span><span class="ink-caret"></span></div>' +
                        '<div class="turn-live-meta"><span class="turn-live-count">' +
                        Array.from(turn.markdown || "").length + " 字</span>" +
                        '<span class="turn-live-hint">正在写…</span></div>';
                } else {
                    body = '<div class="turn-diff">' + renderDiffHTML(turn.base || "", turn.markdown || "") + "</div>" +
                        '<p class="polish-notes-title">本轮调整</p><div class="turn-notes">' + escapeDiff(turn.notes || "这一轮没有单独列出调整。") + "</div>" +
                        '<div class="turn-preview">' + md.renderHTML(turn.markdown || "", { folder: state.folder || "" }) + "</div>";
                }
            }
            return '<article class="turn' + (turn.open ? " open" : "") + (turn.streaming ? " streaming" : "") + '" data-index="' + index + '">' +
                '<button type="button" class="turn-head"><span class="turn-round">第 ' + turn.round + ' 轮</span><span class="turn-ask">' + escapeDiff(turn.ask || "") + '</span><span class="turn-meta">' +
                '<span data-turn-model>模型：' + escapeDiff(turn.model || "读取中") + '</span>' +
                '<time data-turn-start title="北京时间 UTC+8" datetime="' + (turn.startedAt == null ? "" : new Date(turn.startedAt).toISOString()) + '">开始：' + roundStartedText(turn) + '</time>' +
                '<span data-turn-elapsed>' + roundElapsedText(turn) + '</span></span></button>' +
                (body ? '<div class="turn-body">' + body + "</div>" : "") +
                "</article>";
        }).join("");
        var decoration = decorate(root);
        followPolishTail();
        Promise.resolve(decoration).then(followPolishTail);
    }

    function followPolishTail() {
        if ($("polish").hidden) { return; }
        var root = $("polish-thread");
        root.scrollTop = root.scrollHeight;
    }

    function stopPolishPrinter() {
        clearTimeout(state.printerFrame);
        state.printerFrame = null;
    }

    function queuePolishPrint(turn, text) {
        turn.printTarget = Array.from(text || "");
        if (turn.printedCount == null) { turn.printedCount = 0; }
        turn.streaming = true;
        turn.open = true;
        if (!$("polish-thread").querySelector(".turn.open:last-child .turn-live-text")) { renderThread(); }
        if (state.printerFrame) { return; }
        turn.printLastAt = Date.now();
        function tick() {
            state.printerFrame = null;
            if (turn !== state.polishTurns[state.polishTurns.length - 1] || $("polish").hidden || !turn.pending) { return; }
            var remaining = turn.printTarget.length - turn.printedCount;
            var now = Date.now();
            var elapsed = Math.min(1000, Math.max(16, now - turn.printLastAt));
            turn.printLastAt = now;
            var step = Math.max(1, Math.ceil(remaining / 10), Math.floor(elapsed * 1.2));
            turn.printedCount = Math.min(turn.printTarget.length, turn.printedCount + step);
            turn.markdown = turn.printTarget.slice(0, turn.printedCount).join("");
            var textNode = $("polish-thread").querySelector(".turn.open:last-child .turn-live-text");
            if (textNode) { textNode.textContent = turn.markdown; }
            var count = $("polish-thread").querySelector(".turn.open:last-child .turn-live-count");
            if (count) { count.textContent = turn.printedCount + " 字"; }
            paintPolishProgress();
            followPolishTail();
            if (turn.printedCount < turn.printTarget.length) { state.printerFrame = setTimeout(tick, 16); }
            else if (turn.printResult) {
                var result = turn.printResult;
                turn.printResult = null;
                result.printed = true;
                window.mojian.polishResult(result);
            }
        }
        state.printerFrame = setTimeout(tick, 16);
    }

    function showPolish(message, streaming, severity) {
        $("polish").hidden = false;
        $("polish-status").textContent = message;
        $("polish-status").classList.toggle("streaming", !!streaming);
        $("polish-status").classList.toggle("error", severity === "error");
        $("polish-status").setAttribute("role", severity === "error" ? "alert" : "status");
    }

    function stopPolishTimer() {
        clearInterval(state.polishTimer);
        state.polishTimer = null;
    }

    function paintPolishProgress() {
        var turn = state.polishTurns[state.polishTurns.length - 1];
        if (!turn || !turn.pending) { return; }
        updateTurnMetadata(turn);
        var seconds = Math.max(0, Math.floor(roundElapsed(turn) / 1000));
        var phase = state.polishPhase === "writing" ? "已收到 " + Array.from(turn.markdown || "").length + " 字" :
            (state.polishPhase === "waiting" ? "已连接，等待模型输出" : "正在连接");
        showPolish(phase + " · " + seconds + " 秒", true);
    }

    function closePolish() {
        var turn = state.polishTurns[state.polishTurns.length - 1];
        if (turn && turn.pending) {
            finishPolishRound(turn);
            turn.pending = false;
            turn.streaming = false;
            turn.error = "本轮已停止。";
            updateTurnMetadata(turn);
        }
        stopPolishPrinter();
        stopPolishTimer();
        state.polishJob = 0;
        $("polish").hidden = true;
        post("polishCancel", {});
    }

    function sendPolish(userContent, ask) {
        stopPolishPrinter();
        state.polishPending = userContent;
        state.polishPendingAsk = ask || "继续润色";
        stopPolishTimer();
        state.polishStartedAt = Date.now();
        state.polishPhase = "connecting";
        state.polishJob += 1;
        state.polishChunks = 0;
        state.polishError = "";
        state.polishDone = false;
        state.polishTurns.forEach(function (turn) {
            if (turn.pending) {
                finishPolishRound(turn);
                turn.pending = false;
                turn.streaming = false;
                turn.error = "本轮已停止。";
            }
            turn.open = false;
        });
        state.polishTurns.push({
            round: state.polishTurns.length + 1,
            startedAt: state.polishStartedAt,
            startedMonotonic: performance.now(),
            model: state.aiModel || "读取中",
            ask: state.polishPendingAsk,
            pending: true,
            streaming: false,
            open: true,
            markdown: "",
            notes: "",
            raw: "",
            base: state.polishText || state.polishOrigin || "",
            error: ""
        });
        var messages = [{ role: "system", content: POLISH_SYSTEM + polishStylePrompt() }]
            .concat(trimPolishHistory(state.polishHistory));
        messages.push({ role: "user", content: userContent });
        $("polish-apply").disabled = !state.polishText;
        $("polish-send").disabled = true;
        paintPolishProgress();
        state.polishTimer = setInterval(paintPolishProgress, 1000);
        post("polish", { id: state.polishJob, messages: messages });
        renderThread();
    }

    function beginPolish() {
        var target = polishTarget();
        var text = String(target.text || "").trim();
        if (!text) {
            showPolish("没有可润色的文字。");
            return;
        }
        if (text.length > 16000) {
            showPolish("一次最多润色 16000 字。请精简文档后重试，原文没有改动。");
            return;
        }
        state.polishTarget = target;
        state.polishOrigin = text;
        state.polishPrevious = "";
        state.polishHistory = [];
        state.polishRound = 0;
        state.polishView = "origin";
        state.polishNotes = "";
        state.polishTurns = [];
        $("polish-ask").value = "";
        post("aiConfig", {});
        $("polish-config").hidden = true;
        $("polish-config-toggle").classList.remove("current");
        sendPolish("请润色下面的 Markdown。这是第一轮，对照原文修改。\n\n" + text, "对照原文润色");
    }

    function continuePolish(instruction) {
        var ask = String(instruction || "").trim();
        if (!ask || !state.polishText) { return; }
        $("polish-ask").value = "";
        sendPolish("请在上一轮结果上继续调整：" + ask + "\n\n返回完整 Markdown，并说明本轮改了什么。", ask);
    }

    function applyPolish() {
        var text = state.polishText;
        var target = state.polishTarget;
        if (!text || !target) { return; }
        if (state.markdown !== target.base) {
            showPolish("文档已经变了，这次结果没有替换。");
            return;
        }
        pushUndo();
        assignMarkdown(text);
        state.editing = null;
        markDirty();
        render();
        closePolish();
    }

    var aigcChord = null;

    function armAIGCShortcut() {
        var field = activeField();
        if (!field || !(field === $("source") || field.closest("#doc"))) {
            aigcChord = null;
            return;
        }
        var selection = window.getSelection();
        aigcChord = {
            at: Date.now(), field: field, markdown: state.markdown,
            range: selection.rangeCount ? selection.getRangeAt(0).cloneRange() : null,
            start: field.selectionStart, end: field.selectionEnd
        };
    }

    function completeAIGCShortcut() {
        var chord = aigcChord;
        aigcChord = null;
        if (!chord || Date.now() - chord.at > 1500 || !chord.field.isConnected || chord.markdown !== state.markdown) { return false; }
        chord.field.focus({ preventScroll: true });
        if (chord.field === $("source")) {
            chord.field.setSelectionRange(chord.start, chord.end);
        } else if (chord.range) {
            var selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(chord.range);
        }
        command("polish");
        return true;
    }

    function command(name) {
        if (name === "aigcA") {
            armAIGCShortcut();
            selectRange("selectAll");
            return;
        }
        if (name === "aigcI") {
            if (!completeAIGCShortcut()) { command("em"); }
            return;
        }
        if (name === "undo") {
            if (!state.undo.length) {
                return;
            }
            state.redo.push(state.markdown);
            assignMarkdown(state.undo.pop());
            state.editing = null;
            markDirty();
            render();
            return;
        }
        if (name === "redo") {
            if (!state.redo.length) {
                return;
            }
            state.undo.push(state.markdown);
            assignMarkdown(state.redo.pop());
            state.editing = null;
            markDirty();
            render();
            return;
        }
        if (name === "source") {
            commitField(false);
            state.liveBlocks = null;
            state.sourceMode = !state.sourceMode;
            render();
            if (state.sourceMode) {
                $("source").focus();
            }
            return;
        }
        if (name === "typewriter") {
            state.typewriter = !state.typewriter;
            render();
            return;
        }
        if (name === "focus") {
            state.focus = !state.focus;
            render();
            return;
        }
        if (name === "sidebar") {
            state.sidebar = !state.sidebar;
            render();
            return;
        }
        if (name === "outline" || name === "articles" || name === "files") {
            var wanted = name === "articles" ? "articles" : (name === "files" ? "files" : "outline");
            // Clicking the panel that is already open closes the sidebar.
            // Clicking a different panel switches to it.
            if (state.sidebar && state.panel === wanted) {
                state.sidebar = false;
            } else {
                state.sidebar = true;
                state.panel = wanted;
                if (state.panel !== "outline") {
                    post("listFolder", { path: state.folder, articles: state.panel === "articles" });
                }
            }
            render();
            if (state.sidebar && name === "outline") { focusOutlineItem(state.current); }
            return;
        }
        if (name === "outlinePrev" || name === "outlineNext") {
            jumpHeading(name === "outlineNext" ? 1 : -1);
            return;
        }
        if (name === "polish") {
            beginPolish();
            return;
        }
        if (name === "aiSettings") {
            showPolish("接口填完整地址，保存后用于润色；测试连接使用当前表单中的配置。");
            $("polish-config").hidden = false;
            $("polish-config-toggle").classList.add("current");
            post("aiConfig", {});
            return;
        }
        if (name === "find") {
            $("findbar").hidden = false;
            $("findq").focus();
            $("findq").select();
            return;
        }
        if (name === "findNext" || name === "findPrev" || name === "replace") {
            runFind(name);
            return;
        }
        if (name === "jumpTop") {
            window.scrollTo(0, 0);
            return;
        }
        if (name === "jumpBottom") {
            window.scrollTo(0, document.body.scrollHeight);
            return;
        }
        if (name === "copyMarkdown" || name === "copyHTML" || name === "copyPlain") {
            copyAs(name);
            return;
        }
        if (name === "selectAll" || name === "selectLine" || name === "selectWord") {
            selectRange(name);
            return;
        }
        if (name === "pastePlain") {
            post("pastePlain", {});
            return;
        }
        if (name === "help") {
            $("help").hidden = !$("help").hidden;
            return;
        }
        if (name === "image") {
            post("pickImage", {});
            return;
        }
        var exec = { strong: "bold", em: "italic", underline: "underline", strike: "strikeThrough" };
        if (exec[name] && document.activeElement && document.activeElement.isContentEditable && !state.sourceMode) {
            pushUndo();
            document.execCommand(exec[name], false, null);
            storeSection(document.activeElement.closest(".block"));
            return;
        }
        pushUndo();
        var field = activeField();
        if (state.sourceMode) {
            applyToField($("source"), name);
            assignMarkdown($("source").value);
            markDirty();
            updateStatus();
            return;
        }
        if (field && field.isContentEditable) {
            storeSection(field.closest(".block"));
        }
        var list = blocks();
        if (!list.length) {
            assignMarkdown(md.applyCommand("", 0, 0, name).text);
            state.focusIndex = 0;
            markDirty();
            render();
            return;
        }
        var index = Math.min(state.current || 0, list.length - 1);
        if (name === "insertBefore" || name === "insertAfter") {
            var insertAt = index + (name === "insertAfter" ? 1 : 0);
            list.splice(insertAt, 0, { type: "paragraph", raw: "" });
            writeBlocks(list);
            state.current = insertAt;
            state.focusIndex = insertAt;
            state.focusItem = 0;
            state.caretOffset = 0;
            markDirty();
            render();
            return;
        }
        if (name === "yaml" || name === "footnote" || name === "linkRef") {
            var whole = md.applyCommand(state.markdown, state.markdown.length, state.markdown.length, name);
            assignMarkdown(whole.text);
            state.focusIndex = null;
            markDirty();
            render();
            return;
        }
        if (name === "table") {
            var insertAt = index + (list[index].raw.trim() ? 1 : 0);
            var tableBlock = md.parseBlocks(md.applyCommand("", 0, 0, "table").text)[0];
            list.splice(insertAt, insertAt === index ? 1 : 0, tableBlock);
            if (insertAt === list.length - 1) { list.push({ type: "paragraph", raw: "" }); }
            writeBlocks(list);
            state.current = insertAt;
            state.focusIndex = insertAt;
            state.focusItem = 0;
            state.caretAtEnd = false;
            markDirty();
            render();
            return;
        }
        var block = list[index];
        var changed = md.applyCommand(block.raw || "", 0, (block.raw || "").length, name);
        var parts = md.parseBlocks(changed.text);
        if (!parts.length) {
            list.splice(index, 1);
        } else {
            list.splice(index, 1, parts[0]);
            if (parts.length > 1) {
                list.splice.apply(list, [index, 1].concat(parts));
            }
        }
        writeBlocks(list);
        state.focusIndex = Math.min(index, Math.max(0, blocks().length - 1));
        state.current = state.focusIndex;
        state.caretAtEnd = true;
        markDirty();
        render();
    }

    function findHits(query) {
        var hits = [];
        if (!query) {
            return hits;
        }
        var from = 0;
        var lower = state.markdown.toLowerCase();
        var needle = query.toLowerCase();
        while (from <= lower.length) {
            var at = lower.indexOf(needle, from);
            if (at < 0) {
                break;
            }
            hits.push(at);
            from = at + Math.max(needle.length, 1);
        }
        return hits;
    }

    function revealHit(at, length) {
        if (state.sourceMode) {
            var source = $("source");
            source.focus();
            source.setSelectionRange(at, at + length);
            return;
        }
        var offset = 0;
        var list = blocks();
        for (var i = 0; i < list.length; i += 1) {
            var raw = list[i].raw || "";
            if (at <= offset + raw.length) {
                state.current = i;
                var live = document.querySelector('#doc .block[data-index="' + i + '"] [contenteditable="true"]');
                if (live) {
                    live.focus();
                    var local = Math.max(0, at - offset);
                    var walker = document.createTreeWalker(live, NodeFilter.SHOW_TEXT);
                    var seen = 0;
                    var textNode = walker.nextNode();
                    while (textNode && seen + textNode.textContent.length < local) {
                        seen += textNode.textContent.length;
                        textNode = walker.nextNode();
                    }
                    if (textNode) {
                        var range = document.createRange();
                        var start = Math.min(textNode.textContent.length, local - seen);
                        range.setStart(textNode, start);
                        range.setEnd(textNode, Math.min(textNode.textContent.length, start + length));
                        var sel = window.getSelection();
                        sel.removeAllRanges();
                        sel.addRange(range);
                    }
                }
                return;
            }
            offset += raw.length + 2;
        }
    }

    function runFind(kind) {
        var query = $("findq").value;
        var hits = findHits(query);
        if (!hits.length) {
            return;
        }
        if (kind === "replace") {
            var replacement = $("findrep").value;
            var at = hits[0];
            pushUndo();
            assignMarkdown(state.markdown.slice(0, at) + replacement + state.markdown.slice(at + query.length));
            state.editing = null;
            markDirty();
            render();
            return;
        }
        var cursor = state.findAt || 0;
        if (kind === "findPrev") {
            cursor = (cursor - 1 + hits.length) % hits.length;
        } else {
            cursor = cursor % hits.length;
            if (kind === "findNext") {
                cursor = (state.findAt == null ? 0 : state.findAt + 1) % hits.length;
            }
        }
        state.findAt = cursor;
        revealHit(hits[cursor], query.length);
    }

    function replaceAll() {
        var query = $("findq").value;
        if (!query) {
            return;
        }
        pushUndo();
        var parts = state.markdown.split(query);
        assignMarkdown(parts.join($("findrep").value));
        state.editing = null;
        markDirty();
        render();
    }

    function copyAs(name) {
        commitField();
        var field = activeField();
        var selected = "";
        var sel = window.getSelection();
        if (!state.sourceMode && sel && !sel.isCollapsed && sel.rangeCount) {
            var box = document.createElement("div");
            box.appendChild(sel.getRangeAt(0).cloneContents());
            selected = inlineMarkdown(box);
        } else if (field && field.value) {
            selected = field.value.slice(field.selectionStart, field.selectionEnd);
        }
        var text = selected || state.markdown;
        if (name === "copyMarkdown") {
            post("copy", { text: text });
            return;
        }
        if (name === "copyPlain") {
            post("copy", { text: md.plainText(text) });
            return;
        }
        post("copy", { text: md.exportDocument(text, document.title, false, state.folder) });
    }

    function selectRange(name) {
        var field = activeField() || (state.sourceMode ? $("source") : null);
        if (!state.sourceMode && name === "selectAll") {
            var docRange = document.createRange();
            docRange.selectNodeContents(document.getElementById("doc"));
            var selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(docRange);
            return;
        }
        if (!field && name === "selectAll") {
            state.sourceMode = true;
            render();
            field = $("source");
        }
        if (!field || !field.value) {
            return;
        }
        if (name === "selectAll") {
            field.focus();
            field.select();
            return;
        }
        var start = field.selectionStart;
        var value = field.value;
        if (name === "selectLine") {
            var from = value.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
            var to = value.indexOf("\n", start);
            if (to < 0) {
                to = value.length;
            }
            field.setSelectionRange(from, to);
            return;
        }
        var left = start;
        var right = start;
        while (left > 0 && !/\s/.test(value.charAt(left - 1))) {
            left -= 1;
        }
        while (right < value.length && !/\s/.test(value.charAt(right))) {
            right += 1;
        }
        field.setSelectionRange(left, right);
    }

    function insertText(text) {
        pushUndo();
        var field = activeField();
        if (field && field.isContentEditable) {
            var target = field.closest(".block");
            if (/\n/.test(text) && target && /^(paragraph|heading|quote)$/.test(target.dataset.kind)) {
                var halves = selectionHalves(field);
                if (halves) {
                    var raw = halves.left + text + halves.right;
                    if (target.dataset.kind === "heading") { raw = Array(Number(target.dataset.level) + 1).join("#") + " " + raw; }
                    if (target.dataset.kind === "quote") { raw = raw.split("\n").map(function (line) { return "> " + line; }).join("\n"); }
                    replaceBlockMarkdown(Number(target.dataset.index), raw, -1, false);
                    return;
                }
            }
            field.focus();
            document.execCommand("insertText", false, text);
            var section = field.closest(".block");
            if (section && !applyLiveShortcut(section)) {
                storeSection(section);
                if (/\n/.test(text) && section.dataset.kind !== "code" && !field.classList.contains("source-inline")) {
                    state.focusIndex = null;
                    render();
                }
            }
            return;
        }
        if (field && field.value != null) {
            var start = field.selectionStart;
            var end = field.selectionEnd;
            field.value = field.value.slice(0, start) + text + field.value.slice(end);
            var caret = start + text.length;
            field.setSelectionRange(caret, caret);
            field.dispatchEvent(new Event("input"));
            return;
        }
        if (!state.markdown) {
            assignMarkdown(text);
        } else {
            assignMarkdown(state.markdown + (state.markdown.endsWith("\n") ? "\n" : "\n\n") + text);
        }
        state.editing = null;
        markDirty();
        render();
    }

    function load(payload) {
        document.querySelectorAll("#doc .block").forEach(function (section) { section.mojianRenderKey = null; });
        payload = payload || {};
        state.path = payload.path || "";
        state.folder = payload.folder || "";
        state.files = payload.files || [];
        assignMarkdown(payload.markdown || "");
        state.saved = state.markdown;
        state.editing = null;
        state.current = 0;
        state.undo = [];
        state.redo = [];
        if (payload.theme) {
            state.theme = payload.theme;
        }
        if (payload.fontSize) {
            state.fontSize = Number(payload.fontSize) || 18;
        }
        render();
    }

    function setFiles(files) {
        state.files = files || [];
        renderSidebar();
    }

    function setTheme(theme) {
        state.theme = theme || "paper";
        render();
        post("theme", { theme: state.theme });
    }

    function setFontSize(size) {
        state.fontSize = Math.max(12, Math.min(32, Number(size) || 18));
        render();
    }

    function insertImage(path) {
        if (!path) {
            return;
        }
        var rel = path;
        if (state.folder && path.indexOf(state.folder + "/") === 0) {
            rel = path.slice(state.folder.length + 1);
        }
        var wrapped = /[\s()]/.test(rel) ? "<" + rel + ">" : rel;
        insertText("![](" + wrapped + ")");
    }

    async function exportHTML(withStyle) {
        commitField(false);
        if (!withStyle) {
            return md.exportDocument(state.markdown, document.title, false, state.folder);
        }
        state.sourceMode = false;
        render();
        await decorate($("doc"));
        var css = "body{font:16px/1.7 'Songti SC',Palatino,serif;color:#221c16;max-width:760px;margin:40px auto;padding:0 24px;}img{max-width:100%;}pre{background:#f4f0e8;padding:12px;overflow:auto;}table{border-collapse:collapse;}td,th{border:1px solid #ddd;padding:6px;}";
        try {
            var response = await fetch("vendor/katex/katex.min.css");
            var katexCSS = await response.text();
            var base = location.href.replace(/[^/]+$/, "") + "vendor/katex/";
            css += katexCSS.replace(/url\(fonts\//g, "url(" + base + "fonts/");
        } catch (error) {
            css += "";
        }
        return "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>" +
            document.title + "</title><style>" + css + "</style></head><body>" +
            $("doc").innerHTML + "</body></html>";
    }

    function beginExport() {
        commitField(false);
        var previous = state.sourceMode;
        state.sourceMode = false;
        document.body.classList.add("exporting");
        render();
        return decorate($("doc")).then(function () {
            state._exportSource = previous;
        });
    }

    function endExport() {
        document.body.classList.remove("exporting");
        state.sourceMode = !!state._exportSource;
        render();
    }

    function debugState() {
        var shown = $("doc") ? $("doc").innerText : "";
        return {
            filePath: state.path,
            title: document.title,
            shown: shown,
            saved: state.markdown,
            errs: window.__errs || [],
            selfTest: md.selfTest(),
            polish: {
                job: state.polishJob,
                round: state.polishRound,
                style: state.polishStyle,
                chars: Array.from(state.polishText || "").length,
                chunks: state.polishChunks || 0,
                turns: state.polishTurns.length,
                error: state.polishError || "",
                done: !!state.polishDone
            },
            fns: {
                changeBlock: typeof command,
                toggleStyle: typeof command,
                toggleSourceMode: typeof command,
                showPanel: typeof command,
                exportToHTML: typeof exportHTML,
                copyAsMarkdown: typeof command
            }
        };
    }

    $("source").addEventListener("input", function () {
        if (!state.undoArmed) {
            pushUndo();
        }
        assignMarkdown($("source").value);
        markDirty();
        updateStatus();
    });
    $("source").addEventListener("blur", function () {
        state.undoArmed = false;
    });

    document.querySelectorAll(".tabs button").forEach(function (button) {
        button.addEventListener("click", function () {
            // Inside the sidebar the tabs only switch panels; they never close it.
            var wanted = button.dataset.panel === "files" ? "files" : (button.dataset.panel === "articles" ? "articles" : "outline");
            state.sidebar = true;
            state.panel = wanted;
            if (state.panel !== "outline") {
                post("listFolder", { path: state.folder, articles: state.panel === "articles" });
            }
            render();
            if (state.panel === "outline") { focusOutlineItem(state.current); }
        });
    });
    $("sidebar-close").addEventListener("click", function () {
        state.sidebar = false;
        render();
        var editable = document.querySelector("#doc [contenteditable]");
        if (editable) { editable.focus(); }
    });
    $("findnext").addEventListener("click", function () { runFind("findNext"); });
    $("findprev").addEventListener("click", function () { runFind("findPrev"); });
    $("findreplace").addEventListener("click", function () { runFind("replace"); });
    $("findall").addEventListener("click", replaceAll);
    $("findclose").addEventListener("click", function () { $("findbar").hidden = true; });
    $("helpclose").addEventListener("click", function () { $("help").hidden = true; });
    $("ai-test").addEventListener("click", function () {
        var result = $("ai-test-result");
        result.hidden = false;
        result.className = "config-result pending";
        state.testModel = $("ai-model").value.trim() || state.aiModel || "";
        result.textContent = "正在连接 · 测试模型：" + (state.testModel || "未设置");
        $("ai-test").disabled = true;
        post("testAI", {
            base: $("ai-base").value.trim(),
            key: $("ai-key").value,
            model: $("ai-model").value.trim()
        });
    });
    $("ai-save").addEventListener("click", function () {
        post("saveAI", {
            base: $("ai-base").value.trim(),
            key: $("ai-key").value,
            model: $("ai-model").value.trim()
        });
        showPolish("模型设置已保存。");
    });
    $("polish-config").addEventListener("submit", function (event) { event.preventDefault(); });
    $("polish-apply").addEventListener("click", applyPolish);
    $("polish-retry").addEventListener("click", function () {
        if (!state.polishOrigin) { beginPolish(); return; }
        sendPolish("请再给一版，并说明这一版相对上一版改了什么。", "再给一版");
    });
    $("polish-close").addEventListener("click", closePolish);
    $("polish-send").addEventListener("click", function () { continuePolish($("polish-ask").value); });
    $("polish-follow").addEventListener("submit", function (event) {
        event.preventDefault();
        continuePolish($("polish-ask").value);
    });
    $("polish-config-toggle").addEventListener("click", function () {
        $("polish-config").hidden = !$("polish-config").hidden;
        $("polish-config-toggle").classList.toggle("current", !$("polish-config").hidden);
    });
    renderStylePicker();
    $("style-picker").addEventListener("click", function (event) {
        var button = event.target.closest("button");
        if (!button) { return; }
        state.polishStyle = button.dataset.style || "polish";
        renderStylePicker();
        showPolish("风格已切换为「" + (POLISH_STYLES[state.polishStyle] || {}).label + "」，下一轮生效。");
    });
    $("polish-thread").addEventListener("click", function (event) {
        var head = event.target.closest(".turn-head");
        if (!head) { return; }
        var turn = state.polishTurns[Number(head.parentNode.dataset.index)];
        if (!turn) { return; }
        turn.open = !turn.open;
        renderThread();
    });
    renderParagraphMenu();
    document.querySelectorAll("#winbar [data-command]").forEach(function (button) {
        button.addEventListener("click", function () { command(button.dataset.command); });
    });
    document.querySelectorAll("#winbar [data-post]").forEach(function (button) {
        button.addEventListener("click", function () {
            commitField(true);
            post(button.dataset.post, { markdown: state.markdown, path: state.path || "" });
        });
    });
    $("sidebody").addEventListener("keydown", function (event) {
        if (state.panel !== "outline") { return; }
        var items = [].slice.call(document.querySelectorAll("#sidebody .outline-item"));
        if (!items.length) { return; }
        var at = items.indexOf(document.activeElement);
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Enter") { return; }
        event.preventDefault();
        if (event.key === "Enter") {
            if (at >= 0) { revealBlock(Number(items[at].dataset.index), false); }
            return;
        }
        var next = 0;
        if (at >= 0 && event.key === "ArrowDown") { next = Math.min(items.length - 1, at + 1); }
        if (at >= 0 && event.key === "ArrowUp") { next = Math.max(0, at - 1); }
        revealBlock(Number(items[next].dataset.index), true);
    });
    $("findq").addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            runFind(event.shiftKey ? "findPrev" : "findNext");
        }
        if (event.key === "Escape") {
            $("findbar").hidden = true;
        }
    });

    function paragraphShortcutText(shortcut) {
        var windows = document.documentElement.dataset.host === "windows" || /Win/.test(navigator.platform);
        return (windows ? "Ctrl+" : "⌘") + (shortcut.alt ? (windows ? "Alt+" : "⌥") : "") + (shortcut.shift ? (windows ? "Shift+" : "⇧") : "") + (shortcut.key === "Enter" ? "↵" : shortcut.key.toUpperCase());
    }

    function renderParagraphMenu() {
        var menu = $("paragraph-menu");
        menu.innerHTML = "";
        var previousGroup = null;
        (window.MojianShortcuts || []).forEach(function (shortcut) {
            if (previousGroup != null && previousGroup !== shortcut.group) { menu.appendChild(document.createElement("hr")); }
            previousGroup = shortcut.group;
            var button = document.createElement("button");
            button.type = "button";
            button.dataset.command = shortcut.command;
            var label = document.createElement("span");
            label.textContent = shortcut.title;
            var hint = document.createElement("kbd");
            hint.textContent = paragraphShortcutText(shortcut);
            button.appendChild(label);
            button.appendChild(hint);
            menu.appendChild(button);
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.isComposing || (event.getModifierState && event.getModifierState("AltGraph"))) { return; }
        var field = document.activeElement;
        if (field && /^(INPUT|TEXTAREA)$/.test(field.tagName) && field !== $("source")) { return; }
        var windows = document.documentElement.dataset.host === "windows" || /Win/.test(navigator.platform);
        if (!(windows ? event.ctrlKey && !event.metaKey : event.metaKey && !event.ctrlKey)) { return; }
        var shortcut = (window.MojianShortcuts || []).find(function (item) {
            return !!event.altKey === item.alt && !!event.shiftKey === item.shift &&
                (event.code === item.code || (!event.code && event.key.toLowerCase() === item.key.toLowerCase()));
        });
        if (!shortcut) { return; }
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat) { command(shortcut.command); }
    }, true);

    document.addEventListener("keydown", function (event) {
        var key = event.key.toLowerCase();
        var modifier = document.documentElement.dataset.host === "windows" ? event.ctrlKey : event.metaKey;
        if (!event.isComposing && !event.altKey && !event.shiftKey && modifier) {
            if (key === "a" && !event.repeat) {
                armAIGCShortcut();
            } else if (key === "i" && !event.repeat && completeAIGCShortcut()) {
                event.preventDefault();
                return;
            } else if (key !== "a" && key !== "control" && key !== "meta") {
                aigcChord = null;
            }
        } else if (key !== "control" && key !== "meta") { aigcChord = null; }
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
            event.preventDefault();
            commitField(true);
            post("save", { markdown: state.markdown, path: state.path || "" });
            return;
        }
        // Cmd/Ctrl+Shift+O toggles the sidebar.
        if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "o") {
            event.preventDefault();
            command("sidebar");
            return;
        }
        // Escape closes the sidebar when the focus is not inside a text field.
        if (event.key === "Escape" && state.sidebar) {
            var tag = (event.target && event.target.tagName) || "";
            if (tag === "INPUT" || tag === "TEXTAREA" || (event.target && event.target.isContentEditable)) { return; }
            state.sidebar = false;
            render();
        }
    });

    document.addEventListener("keyup", function (event) {
        if (event.key === "Meta" || event.key === "Control") { aigcChord = null; }
    });
    document.addEventListener("mousedown", function () { aigcChord = null; }, true);
    window.addEventListener("blur", function () { aigcChord = null; });

    $("stage").addEventListener("mousedown", function (event) {
        if (state.sourceMode) { return; }
        if (event.target.closest && event.target.closest(".block, #findbar, #help, button, input, textarea, a")) { return; }
        event.preventDefault();
        var list = blocks();
        var last = $("doc").querySelector(".block:last-child");
        var below = !last || event.clientY > last.getBoundingClientRect().bottom + 12;
        if (!below) {
            if (!list.length) { return; }
            state.current = list.length - 1;
            state.focusIndex = list.length - 1;
            state.caretAtEnd = true;
            render();
            return;
        }
        var tail = list[list.length - 1];
        if (tail && tail.type === "paragraph" && !String(tail.raw || "").trim()) {
            state.current = list.length - 1;
            state.focusIndex = list.length - 1;
            state.caretAtEnd = true;
            render();
            return;
        }
        list.push({ type: "paragraph", raw: "" });
        writeBlocks(list);
        state.current = blocks().length - 1;
        state.focusIndex = state.current;
        state.caretAtEnd = false;
        markDirty();
        render();
    });

    window.mojian = {
        command: command,
        markdown: function () { commitField(true); return state.markdown; },
        html: function (withStyle) { return md.exportDocument(state.markdown, document.title, !!withStyle, state.folder); },
        plain: function () { return md.plainText(state.markdown); },
        docx: function () { commitField(true); return md.docxDocument(state.markdown); },
        load: load,
        setFiles: setFiles,
        setTheme: setTheme,
        setFontSize: setFontSize,
        insertImage: insertImage,
        insertText: insertText,
        exportHTML: exportHTML,
        beginExport: beginExport,
        endExport: endExport,
        markSaved: function () { state.saved = state.markdown; markDirty(); },
        debugState: debugState,
        selfTest: function () { return md.selfTest(); },
        setAI: function (config) {
            config = config || {};
            state.aiModel = config.model || "";
            $("polish-model").textContent = "当前模型：" + (state.aiModel || "未设置") + (config.thinkingNote ? " · " + config.thinkingNote : "");
            $("ai-base").value = config.base || "";
            $("ai-model").value = config.model || "";
            $("ai-key").value = "";
            $("ai-key").placeholder = config.hasKey ? "密钥已保存，留空则不修改" : "密钥";
        },
        aiTestResult: function (payload) {
            payload = payload || {};
            var result = $("ai-test-result");
            result.hidden = false;
            result.className = "config-result " + (payload.ok ? "ok" : "bad");
            var model = payload.model || state.testModel || state.aiModel || "未设置";
            result.textContent = "测试模型：" + model + " · " + String(payload.message || "");
            $("ai-test").disabled = false;
        },
        polishProgress: function (payload) {
            if (!payload || payload.id !== state.polishJob) { return; }
            var turn = state.polishTurns[state.polishTurns.length - 1];
            if (!turn || !turn.pending) { return; }
            if (Object.prototype.hasOwnProperty.call(payload, "model")) {
                turn.model = String(payload.model || "未设置");
                updateTurnMetadata(turn);
            }
            if (state.polishPhase === "writing") { return; }
            state.polishPhase = payload.phase;
            paintPolishProgress();
        },
        polishChunk: function (payload) {
            payload = payload || {};
            if (payload.id !== state.polishJob) { return; }
            var chunk = String(payload.chunk || "");
            if (!chunk) { return; }
            var turn = state.polishTurns[state.polishTurns.length - 1];
            if (!turn || !turn.pending) { return; }
            turn.raw = (turn.raw || "") + chunk;
            // Paint the text as it arrives, but keep the raw buffer intact
            // because the markers may still be incomplete.
            var partial = splitPolish(turn.raw).markdown;
            if ("<<<MARKDOWN>>>".indexOf(turn.raw.trim()) === 0) { partial = ""; }
            var marker = partial.lastIndexOf("<<<");
            if (marker >= 0 && partial.indexOf(">>>", marker) < 0) { partial = partial.slice(0, marker); }
            turn.notes = "";
            turn.streaming = true;
            state.polishChunks = (state.polishChunks || 0) + 1;
            state.polishPhase = "writing";
            paintPolishProgress();
            queuePolishPrint(turn, partial);
        },
        polishResult: function (payload) {
            payload = payload || {};
            if (payload.id !== state.polishJob) { return; }
            var printingTurn = state.polishTurns[state.polishTurns.length - 1];
            if (!payload.error && !payload.printed && printingTurn && printingTurn.pending) {
                var finalMarkdown = splitPolish(payload.text).markdown;
                if (finalMarkdown.trim()) {
                    stopPolishTimer();
                    printingTurn.printResult = payload;
                    state.polishPhase = "writing";
                    queuePolishPrint(printingTurn, finalMarkdown);
                    return;
                }
            }
            stopPolishPrinter();
            stopPolishTimer();
            state.polishDone = true;
            var turn = state.polishTurns[state.polishTurns.length - 1];
            finishPolishRound(turn);
            if (payload.error === "needConfig") {
                $("polish-config").hidden = false;
                $("polish-config-toggle").classList.add("current");
                if (turn && turn.pending) {
                    turn.pending = false;
                    turn.streaming = false;
                    turn.error = "先保存接口地址、密钥和模型名。";
                    turn.open = true;
                    renderThread();
                }
                showPolish("先保存接口地址、密钥和模型名。原文没有改动。", false, "error");
                $("polish-apply").disabled = !state.polishText;
                $("polish-send").disabled = !state.polishText;
                return;
            }
            if (payload.error) {
                if (turn && turn.pending) {
                    turn.pending = false;
                    turn.streaming = false;
                    turn.error = String(payload.error);
                    turn.open = true;
                    renderThread();
                }
                state.polishError = String(payload.error);
                state.polishDone = true;
                showPolish(String(payload.error), false, "error");
                $("polish-apply").disabled = !state.polishText;
                $("polish-send").disabled = !state.polishText;
                return;
            }
            var parts = splitPolish(payload.text);
            if (!parts.markdown.trim()) {
                if (turn && turn.pending) {
                    turn.pending = false;
                    turn.streaming = false;
                    turn.error = "模型没有返回文字，原文没有改动。";
                    turn.open = true;
                    renderThread();
                }
                showPolish("模型没有返回文字，原文没有改动。", false, "error");
                return;
            }
            var prior = state.polishText;
            if (prior) { state.polishPrevious = prior; }
            var baseline = prior || state.polishOrigin;
            var notes = parts.notes || notesFromDiff(baseline, parts.markdown);
            state.polishRound += 1;
            if (state.polishPending) {
                state.polishHistory.push({ role: "user", content: state.polishPending });
                state.polishHistory.push({ role: "assistant", content: "<<<MARKDOWN>>>\n" + parts.markdown + "\n<<<NOTES>>>\n" + notes });
                state.polishPending = "";
            }
            state.polishText = parts.markdown;
            state.polishNotes = notes;
            if (!turn || !turn.pending) {
                state.polishTurns.forEach(function (item) { item.open = false; });
                turn = { round: state.polishRound, ask: state.polishPendingAsk || "", open: true };
                state.polishTurns.push(turn);
            }
            turn.pending = false;
            turn.error = "";
            turn.open = true;
            turn.streaming = false;
            turn.raw = "";
            turn.markdown = parts.markdown;
            turn.notes = notes;
            turn.base = baseline;
            turn.round = state.polishTurns.indexOf(turn) + 1;
            state.polishRound = turn.round;
            renderThread();
            state.polishError = "";
            state.polishDone = true;
            $("polish-apply").disabled = false;
            $("polish-send").disabled = false;
            showPolish("第 " + state.polishRound + " 轮：" + (turn.ask || "") + "。确认后再替换，原文还在。");
        }
    };

    var tableMenuTarget = null;
    var codeMenuTarget = null;
    TABLE_ACTIONS.forEach(function (action) {
        var button = document.createElement("button");
        button.type = "button";
        button.dataset.tableAction = action[0];
        button.setAttribute("role", "menuitem");
        button.textContent = action[1];
        $("tablemenu").appendChild(button);
    });

    function hideEditMenu() {
        $("editmenu").hidden = true;
        $("tablemenu").hidden = true;
        $("codemenu").hidden = true;
        tableMenuTarget = null;
        codeMenuTarget = null;
    }

    function showCodeMenu(section, x, y) {
        hideEditMenu();
        codeMenuTarget = section;
        var menu = $("codemenu");
        menu.querySelector("[data-code-language]").value = section.dataset.lang || "";
        menu.hidden = false;
        menu.style.left = Math.max(8, Math.min(x, window.innerWidth - menu.offsetWidth - 8)) + "px";
        menu.style.top = Math.max(8, Math.min(y, window.innerHeight - menu.offsetHeight - 8)) + "px";
    }
    $("codemenu").querySelector("[data-code-language]").addEventListener("keydown", function (event) {
        if (event.key === "Enter") { event.preventDefault(); event.stopPropagation(); event.target.blur(); }
    });
    $("codemenu").querySelector("[data-code-language]").addEventListener("change", function (event) {
        var section = codeMenuTarget;
        if (!section || !section.isConnected) { return; }
        pushUndo();
        section.dataset.lang = event.target.value.trim().toLowerCase().replace(/[^a-z0-9_+#.\-]/g, "");
        storeSection(section);
        state.focusIndex = Number(section.dataset.index);
        state.focusItem = 0;
        state.caretOffset = 0;
        render();
    });
    $("codemenu").querySelector("[data-code-delete]").addEventListener("click", function () {
        var section = codeMenuTarget;
        hideEditMenu();
        if (section && section.isConnected) { deleteCodeBlock(section); }
    });

    function showTableMenu(cell, x, y) {
        hideEditMenu();
        cell.focus({ preventScroll: true });
        tableMenuTarget = cell.closest(".block");
        tableMenuTarget.dataset.row = String(cell.parentNode.rowIndex);
        tableMenuTarget.dataset.column = String(cell.cellIndex);
        var menu = $("tablemenu");
        menu.hidden = false;
        menu.style.left = Math.max(8, Math.min(x, window.innerWidth - menu.offsetWidth - 8)) + "px";
        menu.style.top = Math.max(8, Math.min(y, window.innerHeight - menu.offsetHeight - 8)) + "px";
    }

    $("tablemenu").addEventListener("mousedown", function (event) { event.preventDefault(); });
    $("tablemenu").addEventListener("click", function (event) {
        var button = event.target.closest("[data-table-action]");
        var target = tableMenuTarget;
        hideEditMenu();
        if (button && target && target.isConnected) { tableAction(target, button.dataset.tableAction); }
    });
    $("tablemenu").addEventListener("keydown", function (event) {
        var buttons = [].slice.call($("tablemenu").querySelectorAll("button"));
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") { return; }
        event.preventDefault();
        var index = buttons.indexOf(document.activeElement);
        buttons[(index + (event.key === "ArrowDown" ? 1 : buttons.length - 1)) % buttons.length].focus();
    });

    function showEditMenu(x, y) {
        var menu = $("editmenu");
        menu.hidden = false;
        var width = menu.offsetWidth || 168;
        var height = menu.offsetHeight || 150;
        menu.style.left = Math.max(8, Math.min(x, window.innerWidth - width - 8)) + "px";
        menu.style.top = Math.max(8, Math.min(y, window.innerHeight - height - 8)) + "px";
    }

    document.addEventListener("contextmenu", function (event) {
        hideEditMenu();
        var codeSection = event.target.closest && event.target.closest("#doc .block-code");
        if (codeSection) {
            event.preventDefault();
            showCodeMenu(codeSection, event.clientX, event.clientY);
            return;
        }
        var cell = event.target.closest && event.target.closest("#doc th, #doc td");
        if (cell && cell.closest(".block-table")) {
            event.preventDefault();
            showTableMenu(cell, event.clientX, event.clientY);
            return;
        }
        var inEditor = event.target.closest && event.target.closest("#doc, #source");
        if (!inEditor) {
            hideEditMenu();
            return;
        }
        // On macOS the native menu is used, so the system entries
        // (剪切 / 拷贝 / 粘贴 / 自动填充) are there as usual.
        // The HTML menu is the fallback for Windows.
        if (document.documentElement.dataset.host === "windows") {
            event.preventDefault();
            showEditMenu(event.clientX, event.clientY);
            return;
        }
        hideEditMenu();
    });
    $("editmenu").addEventListener("click", function (event) {
        var button = event.target.closest("button");
        hideEditMenu();
        if (!button) { return; }
        if (button.dataset.edit === "polish") {
            command("polish");
            return;
        }
        if (button.dataset.edit === "paste") {
            post("pastePlain", {});
            return;
        }
        document.execCommand(button.dataset.edit === "cut" ? "cut" : "copy");
    });
    document.addEventListener("mousedown", function (event) {
        if (!event.target.closest || !event.target.closest("#editmenu, #tablemenu, #codemenu")) { hideEditMenu(); }
    });
    window.addEventListener("scroll", hideEditMenu, true);
    window.addEventListener("resize", hideEditMenu);
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") { hideEditMenu(); }
    });

    window.addEventListener("error", function (event) {
        window.__errs = window.__errs || [];
        window.__errs.push(String(event.message) + " @ " + event.filename + ":" + event.lineno);
    });

    render();
    post("ready", {});
    post("aiConfig", {});
})();
