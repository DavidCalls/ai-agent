# 直播事件中台 · 后端控制台（演示页）

给 `douyin-live-plugin`（抖音互动直播插件）设计的**后端系统**，以一个纯前端演示页呈现。
页面里的一切都在浏览器内模拟，没有网络请求——把 `app.js` 里的事件源换成 WebSocket，就是真实接入。

```
live-backend-console/
├── index.html   结构
├── styles.css   材质、版式、动效（浅色 / 深色双主题）
├── app.js       事件模拟 + 管线演算 + 舞台渲染 + 交互
├── architecture.html  架构图（seecode 生成，交互式，可点节点看细节）
└── assets/
    ├── dance.mp4   舞段 1 · 热舞（带 BGM，10s 无缝循环）
    ├── dance-b.mp4 舞段 2 · 科目三（带 BGM，10s 无缝循环）
    ├── dance-c.mp4 舞段 3 · 宁聂离别（荷塘古装，带 BGM，10s 无缝循环）
    └── logo.png    应用图标
```

打开方式：

```sh
cd /Users/longjianwei/Desktop/ai-agent/live-backend-console
python3 -m http.server 8765 --bind 127.0.0.1
# 浏览器打开 http://127.0.0.1:8765/
```

---

## 一、后端设计

### 1.1 要解决的问题

插件当前在小程序端直接订阅 `live_comment` / `live_like` / `live_gift` 自己做去重、计数和特效触发。
问题很具体：

- 计数逻辑在小程序里，**换个端（视频号、快手）就得重写一遍**
- 去重窗口、门槛参数写死在代码里，**主播改不了**
- 特效触发的历史没有留存，**播完就没了，无法复盘**
- 没有统一的地方看"现在有多少事件在飞"

后端要做的就是把这一层**收进服务端**，小程序退化成纯渲染终端。

### 1.2 分层

```
小程序舞台  ──WebSocket 下发指令──▶  下发网关
     ▲                                  │
     │                                  ▼
  编排队列  ◀── 聚合层 ◀── 去重层 ◀── 接入层 ◀── 直播平台事件流
                                        │
                                        ▼
                                    事件总线 ──▶ 分析落库
```

| 模块 | 职责 | 关键设计 |
|---|---|---|
| 接入层 `ingest` | 订阅直播事件，转成统一 `Event` 写入总线 | 多平台适配器；单条失败不影响整体；带重试与幂等 |
| 去重层 `dedupe` | 按 `msg_id` 环形去重 | 窗口 10000 条（对齐插件现行规则）；命中即丢弃并计数 |
| 聚合层 `aggregate` | 点赞计数、门槛判定、同类同源合并 | 阈值触发后**余数回填**，不丢计数 |
| 编排队列 `orchestrate` | 效果排队 | 进行中不打断；同类同源相邻合并；超上限丢最旧 |
| 下发网关 `dispatch` | 广播指令到小程序 | 指令带 `seq` + `idempotency_key`；重连按 `seq` 补发 |
| 分析 `analytics` | 事件、触发记录落库 | 只存关键字段，按天分表，冷数据下沉 |

### 1.3 数据模型（要点）

