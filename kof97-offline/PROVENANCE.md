# 资源来源与校验（Provenance）

本离线版的每个文件都直接取自在线站点，**未做二次加工**（唯一例外：`static/js/player.js` 与 `index.html` 是从站点脚本/页面里摘取并改写的，见下表最后一行）。

抓取时间：2026-11-22（UTC+8）

## 站点源文件

| 本地路径 | 源 URL | SHA-256（前 16 位） |
|---|---|---|
| `data/loader.js` | `https://r.onlineclassicgame.com/data/loader.js` | `69e0903bf1e2f62c` |
| `data/emulator.min.js` | `https://r.onlineclassicgame.com/data/emulator.min.js` | `6aec3fd7bb272125` |
| `data/emulator.min.css` | `https://r.onlineclassicgame.com/data/emulator.min.css` | `16406c60b2dc3b04` |
| `data/localization/zh-CN.json` | `https://r.onlineclassicgame.com/data/localization/zh-CN.json` | `a20b7d3c3395d3cc` |
| `data/cores/reports/fbneo.json` | `https://r.onlineclassicgame.com/data/cores/reports/fbneo.json` | `d2c5e07c2afc2b53` |
| `data/cores/fbneo-legacy-wasm.data` | `https://r.onlineclassicgame.com/data/cores/fbneo-legacy-wasm.data` | `9dbb6242c028f417` |
| `data/compression/extract7z.js` | `https://r.onlineclassicgame.com/data/compression/extract7z.js` | `4ac9933b995a516c` |
| `data/compression/extractzip.js` | `https://r.onlineclassicgame.com/data/compression/extractzip.js` | `3cc825428724213a` |
| `data/compression/libunrar.js` | `https://r.onlineclassicgame.com/data/compression/libunrar.js` | `bc35b98ec95020ec` |
| `games/rom/拳皇97/kof97.zip` | `https://r.onlineclassicgame.com/games/rom/%E6%8B%B3%E7%9A%8797/kof97.zip` | `8a6a71cc782bd301` |
| `games/logo/ba5418a5816e310c72b39135944fe3ea.png` | `https://g.onlineclassicgame.com/games/logo/ba5418a5816e310c72b39135944fe3ea.png` | `2b4fa946cb2010fd` |
| `static/css/main.min.css` | `https://onlineclassicgame.com/static/css/main.min.css` | `3a1f6654c8cf28f2` |
| `static/css/style.css` | `https://onlineclassicgame.com/static/css/style.css` | `6fa419b8cb815778` |
| `static/js/detail.js` | `https://onlineclassicgame.com/static/js/detail.js` | `a26f94988edae418` |
| `i18n/cn.js` | `https://onlineclassicgame.com/i18n/cn.js` | `002de636fda7c7ae` |

完整 SHA-256（关键文件）：

```
69e0903bf1e2f62ced78895e7e511fa26e11316f7eb734925c35e919ba1287b2  data/loader.js
6aec3fd7bb2721255801b0a6af02e47e78b05e28a1822b1f213aacbd348abaee  data/emulator.min.js
16406c60b2dc3b04ae9b115e308613e6f567a0cc7068e21d9d0c1e5030fb395e  data/emulator.min.css
9dbb6242c028f4179549f324688b654353881beb552292f939bc6171a0828b5f  data/cores/fbneo-legacy-wasm.data
8a6a71cc782bd30134744f1335e7b5735369b555cd207f365057a1e8264451d0  games/rom/拳皇97/kof97.zip
```

## 本地改写的文件（非逐字节）

| 文件 | 来源 | 改写内容 |
|---|---|---|
| `index.html` | `https://onlineclassicgame.com/cn/game/the_king_of_fighters97` | 保留「开始游戏」页的全部结构与内联玩家逻辑；`gameDomain` 改为空串（同源）；封面/背景改本地路径；移除评论、浏览量上报、广告、分享、登录、YouTube、导航页脚等纯网络部分；操作说明按实测键位重写。 |
| `static/js/player.js` | `static/js/detail.js` + `static/js/app.js` | 逐字摘取 `loadScript`、`loadCSS`、`switchTab`、`isMobileDevice`、`isMobileDeviceAdvanced`、`isMobileIOS`、`showToast`；剔除账号/收藏/评论等站点外围逻辑。 |
| `serve.py` / `start.command` | 新写 | 本地静态服务器（支持 Range 分片、正确 MIME），因 `file://` 下 XHR 会被同源策略拒绝。 |

## ROM 内容清单（`kof97.zip`，51 个文件）

- 游戏主程序：`232-p1.p1`、`232-p2.sp2`
- 图形：`232-c1.c1` … `232-c6.c6`、`000-lo.lo`
- 声音：`232-m1.m1`、`232-v1.v1`、`232-v2.v2`、`232-v3.v3`
- BIOS：`sp-s.sp1`、`sp-s2.sp1`、`sp-s3.sp1`、`sp-e.sp1`、`sp-j2.sp1`、`sp-j3.sp1`、`sp-u2.sp1`、`sp-45.sp1`、`sp1-u3.bin`、`sp1-u4.bin`、`sp1-j3.bin`、`sp1-u2`、`sp1.jipan.1024`、`sp-1v1_3db8c.bin`、`japan-j3.bin`、`neo-epo.bin`、`neo-po.bin`、`neodebug.bin`、`neopen.sp1`、`sfix.sfix`、`sm1.sm1`、`uni-bios_1_0.rom` … `uni-bios_4_0.rom`（含多版 UniBIOS）、`vs-bios.rom`

## 版权

ROM 数据版权归 SNK 及相关权利人所有，仅供个人离线备份使用，请勿再分发。模拟器部分（EmulatorJS、FBNeo）遵循各自的开源许可。
