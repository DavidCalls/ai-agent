# 《拳皇'97》离线单机版（onlineclassicgame.com 1:1 复刻）

对 `https://onlineclassicgame.com/cn/game/the_king_of_fighters97` 的**离线复刻版**：模拟器运行时、核心、ROM 数据、玩家逻辑全部与在线版一致，断网也能玩。

---

## 1. 复刻基线（逆向分析结论）

在线站点的实现方式（REA 分析 + 运行时抓包确认）：

| 层 | 结论 |
|---|---|
| 模拟器 | **EmulatorJS v4.2.3**（`data/emulator.min.js`，开源项目，本地逐字节复制） |
| 加载器 | `data/loader.js`（逐字节复制） |
| 内核 | **FBNeo**（`EJS_core = "arcade"` → `data/cores/fbneo-legacy-wasm.data`，7z 封装） |
| 游戏数据 | `games/rom/拳皇97/kof97.zip`（Neo Geo ROM 集，51 个文件，含各版 BIOS） |
| 语言包 | `data/localization/zh-CN.json`（逐字节复制） |
| 页面逻辑 | 站点 `index.html` 内联脚本 + `static/js/detail.js` + `static/js/app.js` 的 `showToast` |

**1:1 的部分**：上述 7 个运行时/数据文件与在线站点**逐字节相同**（见 §5 校验值），因此游戏逻辑（碰撞、判定、帧数、隐藏角色、模式机制）与在线版完全一致。

---

## 2. 目录结构

```
kof97-offline/
├── index.html              # 玩家页（复刻站点“开始游戏”页结构与内联逻辑）
├── serve.py                # 本地静态服务器（支持 Range、MIME 正确）
├── start.command           # macOS 双击启动
├── README.md
├── static/
│   ├── css/main.min.css    # 站点样式（逐字节复制）
│   ├── css/style.css       # 站点样式（逐字节复制）
│   ├── js/detail.js        # 站点脚本（逐字节复制）
│   └── js/player.js        # 站点脚本摘取：loadScript/loadCSS/switchTab/showToast 等
├── i18n/cn.js              # 站点文案（逐字节复制）
├── data/                   # EmulatorJS 运行时（逐字节复制）
│   ├── loader.js
│   ├── emulator.min.js
│   ├── emulator.min.css
│   ├── localization/zh-CN.json
│   ├── compression/{extract7z.js,extractzip.js,libunrar.js}
│   └── cores/{reports/fbneo.json, fbneo-legacy-wasm.data}
├── games/
│   ├── logo/ba5418a5816e310c72b39135944fe3ea.png   # 封面 / 加载背景
│   └── rom/拳皇97/kof97.zip                        # 游戏 ROM（逐字节复制）
├── _tools/                 # 调试脚本（CDP 驱动、截图、控制台抓取，可删）
└── _evidence/              # 验证截图（可删）
```

URL 路径与在线站点保持一致（`/static/...`、`/data/...`、`/games/rom/...`），所以页面内联脚本里 `EJS_pathtodata`、`EJS_gameUrl` 等配置**不需要改写路径**，只需把 `gameDomain` 从远程 CDN 改为空串（同源）。

---

## 3. 启动

```bash
cd kof97-offline
python3 serve.py            # 或双击 start.command
```

默认 `http://127.0.0.1:8765/index.html`（端口被占用时自动顺延，终端会打印实际地址）。仅监听 `127.0.0.1`，不对外暴露。

> 为什么需要本地服务器：EmulatorJS 通过 XHR/fetch 读取 `.wasm` / `.data` / `.zip`，浏览器在 `file://` 下会以同源策略拒绝这些请求。`serve.py` 只是最小静态文件服务，不做任何代理。

---

## 4. 操作说明（按键为实测值，非站点文案）

下面这张表是从**运行中的核心控制表**里读出来的实际映射（`EJS_emulator.controls`）：

| 游戏按钮 | 键盘 | 说明 |
|---|---|---|
| 轻拳 A | **Z** | 选人 / 出拳 |
| 轻脚 B | **X** | 选人 / 踢腿 |
| 重拳 C | **A** | |
| 重脚 D | **S** | |
| 投币 | **V** | |
| 开始 | **Enter** | **确认队伍 / 进入下一屏** |
| 摇杆 | ↑ ↓ ← → | |

> ⚠️ 在线站点的用户评论把 X/Z、A/S 写反了（写成「轻拳=X、轻脚=Z、重拳=S、重脚=A」）。按上表才是准的；不过**选人时拳脚都能选**，用哪个都行。

### 正确流程（已在离线版上逐步实测验证）

1. 点「开始游戏」，**等待画面出现标题**（`THE KING OF FIGHTERS '97 / INSERT COIN`）。首次启动要解压核心 + 载入 30MB ROM，需要 **20~90 秒**；期间出现 `NEO-GEO` 标志、黑屏或花屏都属于正常现象。
2. 按 **V** 投币 → 按 **Enter** 开始。
3. **模式选择（注意：先于选人）**：画面变成 `SELECT FROM TWO MODES: ADVANCED OR EXTRA`，用 **← / →**（按 V 也能移动光标）选 `ADVANCED` 或 `EXTRA`，按 **Enter** 确认。
4. **选人** `ORDER SELECT`（**10 秒倒计时**）：
   - 方向键移动光标，**按 Z（或 X）** 选中第 1 人；
   - 再移动、再按 Z 选第 2 人、第 3 人；
   - **选满 3 人后必须按 Enter 确认队伍**，否则倒计时结束会自动退回标题画面。