```sql
-- 原始事件（按天分区）
CREATE TABLE live_event (
  id           BIGSERIAL PRIMARY KEY,
  room_id      VARCHAR(32)  NOT NULL,
  msg_id       VARCHAR(64)  NOT NULL,   -- 去重键
  type         VARCHAR(16)  NOT NULL,   -- comment | like | gift
  user_id      VARCHAR(64),
  src          VARCHAR(16)  NOT NULL,   -- douyin | channels | kuaishou
  content      TEXT,
  count        INT,
  gift_name    VARCHAR(64),
  created_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
  UNIQUE (room_id, src, msg_id)         -- 数据库层兜底去重
);

-- 房间配置（主播可改，网关下发）
CREATE TABLE room_config (
  room_id            VARCHAR(32) PRIMARY KEY,
  like_threshold     INT  NOT NULL DEFAULT 30,   -- 点赞触发门槛
  effect_duration_s  INT  NOT NULL DEFAULT 8,    -- 单次演出时长
  queue_limit        INT  NOT NULL DEFAULT 8,    -- 队列上限
  merge_same_source  BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 触发记录（复盘用）
CREATE TABLE effect_trigger (
  id           BIGSERIAL PRIMARY KEY,
  room_id      VARCHAR(32) NOT NULL,
  effect_type  VARCHAR(16) NOT NULL,   -- dance | highlight | funny
  payload      JSONB,
  seq          BIGINT NOT NULL,        -- 下发序号，小程序按此续传
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 1.4 API 契约

| 方法 | 路径 | 说明 |
|---|---|---|
| `GET` | `/api/rooms/{roomId}/config` | 读取房间配置 |
| `PATCH` | `/api/rooms/{roomId}/config` | 修改配置（校验门槛/时长/队列范围） |
| `GET` | `/api/rooms/{roomId}/events` | 事件流分页查询（复盘） |
| `GET` | `/api/rooms/{roomId}/triggers` | 触发记录查询 |
| `GET` | `/api/rooms/{roomId}/metrics` | 指标聚合（吞吐/去重率/队列深度/P95） |
| `POST` | `/api/rooms/{roomId}/effects` | 手动触发一个效果（控制台"试播"按钮） |
| `WS` | `/ws/rooms/{roomId}` | 双向：下行推指令，上行报 ACK |

**下发指令格式**

```json
{
  "seq": 10428,
  "idempotency_key": "R-20481:dance:1734520123",
  "type": "effect",
  "effect": { "type": "dance", "times": 2, "duration_s": 8 },
  "ts": 1734520123456
}
```

小程序收到后回 ACK（携带 `seq`）；网关保留最近 N 条指令，小程序重连时带 `last_seq` 拉补。

### 1.5 幂等与一致性

- **去重双保险**：内存环形窗口（快）+ 数据库唯一索引（准），后者兜底跨实例场景
- **指令幂等**：`idempotency_key` 让重发不会导致特效播两次
- **配置版本**：`room_config.updated_at` 作为版本号，小程序握手时上报本地版本，落后则拉全量

### 1.6 部署形态（与 `douyin-live-official` 对齐）

抖音云托管 + Docker，容器内：

- 接入层与编排层同进程（模块化单体），Redis 承担总线与去重窗口，PostgreSQL 存事件与配置
- 出口带宽是主要成本项（视频号/快手事件量大），建议按房间分片连接
- 日志全部重定向到 stdout，交给平台采集

---

## 二、演示页

### 2.1 页面里能干什么

| 区域 | 对应后端模块 |
|---|---|
| 处理管线（六个节点 + 深度数字） | 接入 → 去重 → 聚合 → 编排 → 下发 → 舞台 |
| 实时事件流 | 接入层落库前的实时流 |
| 舞台与编排队列 | 编排队列 + 下发网关，Canvas 模拟小程序渲染 |
| 服务端指标 | 吞吐、去重率、队列深度、下发延迟 P95 |
| 配置下发 | `PATCH /api/rooms/{roomId}/config` |
| 原始事件日志 | `live_event` 表的报文形态 |

顶部两个按钮：**暂停事件流**（停掉事件源）、**注入一次礼物洪峰**（压测队列裁剪与合并策略）。

### 2.2 舞台与交互

舞台是**双舞段轮播**，两段视频都由 AI 生成、自带 BGM、无缝循环：

| 舞段 | 内容 | 快捷键 |
|---|---|---|
| 1 | 暖光直播间热舞 | `1` |
| 2 | 霓虹灯下的比基尼科目三 | `2` |

- 默认**轮播**：每触发一次舞蹈效果就切到另一段
- 舞台下方是**指令 + 消息输入框**：
  - 输入 `1` / `2` / `3`（或"舞段2""切3"）→ 切换到对应舞段，舞台上有横幅提示
  - 输入 `轮播` → 回到自动轮播
  - 输入其它内容 → 当作一条真实观众评论送进管线（内容含「整活」会触发搞笑动作）
- 输入的**内容会以弹幕形式打在舞台画面上**，同时出现在事件流与原始日志里
- 键盘 `1` / `2` / `3` 效果同输入框；再按一次同一个键回到轮播
- 非当前舞段自动暂停，避免两段 BGM 叠音
- 左下角的 Canvas 机器人是插件里的虚拟形象（缩到角落，不挡舞者）
- 浏览器策略：首屏静音，**用户第一次点击后自动开声**；未开声时右下角有"点击开启声音"提示

### 2.3 外观

工具栏右侧 `自动 / 浅色 / 深色` 三档：

- **自动** 跟随系统 `prefers-color-scheme`，系统切换时实时跟随
- 选择写入 `localStorage`，`<head>` 里有内联脚本在首屏渲染前定好主题，不会闪白
- 深色用的是 Apple 深色系统色（`#0A84FF` / `#30D158` / `rgba(235,235,245,…)` 等）

### 2.4 动效词汇对照

按 `frontend-motion` 的命名实现：

| 效果 | 位置 |
|---|---|
| 按行显现 | 首屏标题两行依次升起 |
| 交错出现 | 首屏按钮，间隔 0.07s |
| 模糊显现 | 首屏眉标与导语，从模糊对焦 |
| 打字机 | 管线区状态行 |
| 乱码解码 | 四个指标数值更新时的数字翻滚 |
| 边缘流光 | 指标卡顶部转光边框 |
| 聚光 | 三个面板内跟随指针的光 |
| 悬停上浮 | 面板与管线节点 |
| 3D 倾斜 | 六张管线卡片各自跟随指针，rotateX ±18° / rotateY ±22°，弹簧回弹 |
| 边缘流光 | 舞台卡片外圈旋转的青→琥珀流光，6s 一圈 |
| 跟着滚动走 | 顶部滚动进度条 |
| 跑马灯 | 管线下方"最近触发"滚动条 |
| 滚动触发 | 面板进入视口才播入场（模糊与缩放同时进场，不是单纯淡入） |

交互按 `apple-design` 的规范：

- 指针按下即反馈（`:active` 立刻缩放），不是等 click 结束
- 倾斜/聚光用**临界阻尼弹簧**逐帧积分，始终从当前值出发，可以随时打断
- 半透明材质 `backdrop-filter`，内容在其下滚动；亮材质不叠亮材质
- 大标题负字距、小标签正字距，正文不用字距
- `prefers-reduced-motion: reduce` 时全部动效换成淡入，位置不再移动
- `prefers-reduced-transparency: reduce` 时材质退回实色
- **没有磁吸**：磁吸不是 Apple 的交互模式，而且会把按钮推出卡片边界，已移除，只保留按压缩放

### 2.3 调试

```js
// 控制台里能直接看内部状态
__demo.state   // 队列、去重集合、计数器、延迟样本
__demo.config  // 当前配置
```
