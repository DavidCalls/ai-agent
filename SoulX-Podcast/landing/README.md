# 声间 Studio · 落地页

`SoulX-Podcast` 的产品介绍页，纯静态，没有构建步骤。

## 本地看

```bash
./start-landing.command          # 打开 http://127.0.0.1:7862
# 或者
cd SoulX-Podcast/landing && python3 -m http.server 8000
```

页面用了 ES module，**双击 `index.html` 打不开**（浏览器会拦 `file://` 的 module 请求），必须走 http。

## 结构

| 文件 | 说明 |
|---|---|
| `index.html` | 主页（首屏 → 三步做出一期 → 口音与表现力 → 全在本机 → 常见问题 → 下载） |
| `privacy.html` | 隐私说明 |
| `terms.html` | 条款（Apache-2.0） |
| `share.jpg` | 分享卡片图（首屏截图） |
| `favicon.svg` | 站点图标（工作台自己的四根声波条） |
| `assets/` | design-taste-frontend 的界面套件（CSS / JS / 片段），页面直接引用，没有编译 |
| `.taste-skill/` | 收尾门禁的状态与豁免说明 |

页面里的产品界面都是**声间 Studio 自己的流程**：`pipeline-board`（制作流水线）、
`voice`（录参考音）、`chat`（写稿）、`terminal-run`（合成）、`slider`（表现力）、
`window`（作品库）这几个片段，都改写成了本产品的名字和真实数字。

## 下载入口还没开

导航、首屏和结尾三处「下载声间 Studio」都指向同一个提示条：**开发中，敬请期待**，
5 秒后自己收起（也能点 × 或按 Esc 关掉）。不跳任何外部仓库——这一版已经魔改过，
上游那个仓库不是它。

真正要放下载的时候，把三处 `<button … data-soon>` 换成 `<a href="…">`，删掉页面底部
那段提示条的脚本即可。

## 配色是锁死的，不是发牌来的

`design-taste-frontend` 的调色板由 `start.mjs deal` 发牌，而库里 studio / agency /
consumer-product 这几个 trade 的候选大半是暖砂赤陶——连着做几个页面就全是橙的。

所以这一页改用 `start.mjs brand`，直接锁成**声间 Studio 工作台自己的品牌色**：

```
分组灰 #F2F2F7   白面 #FFFFFF   墨 #1C1C1E   次要 #67676C
强调 systemBlue #007AFF        按钮 #0070E0
面板底色（--ground-*）也一并锁成冷灰 #E6E6EB
```

这跟 `studio/static/style.css` 里工作台本身用的 systemBlue 是同一套，落地页和应用
看起来是一家的。改色只要改 `index.html` 顶部 `<style>` 里的 `:root` 一处。

## 收尾门禁

```bash
node ~/.agents/skills/design-taste-frontend/scripts/gate.mjs index.html
```

豁免见 `.taste-skill/waivers.json`，两条：

- 中文标题的长度不能按拉丁字母算（检查会把 h1 填到 45 个字符再数行数，中文一行只有
  约 7 个字，44 个字会排成 6 行）；
- `counter-rolls` 这个 moment 的数字柱是 1em 高、`overflow:hidden` 的滚动条，检查时它
  正在滚，看着像文字被裁，静止时数字是完整的。