5. `COMMAND` 画面：给队伍分配出招顺序，按提示操作。
6. 进入对战。

> ⚠️ 在线站点那段用户评论把顺序写反了（写成「先选 3 人，再选 ADVANCED/EXTRA」）。实测：KOF97 是**先选模式、后选角色**。

### 常见「不生效」原因

| 现象 | 原因 | 处理 |
|---|---|---|
| **所有按键都没反应（含 Enter）** | EmulatorJS 的 `keyChange()` 在**设置菜单 / 弹窗打开时直接 return**，此时键盘输入被整体禁用；或之前在「设置」里把 `keyboardInput` 关掉了 | 点游戏画面下方的 **「🎹 键盘没反应？点这里」** 按钮，一键关闭菜单、复位 `keyboardInput` 并把焦点还给画面 |
| 按键没反应但鼠标正常 | 焦点不在游戏区（`keydown` 绑定在 `#game` 容器上，按键事件不会冒泡过去） | **在游戏画面里点一下**再按键盘 |
| 一直黑屏 / 花屏 / 只有 NEO-GEO 标志 | 核心与 ROM 还没加载完 | 等 `INSERT COIN` 标题出现再操作 |
| 找不到选人界面 | 还停在 `SELECT FROM TWO MODES` 模式选择画面 | 先按 **Enter** 确认模式 |
| 选人界面卡住 | 没按 Enter 确认 3 人队伍 | 选满后按 **Enter** |
| 选人界面自动退回标题 | 10 秒倒计时超时 | 快速选完 3 人 |
| 方向键变成调滑杆 | 焦点停在「宽度」滑杆上 | 点一下游戏画面（拖完滑杆也会自动交还焦点） |

> 页面上的 **「🎹 键盘没反应？点这里」** 按钮是专门为此加的：它会关闭 EmulatorJS 的设置菜单与所有弹窗、把 `keyboardInput` 设回 `disabled`、移除页面上的焦点占用，再把焦点交还给 `#game` 容器。

### 验证截图

`_evidence/flow/` 下保留了完整的逐步截图（`s00_title` → `s01_try*` → `s02_picked3` → `s06_fight2`），
`_evidence/flow_sheet.jpg` 是拼在一起的对照图。

---

## 5. 文件校验（SHA-256）

| 文件 | SHA-256 |
|---|---|
| `data/loader.js` | `69e0903bf1e2f62ced78895e7e511fa26e11316f7eb734925c35e919ba1287b2` |
| `data/emulator.min.js` | `6aec3fd7bb2721255801b0a6af02e47e78b05e28a1822b1f213aacbd348abaee` |
| `data/emulator.min.css` | `16406c60b2dc3b04ae9b115e308613e6f567a0cc7068e21d9d0c1e5030fb395e` |
| `data/cores/fbneo-legacy-wasm.data` | `9dbb6242c028f4179549f324688b654353881beb552292f939bc6171a0828b5f` |
| `data/compression/extract7z.js` | `4ac9933b995a516cb6b3ca4027db860278372a20c21c405d93ceb1998498853a` |
| `games/rom/拳皇97/kof97.zip` | `8a6a71cc782bd30134744f1335e7b5735369b555cd207f365057a1e8264451d0` |

---

## 6. 与在线版的差异（诚实清单）

**完全相同**：模拟器运行时、FBNeo 核心、游戏 ROM、语言包、页面内联玩家逻辑（`EJS_*` 配置、tab 切换、宽度滑杆、toast、`switchTab` 等）。

**已改动**（均为离线化所必需）：

1. `gameDomain` 由 `https://r.onlineclassicgame.com` 改为空串 → 资源全部走本机 `127.0.0.1`。
2. 背景图 / 封面由 CDN 地址改为本地 `games/logo/…png`。
3. 移除纯网络功能：评论提交、浏览量上报、分享（AddToAny）、Google 广告位、登录/收藏、YouTube 嵌入、站点导航与页脚。
4. `node-select`（线路切换）只保留「本地」一个选项。
5. 新增 `serve.py` / `start.command`（浏览器 `file://` 无法读取 XHR 资源）。

**已知外部请求**：EmulatorJS 启动时会向 `https://cdn.emulatorjs.org/stable/data/version.json` 发一次版本检查。断网时该请求失败，不影响游戏；联网时只是一条无害的更新提示。

---

## 7. 版权说明

本目录中的 `games/rom/拳皇97/kof97.zip` 是《拳皇'97》（SNK，1997）的原始 ROM 数据，版权归 SNK / 所有相关权利人所有。此处仅用于**个人离线备份**用途，请勿用于商业分发或再发布。模拟器部分（EmulatorJS / FBNeo）遵循其各自的开源许可。

如果你手上有自己的 ROM dump，也可以直接替换 `games/rom/拳皇97/kof97.zip`（保持文件名与内部结构不变即可）。
