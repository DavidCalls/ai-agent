# 音画一致性记录

已确认的原始来源：本机 wx141bfb9b73c970a9，缓存目录版本515。完整包 SHA 及 REA 分析位于相邻 yanglegeyang-analysis。

- 牌型：原 config.blockTypeConfig 1..16；资源 PathConfig.DailyBlockDir="block/daily"。本版状态用0..15，展示映射回 block_1..block_16。
- SpriteFrame：保留 rect、rotated、offset、originalSize，使用原纹理恢复未裁切尺寸，未重新绘制牌面。
- gameLayer.changeBgMode：白天背景 rgb(195,254,139)，使用原2Grass时间轴。
- blockPrefab.touchStart：100ms→1.4；setStatus 的解遮罩200ms；crushArea.moveSpeed=2000，落槽80+100+50ms；isCrushBlock消除100ms。
- 正常移出150ms；原洗牌动画的e=true分支系数0.7，滚动700ms、缩放280ms。
- 原音频 MP3 在 audio-manifest.json 逐文件有哈希与来源。没有合成器替代。

尚未证明：全大厅像素一致、全部骨架／粒子等价、皮肤和活动页面一致、原服地图与联网行为一致。因此交付不能标注“全部1:1完成”。
