const md = require("../Resources/Editor/markdown.js");

const failures = md.selfTest();
if (failures.length) {
    console.error(failures.join("\n"));
    process.exit(1);
}

const sample = [
    "---",
    "title: 样例",
    "---",
    "",
    "# 打开测试",
    "",
    "MOJIAN-OPEN-7f3a",
    "",
    "这是一段用来确认编辑器已经载入正文的文字。",
    "",
    "- 列表项",
    "",
    "> 引用",
    "",
    "行内 $E=mc^2$ 公式。",
    ""
].join("\n");

const html = md.renderHTML(sample, { folder: "/tmp" });
if (html.indexOf("MOJIAN-OPEN-7f3a") < 0 || html.indexOf("<h1") < 0 || html.indexOf("列表项") < 0) {
    console.error(html);
    process.exit(1);
}
if (html.indexOf("data-tex") < 0 || html.indexOf("yaml") < 0) {
    console.error("math or yaml missing\n" + html);
    process.exit(1);
}
const docx = md.docxDocument(sample);
if (docx.indexOf("MOJIAN-OPEN-7f3a") < 0) {
    console.error("docx missing token");
    process.exit(1);
}
console.log("markdown checks passed");
