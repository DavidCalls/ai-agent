# 原缓存白羊动画恢复

来源是本机《羊了个羊：星球》微信缓存里的 Loading Spine 3.8.99 资源；未下载外部贴图，未执行原始游戏业务脚本。

- `loading-skeleton.json` 保留原关键帧、骨骼、插槽、蒙皮、图集尺寸及源文件 SHA256。
- `sheep-data.js` 是上述数据的浏览器经典脚本版本，用于直接 file:// 打开，避免本地 fetch CORS 问题。
- `assets/sheep/Sheep00/` 的 PNG 是按原图集 rect、rotate、orig、offset 无损恢复的原版部件。
- `tools/recover-sheep.py` 可从相同本机缓存重做提取。

接入顺序：先加载 `sheep-data.js`，再加载 `sheep-animation.js`。Canvas CSS 指定显示尺寸后：

```js
const stop = SheepAnimation.mount(canvas, {
  group: 'Sheep2',
  animation: 'Run',
  padding: 8,
});
await stop.ready;
// 卸载页面或替换 canvas 时：
stop();
```

`mount` 返回清理函数，附有 `.ready` Promise、`.duration` 原动画时长、`.bounds` 模型边界、`.renderAt(seconds)` 定帧方法。测试截图使用 `{animate:false}` 配置以便稳定取帧。

已验证：Loading 骨架中的普通白羊 Sheep2 与 Run（时长 5.3333 秒）；支持该子集使用的原版区域贴图、加权三角网格、父子骨骼矩阵、translate/rotate/scale/shear 时间轴、Spine 贝塞尔/阶梯插值、插槽 attachment、透明度和双骨 IK。

尚未验证或实现：通用 path constraint、deform 时间轴、所有 draw-order 时间轴、动画 events、通用 Spine 二进制解析，以及其他皮肤和动作的全量兼容。此处没有宣称全部 Spine 动效已逐帧等价还原。

测试：`node --test tests/sheep-animation.test.cjs`（3 项纯规则测试）；`node tests/sheep-browser.cjs`（本机 Chrome，加载原贴图、定帧输出变化及无页面错误）。截图在 `screenshots/original-sheep-frame.png` 与 `original-sheep-frame-2.png`。
