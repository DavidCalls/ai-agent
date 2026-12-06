# 原版游戏草丛动画

恢复自缓存 `resources/179523787298412.json` 中的 `UI_Game` Spine 3.8.99 资源。

- 白天：`2Grass`，使用原版 `Grass1`、`Grass2` 图集区域。
- 夜间：`2Grass2`，使用原版 `Grass3`、`Grass4` 图集区域。
- 13 个草丛插槽，保留原骨骼坐标、附件位置、图集裁剪/旋转/偏移及动画关键帧。
- 完整动画循环 1.1333 秒：0.4667s scaleY=1，0.5s=1.3，0.5333s=.9，0.5667s=1，后半循环重复原数据。
- 源 JSON 与原始图集 SHA256 保留在 `grass-skeleton.json`。

依次加载 `grass-data.js`、`sheep-animation.js` 后：

```js
const stop = SheepAnimation.mountGrass(canvas, { night: false });
await stop.ready;
// 卸载时
stop();
```

默认按原设计坐标 `[-375,-667,375,667]` 缩放；canvas 使用 750:1334 长宽比时与该原坐标等比。该骨架的草丛动画仅使用区域贴图与 scale 时间轴，均已实现。`6Show1` 等其他动作不在此验证范围。

Canvas 从 DOM 移除后，下一动画帧自动停止；显式调用 `stop()` 仍是建议的页面清理方式。

已验证：`node --test tests/sheep-animation.test.cjs` 与 `node tests/grass-browser.cjs`。浏览器截图在 `screenshots/original-grass-day.png`、`original-grass-night.png`。
