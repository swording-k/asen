# Asen 艾志恒生平档案网站 — 架构设计文档 (`ARCHITECTURE.md`)

> **文档定位**：本文档依据 [WORK_ORDER.md](./WORK_ORDER.md) 编制，仅定义前端架构、视觉系统、数据契约、组件边界、交互协议与施工清单，**不包含完整实现代码**，供下游批量代码生成模型直接按契约实现 `index.html` 与 `README.md`。

---

## 0. 架构总览与核心约束

### 0.1 技术定位
- **交付形态**：GitHub Pages 零构建静态站点，主站为**单文件 `index.html`**（内嵌 CSS 与原生 ES6+ JS），辅以说明文档 `README.md`。
- **零外部运行时依赖**：不引入任何外部 CSS/JS CDN、不外链图片、不盗用封面或摄影素材、不强依赖可能阻塞中国大陆访问的第三方字体 CDN。
- **渲染策略（静态首屏 + 数据驱动渲染）**：
  - 顶部导航、Hero 首屏、四大板块骨架、页脚版权声明采用**静态语义化 HTML**，确保首屏零阻塞渲染（Instant FCP）与 `<noscript>` 降级可读。
  - 时间线节点、专辑年表、阿菲开荒六集、外链卡片、年代快跳标尺由内嵌的单一数据源 `APP_DATA` 经轻量原生 JS 渲染，避免重复维护导致的日期、链接或跨板块联动不一致。
- **叙事主线**：围绕「**从咸丰小镇到雨后醒来**」的时空纵深，将 1996–2026 年 11 个核实年代划分为四大情绪篇章，以**雨后山城暗调编辑风（Editorial Monograph / Vinyl Liner Notes）**统一全站视觉。

### 0.2 不可违背的红线（Hard Constraints）
1. **绝对零外链图片**：禁止任何 `<img src="http...">`、CSS `url(http...)` 或盗用艺人/专辑图片；所有视觉表现均通过 **CSS 多层渐变、排版构图、细线几何与极轻量内联 SVG 图标**完成。
2. **绝对禁止编造事实**：所有年份、日期、作品名、事件描述、来源标注（如「公开资料说法」「本人访谈自述」）及 5 个精确外链 URL 必须严格受限于 [WORK_ORDER.md](./WORK_ORDER.md)，禁止杜撰专辑曲目单、未证实的精确发售日或 B 站 BV 号。
3. **全端响应与无障碍**：完整适配 `375px` 移动端至 `1440px+` 宽屏桌面端，无横向滚动条；支持键盘导航与 `prefers-reduced-motion` 减动效模式。

---

## 1. 页面结构（Information Architecture & Layout）

### 1.1 站点信息层级与锚点规划

全站采用**单页纵向长卷 + 粘性导航/年代标尺**结构，包含 7 个主体语义区块与 1 个详情弹层：

| 顺序 | 语义标签 | DOM ID | 板块名称 | 核心承载内容 | 渲染方式 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `<header>` / `<nav>` | `#site-nav` | 顶部吸顶导航 | 品牌印记（`ASEN / 1996–2026`）、4 板块锚点、顶部阅读进度细线 | 静态 HTML + JS 状态同步 |
| 2 | `<section>` | `#hero` | 顶部 Hero 序幕 | 主标题「Asen 艾志恒，从咸丰小镇到雨后醒来」、雨后意象纯 CSS 氛围层、人物档案摘要条（出生/籍贯/厂牌/艺名来源/小镇叙事）、首屏行动锚点 | 静态 HTML |
| 3 | `<section>` | `#timeline` | **板块一：生平时间线** | 筛选控制条（全部/作品/厂牌与生平/舞台巡演）、4 篇章导引、1996–2026 竖轴时间线（年代大字 + 普通事件卡 + 突出专辑节点卡）+ 粘性年代快跳标尺 | 容器静态 + `APP_DATA` 渲染 |
| 4 | `<section>` | `#discography` | **板块二：专辑年表** | 作品分类筛选（全部/正式专辑/小镇三部曲/Mixtape 与合作）、纯 CSS 概念唱片封面网格、三部曲脉络标识、点击展开详情弹窗并与时间线双向联动 | 容器静态 + `APP_DATA` 渲染 |
| 5 | `<section>` | `#afee-series` | **板块三：阿菲开荒六集** | B 站「阿菲是Afee · 人物开荒」6 集专题卡（标注时间跨度、核心篇章、直达/搜索标识），支持外链跳转与站内定位对应时间线年份 | 容器静态 + `APP_DATA` 渲染 |
| 6 | `<section>` | `#links` | **板块四：采访与链接** | 分组展示「音乐主页」（QQ音乐、Apple Music）与「深度访谈与报道」（果酱音乐专访、界面新闻），标注来源域名与关联年代 | 容器静态 + `APP_DATA` 渲染 |
| 7 | `<footer>` | `#site-footer` | 声明页脚 | 粉丝非商用声明、资料来源归属（阿菲是Afee人物开荒系列及公开报道）、版权及侵权删除提示、返回顶部触发器 | 静态 HTML |
| — | `<dialog>` | `#album-dialog` | 专辑详情弹层 | 放大版纯 CSS 概念封面、发售日期/年份、核心看点、来源注记、关联阿菲集数、一键跳转对应时间线年份 | 原生 `<dialog>` 动态填充 |

### 1.2 桌面端与移动端空间线框图

#### 桌面端（`>= 1024px`，主内容容器 `max-width: 1120px`）
```text
+------------------------------------------------------------------------------+
| [2px 雨后渐变进度条]                                                          |
| ASEN · 艾志恒档案            时间线   专辑年表   阿菲六集   采访与链接        |
+------------------------------------------------------------------------------+
|  HERO（min-height: 76vh，雨后云雾径向光晕 + 极淡雨丝纹理）                    |
|  [ 湖北恩施咸丰 · DIGI GHETTO · 小镇叙事档案 ]                                |
|  Asen 艾志恒                                                                  |
|  从咸丰小镇到雨后醒来                                                         |
|  ──────────────────────────────────────────────────────────────────────────  |
|  1996-08-03 生于湖北咸丰 | DIGI GHETTO | 艺名源于 Asian Energy（公开资料说法）|
|  [ ↓ 进入时间线 ]  [ 查看专辑年表 ]                                           |
+------------------------------------------------------------------------------+
|  SECTION 01 · 生平时间线 (1996–2026)                           [右侧粘性标尺] |
|  筛选: (全部) (专辑与作品) (人物与厂牌) (舞台与巡演)              · 1996      |
|                                                                   · 2016      |
|  +--------------+   |   +------------------------------------+    · 2018      |
|  |   2022       |  (O)==| ★ [核心专辑节点] 《NESA》          |    · 2019      |
|  | 镜像与自省    |   |   |  [CSS镜像封面]  2022-11-05         |   ● 2020      |
|  | 阿菲 · 第四集 |   |   |  Asen反写，镜子审视 · [专辑年表→]  |   ● 2021      |
|  +--------------+   |   +------------------------------------+   ◎ 2022 <--  |
|                     |   +------------------------------------+    · 2023      |
|                     o---| 厂牌合辑《地基街头》(1月7日) / 土黑娃|   ● 2024      |
|                     |   +------------------------------------+   ● 2025      |
|                     |   (竖轴延伸至 2026)                          · 2026      |
+------------------------------------------------------------------------------+
|  SECTION 02 · 专辑年表 (筛选: 全部 / 正式专辑 / 小镇三部曲 / Mixtape与合作)   |
|  +------------------+  +------------------+  +------------------+            |
|  | [1:1 CSS 封面]   |  | [1:1 CSS 封面]   |  | [1:1 CSS 封面]   |  (3列网格)  |
|  | Small Town Kid   |  | Small Town Legend|  | NESA             |            |
|  | 2020 · 三部曲 I  |  | 2021 · 三部曲 II |  | 2022-11-05       |            |
|  +------------------+  +------------------+  +------------------+            |
+------------------------------------------------------------------------------+
|  SECTION 03 · 阿菲是Afee 人物开荒系列（B站六集，3×2 卡片矩阵）                |
|  [EP.01 2016-2019] [EP.02 2019-2021] [EP.03 2021]                            |
|  [EP.04 2022 ★直达] [EP.05 2023-2024] [EP.06 2024-2026]                      |
+------------------------------------------------------------------------------+
|  SECTION 04 · 采访与链接（2 列分组：流媒体音乐页 / 媒体深度访谈）              |
+------------------------------------------------------------------------------+
|  FOOTER · 粉丝非商用声明 / 资料来源 / 版权归属与侵权删除说明                   |
+------------------------------------------------------------------------------+
```

#### 移动端（`< 768px`，容器边距 `16px`）
```text
+----------------------------------+
| [2px 进度条]                      |
| ASEN   时间线 专辑 六集 外链      |  <- 单行紧凑吸顶，无需汉堡折叠
+----------------------------------+
| HERO（紧凑纵排，档案条2×2网格）   |
+----------------------------------+
| [粘性横向滑动年代条: 1996 2016…] |  <- 进入时间线板块自动显现
| [横向可滑筛选胶囊]                |
|                                  |
| | 2022  镜像与自省               |  <- 竖轴左置(距左14px)，年代大字置顶
| O─────────────────────────────   |
| | [★ 专辑卡片：顶部横向CSS封面   |
| |    + 下方元数据与操作按钮]     |
| |                                |
| o [普通事件卡片]                  |
+----------------------------------+
| 专辑年表（1列全宽 或 2列小屏适配）|
| 阿菲六集（1列，点击热区 >= 48px） |
| 采访与链接（1列分层卡片）         |
| FOOTER                           |
+----------------------------------+
```

### 1.3 响应式断点体系

| 断点名 | 媒体查询条件 | 布局行为变化 |
| :--- | :--- | :--- |
| `xs / mobile` | `< 640px` | 单列流；时间线竖轴贴左（`14px`）；年代大字位于卡片组上方；专辑/阿菲/外链均为 1 列；年代标尺改为顶部横向滚动条。 |
| `sm / phablet` | `640px – 767px` | 专辑年表与阿菲系列切换为 2 列；时间线保持左轴流式排版。 |
| `md / tablet` | `768px – 1023px` | 时间线启用双栏非对称布局（左侧年代栏 `168px` + 中间竖轴 + 右侧卡片流）；外链区切 2 列。 |
| `lg / desktop` | `1024px – 1279px` | 时间线左侧年代栏加宽至 `230px`；专辑年表与阿菲系列切换 3 列网格；专辑节点卡内部采用左封面右文双栏结构。 |
| `xl / wide` | `>= 1280px` | 启用右侧固定粘性年代标尺（`#year-rail`），主内容 `max-width: 1120px` 居中留出呼吸感。 |

---

## 2. 视觉系统（Visual Design System）

### 2.1 美学意象：「雨后山城 · 暗调档案」
- **色彩情绪演变**：
  - **基底**：潮湿的恩施青石板与夜雨柏油（深炭蓝黑，避免纯 `#000000` 带来的刺眼对比）。
  - **雾气与微光**：雨后未散的冷青灰雾气（Mist Cyan）作为理性/时间轴/醒来意象；小镇昏黄路灯与舞台聚光灯的暖琥珀金（Town Amber）作为专辑节点与高光强调色。
  - **质感层次**：利用极微弱的 1px 玻璃高光描边（`rgba(255,255,255,0.08)`）、冷暖双径向环境光晕与微米级噪声纹理，营造实体黑胶唱片手册（Liner Notes）的高级静谧感。

### 2.2 设计令牌（CSS Custom Properties 契约）

下游代码模型应在 `:root` 中严格定义以下语义化令牌：

```css
:root {
  /* 1. 表面与背景层级（雨夜石板阶梯） */
  --bg-canvas:        #080B0F;   /* 主画布：深雨夜 */
  --bg-surface:       #0F141B;   /* 一级卡片表面：潮湿青石 */
  --bg-surface-elev:  #151C26;   /* 悬浮/专辑高亮表面 */
  --bg-glass:         rgba(15, 20, 27, 0.78); /* 吸顶导航/弹窗玻璃态 */

  /* 2. 文字层级（保证 >= 4.5:1 WCAG AA 对比度） */
  --text-primary:     #EDF1F5;   /* 主标题与核心正文 */
  --text-secondary:   #9BA8B8;   /* 摘要、描述、次级元数据 */
  --text-muted:       #667486;   /* 来源标注、辅助标签、年代底纹 */

  /* 3. 主题色与意象强调色 */
  --accent-rain:      #6FA8BD;   /* 雨后青蓝：时间轴主线、醒来意象、链接悬停 */
  --accent-rain-soft: rgba(111, 168, 189, 0.14);
  --accent-amber:     #D6A568;   /* 小镇暖灯金：核心专辑节点、三部曲徽章、高亮聚焦 */
  --accent-amber-soft:rgba(214, 165, 104, 0.14);
  --accent-silver:    #C7D2DF;   /* NESA 镜像冷银 */

  /* 4. 篇章语义色（供 4 个叙事阶段微调光晕与标签） */
  --era-origins:      #8C9AA8;   /* 1996-2019 山雾启程 */
  --era-smalltown:    #C79A63;   /* 2020-2021 小镇立传 */
  --era-mirror:       #A9B7C9;   /* 2022-2024 镜像与出走 */
  --era-afterrain:    #6CB4C8;   /* 2025-2026 雨后醒来 */

  /* 5. 边框与分割线 */
  --border-subtle:    rgba(237, 241, 245, 0.08);
  --border-strong:    rgba(237, 241, 245, 0.16);
  --border-album:     rgba(214, 165, 104, 0.38);

  /* 6. 字体栈（零外部依赖、中文屏显优先、等宽数字对齐） */
  --font-sans:  "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif;
  --font-serif: "Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", "STSong", Georgia, serif;
  --font-mono:  "SF Mono", "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace;

  /* 7. 圆角、阴影与动效曲线 */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --shadow-card: 0 12px 32px rgba(0, 0, 0, 0.36);
  --shadow-album: 0 16px 44px rgba(0, 0, 0, 0.52), 0 0 0 1px var(--border-album);
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 180ms;
  --dur-mid:  380ms;
  --dur-slow: 680ms;
}
```

### 2.3 排版比例体系（Typography Scale）

| 角色 | 字体族 | 响应式字号 (`clamp`) | 字重 / 字距 / 行高 | 视觉特征 |
| :--- | :--- | :--- | :--- | :--- |
| Hero 主标题 | `--font-serif`（中文优雅刊物感）+ 英文 `Asen` 混排 | `clamp(2.4rem, 6.5vw, 4.75rem)` | `700` / `-0.02em` / `1.12` | 顶部柔光渐变文字填充，沉稳大气 |
| Hero 副题（从咸丰小镇到雨后醒来） | `--font-serif` | `clamp(1.15rem, 2.4vw, 1.75rem)` | `400` / `0.08em` / `1.5` | 拉宽中文字距，呈现电影片头质感 |
| **时间线年代大字** | `--font-mono` 或无衬线几何宽体 | `clamp(3.2rem, 7vw, 5.75rem)` | `800` / `-0.04em` / `0.95` | `font-variant-numeric: tabular-nums`；由上至下半透明渐变遮罩；激活时转为高亮度冷青/暖金 |
| 板块标题 (`h2`) | `--font-serif` | `clamp(1.5rem, 3vw, 2.25rem)` | `600` / `0.04em` / `1.25` | 配上方极小等宽编号（如 `01 / CHRONICLE`） |
| 专辑节点主标题 | `--font-sans` | `clamp(1.15rem, 1.8vw, 1.45rem)` | `700` / `0.01em` / `1.3` | 突出于普通事件卡标题 |
| 正文与事件摘要 | `--font-sans` | `0.9375rem` – `1rem` | `400` / `0.01em` / `1.72` | 中文长文本行宽控制在 `60ch` 内，阅读舒展 |
| 标签/日期/来源注记 | `--font-mono` + `--font-sans` | `0.75rem` – `0.8125rem` | `500` / `0.04em` / `1.4` | 胶囊标签与等宽日期并置 |

### 2.4 纯 CSS 氛围与「概念唱片封面」视觉规范（零图片核心设计）

1. **全站雨后氛围层（`.bg-atmosphere`）**：
   - `position: fixed; inset: 0; pointer-events: none; z-index: -1`。
   - **层 A（山雾天光）**：顶部右侧微弱雨后青蓝径向光晕（`rgba(111,168,189,0.12)`）+ 中段偏左小镇暖灯微光（`rgba(214,165,104,0.06)`）。
   - **层 B（极细斜雨纹）**：`repeating-linear-gradient(108deg, transparent 0 38px, rgba(255,255,255,0.018) 38px 39px)`，仅在 Hero 区域与页面顶层极淡显现，不干扰正文对比度。
   - **层 C（纸面/胶片颗粒）**：可选极简内联 SVG `<filter id="noise">` 或纯 CSS 径向点阵（opacity <= 0.03），绝不使用外部纹理图。

2. **时间线竖轴视觉层级（Vertical Spine & Nodes）**：
   - **竖轴本体**：`2px` 宽垂直渐变线，首尾淡出（`transparent -> rgba(111,168,189,0.45) -> rgba(214,165,104,0.5) -> rgba(111,168,189,0.55) -> transparent`）。
   - **普通年份节点**：`10px` 实心青灰圆点 + `3px` 深色外环切割竖轴。
   - **专辑里程碑节点（突出设计）**：`16px` 暖琥珀金双环信标（外圈半透明光晕脉动，静止时为柔和光环）；关联的**专辑事件卡片**采用独立高亮样式：
     - 左侧 `3px` 暖琥珀/篇章渐变强调边；
     - 卡片内部内嵌 `88px × 88px`（移动端顶部横幅或 `68px` 方块）**迷你纯 CSS 概念封面**；
     - 顶部展示 `CORE ALBUM / 核心专辑` 或 `小镇三部曲 · 收官` 金属感微标。

3. **纯 CSS 概念唱片封面系统（`.album-sleeve`，1:1 正方形）**：
   每张专辑/企划均通过 CSS 类名组合渲染独一无二的抽象视觉构图（附带极淡黑胶唱片边缘折痕与左上角微光）：

| 作品 | `coverTheme` 类名 | 纯 CSS 渐变与排版意象设计 |
| :--- | :--- | :--- |
| 《$UAWER MINI TAPE》(2018) | `sleeve-suawer` | 暗灰紫与雾炭斜切条纹 + 等宽地下磁带编号感（`TAPE / 18`） |
| 《Nesa Tape》(2019) | `sleeve-nesatape` | 雾蓝黑渐变 + 顶部细线框与低饱和银灰字排（`MIXTAPE 01`） |
| 《Small Town Kid》(2020) | `sleeve-stk` | 傍晚小镇青灰天际过渡到昏黄地平线 + 居中极简对称弧线（呼应 `Butterflies` 意象）+ `TRILOGY I` 印章 |
| 《Small Town Legend》(2021) | `sleeve-stl` | 夜雨街头深琥珀与冷铁灰对角光束 + 粗体衬线标题压底 + `TRILOGY II` 印章 |
| 《地基街头》(2022) | `sleeve-digighetto` | 硬朗混凝土地基深灰网格（`repeating-linear-gradient`）+ 高对比白字厂牌合辑标示 |
| 《NESA》(2022-11-05) | `sleeve-nesa` | **核心镜像构图**：极简黑银纵轴分割，背景置超大 `ASEN` 水平翻转镜像水印（`transform: scaleX(-1); opacity: 0.14`），前景居中 `NESA`，直观演绎「Asen 反写，镜子审视」 |
| 《DBD / Dog Bite Dog》(2023) | `sleeve-dbd` | 暗红炭黑撞色斜切光带 + 锐利等宽双人合作排版 |
| 《Life After Small Town》(2024-06-19) | `sleeve-last` | 午夜深蓝地平线向远方暖金城市光带延展 + `TRILOGY FINALE` 终章标注 |
| 《在雨后醒来》(2025-10-15) | `sleeve-afterrain` | 深雨云靛蓝自下而上破晓为清透青金晨曦光晕 + 中心同心微光涟漪（雨滴与醒来意象） |

---

## 3. 时间线与全站数据结构（Data Schema & Fact Ledger）

所有动态内容统一收口至单一常量对象 `APP_DATA`，杜绝多处硬编码。

### 3.1 实体关系图（Data Relationships）

```mermaid
erDiagram
    ERA ||--o{ TIMELINE_YEAR : "groups"
    TIMELINE_YEAR ||--|{ TIMELINE_EVENT : "contains"
    TIMELINE_EVENT }o--o| RELEASE : "highlights (albumRefId)"
    TIMELINE_EVENT }o--o| EXTERNAL_LINK : "cites (linkRefId)"
    AFEE_EPISODE }o--|{ TIMELINE_YEAR : "covers (linkedYears)"
    RELEASE }o--o| AFEE_EPISODE : "discussedIn (afeeEpId)"
```

### 3.2 TypeScript 风格数据契约（Schema Specification）

> 以下仅定义接口契约与枚举值，供代码模型按规范构造 JS 字面量 `const APP_DATA = { ... }`。

```ts
interface AppData {
  profile: ArtistProfile;
  eras: EraDef[];
  timeline: TimelineYear[];     // 严格按年代升序：1996 .. 2026（共 11 个年份节点）
  discography: ReleaseItem[];   // 共 9 张核心专辑/Mixtape/合辑
  afeeSeries: AfeeEpisode[];    // 严格 6 集
  externalLinks: ExternalLink[];// 严格 4 条核实外链
  footer: FooterMeta;
}

interface ArtistProfile {
  stageName: "Asen";
  chineseName: "艾志恒";
  heroTitle: "Asen 艾志恒";
  heroSubtitle: "从咸丰小镇到雨后醒来";
  birthDate: "1996-08-03";
  birthPlace: "湖北恩施咸丰";
  collective: "DIGI GHETTO";
  nameOrigin: {
    text: "Asen 源于 Asian Energy";
    sourceNote: "公开资料说法";
  };
  coreMotif: "小镇叙事核心";
}

type EraId = "origins" | "small-town" | "mirror-beyond" | "after-rain";
type EventCategory = "album" | "release" | "bio" | "collective" | "stage" | "media";

interface EraDef {
  id: EraId;
  code: string;         // "I" | "II" | "III" | "IV"
  title: string;        // 如 "山雾启程"、"小镇立传"、"镜像与出走"、"雨后醒来"
  yearRange: string;    // "1996–2019" 等
  accentVar: string;    // 对应 CSS 变量名
}

interface TimelineYear {
  year: number;                  // 1996, 2016, 2018..2026
  anchorId: string;              // "year-1996" .. "year-2026"
  eraId: EraId;
  chapterLabel: string;          // 年份短标题（4–8 字）
  hasAlbumMilestone: boolean;    // true 时竖轴节点升级为暖金双环信标
  afeeEpisodeIds: string[];      // 关联阿菲集数，如 ["ep-04"]
  events: TimelineEvent[];
}

interface TimelineEvent {
  id: string;                    // 唯一 ID，如 "ev-2022-nesa"
  category: EventCategory;       // 用于筛选：album/release 归「作品」，bio/collective 归「人物与厂牌」，stage/media 归「舞台与媒体」
  isAlbumHighlight: boolean;     // true 时渲染为突出专辑大卡（带迷你 CSS 封面 + 联动按钮）
  dateLabel?: string;            // 仅在核实资料有精确日期时填写，如 "2022-11-05"、"1月7日"
  title: string;                 // 事件/作品名
  summary: string;               // 忠于工单的核实描述
  tags: string[];                // 1–3 个简短标签，如 ["小镇三部曲", "收官"]
  sourceNote?: string;           // 显式来源标注，如 "本人访谈自述"、"公开资料说法"
  albumRefId?: string;           // 指向 ReleaseItem.id，用于双向联动
  linkRefId?: string;            // 指向 ExternalLink.id（如 2020 果酱音乐专访）
}

interface ReleaseItem {
  id: string;                    // 如 "rel-stk", "rel-nesa", "rel-afterrain"
  title: string;                 // 作品正式名称
  subtitle?: string;             // 如 "Butterflies" / "Dog Bite Dog" / "小镇三部曲收官"
  year: number;                  // 发行年份，关联 #year-XXXX
  releaseDate?: string;          // 核实精确日期："2022-01-07" | "2022-11-05" | "2024-06-19" | "2025-10-15"
  kind: "studio_album" | "mixtape" | "collab";
  trilogyStep?: 1 | 2 | 3;       // 仅 Small Town Kid(1)、Small Town Legend(2)、Life After Small Town(3)
  highlights: string[];          // 核实要点列表（严禁杜撰曲目）
  coverTheme: string;            // 对应 §2.4 表格中的 CSS 封面类名
  coverBadge: string;            // 封面角标文字，如 "TRILOGY I"、"MIRROR"、"2025 年度专辑"
  afeeEpId?: string;             // 关联阿菲集数
}

interface AfeeEpisode {
  id: string;                    // "ep-01" .. "ep-06"
  indexLabel: string;            // "第一集" .. "第六集"
  period: string;                // "2016-2019" 等（严格对齐工单）
  focusNote?: string;            // 如 "DBD & L.A.S.T"、"在雨后醒来"
  linkedYears: number[];         // 点击「定位时间线」跳转至首个年份并高亮区间
  url: string;                   // 第4集为精确 BV 链接，其余 5 集为 B 站搜索链接
  linkKind: "direct" | "search"; // 控制按钮文案："直达 B 站视频" vs "B 站搜索观看"
}

interface ExternalLink {
  id: string;                    // "link-qqmusic" | "link-apple" | "link-jammyfm" | "link-jiemian"
  group: "music" | "interview";
  title: string;
  platform: string;
  url: string;
  description: string;
  relatedYear?: number;          // 如果酱音乐专访关联 2020
}

interface FooterMeta {
  disclaimer: "粉丝非商用站";
  sources: "资料来源阿菲是Afee人物开荒系列及公开报道";
  copyright: "图片/文字版权归原作者，如有侵权联系删除";
}
```

> **时间线筛选键映射契约**：`all` → 全部；`works` → `["album", "release"]`；`bio` → `["bio", "collective"]`；`stage` → `["stage", "media"]`。

### 3.3 核实事实基准表（Canonical Fact Ledger）

代码模型填充 `APP_DATA` 时**必须逐条对齐下表，不得删减或擅自扩编未核实信息**：

1. **四大篇章与 11 个年代映射**：
   - **篇章 I · 山雾启程 (`origins`)**：
     - `1996`：湖北咸丰出生（`1996-08-03`），高中开始写词，大学开始录歌发网络（`sourceNote: "本人访谈自述"`）
     - `2016`：与李佳隆在重庆做音乐，厂牌 WAVE MUZIK；参加《中国新歌声》（关联 `ep-01`）
     - `2018`：加入出人头地 OTTNO；发布《$UAWER MINI TAPE》（关联 `ep-01`）
     - `2019`：发布第一张 Mixtape《Nesa Tape》；单曲/作品《ON MY WAY》（关联 `ep-01`, `ep-02`）
   - **篇章 II · 小镇立传 (`small-town`)**：
     - `2020`：**[专辑高亮]** 专辑《Small Town Kid》（含代表作标注 `Butterflies`，小镇三部曲 I）；参加《中国新说唱2020》止步 60 秒；果酱音乐专访（关联外链 `link-jammyfm`、`ep-02`）
     - `2021`：**[专辑高亮]** 专辑《Small Town Legend》（小镇三部曲 II）；与 THOME 合作《Yellow Beatles Freestyle》；加入 DIGI GHETTO 历程（关联 `ep-02`, `ep-03`）
   - **篇章 III · 镜像与出走 (`mirror-beyond`)**：
     - `2022`：厂牌合辑《地基街头》（`1月7日` / `2022-01-07`）；单曲《土黑娃》；**[专辑高亮]** 专辑《NESA》（`2022-11-05`，Asen 反写，镜子审视）（关联 `ep-04`）
     - `2023`：**[合作高亮]** 与马思唯合作《DBD》/《Dog Bite Dog》；《Last King Freestyle》（关联 `ep-05`）
     - `2024`：**[专辑高亮]** 专辑《Life After Small Town》（`2024-06-19`，小镇三部曲收官）；全球巡演（新加坡、马来西亚、澳大利亚、美国）（关联 `ep-05`, `ep-06`）
   - **篇章 IV · 雨后醒来 (`after-rain`)**：
     - `2025`：**[专辑高亮]** 专辑《在雨后醒来》（`2025-10-15`，网易云 2025 中文说唱年度专辑）；Complex TRUE STORY 回咸丰高乐山镇拍 MV；体育馆巡演（关联 `ep-06`）
     - `2026`：「醒在雨后来」巡回演唱会多站（关联 `ep-06`）

2. **阿菲是Afee 六集精确映射与 URL 契约**：
   - `ep-01` 第一集：`2016-2019`（关联年份 `[2016, 2018, 2019]`）→ `https://search.bilibili.com/all?keyword=人物开荒艾志恒Asen阿菲是Afee`（`linkKind: "search"`）
   - `ep-02` 第二集：`2019-2021`（关联年份 `[2019, 2020, 2021]`）→ `https://search.bilibili.com/all?keyword=人物开荒艾志恒Asen阿菲是Afee`（`linkKind: "search"`）
   - `ep-03` 第三集：`2021`（关联年份 `[2021]`）→ `https://search.bilibili.com/all?keyword=人物开荒艾志恒Asen阿菲是Afee`（`linkKind: "search"`）
   - `ep-04` 第四集：`2022`（关联年份 `[2022]`）→ `https://www.bilibili.com/video/BV1xmjD6cEQ7/`（`linkKind: "direct"`，附加「直达视频」徽标）
   - `ep-05` 第五集：`2023-2024` / 专题副题 `DBD & L.A.S.T`（关联年份 `[2023, 2024]`）→ `https://search.bilibili.com/all?keyword=人物开荒艾志恒Asen阿菲是Afee`（`linkKind: "search"`）
   - `ep-06` 第六集：`2024-2026` / 专题副题 `在雨后醒来`（关联年份 `[2024, 2025, 2026]`）→ `https://search.bilibili.com/all?keyword=人物开荒艾志恒Asen阿菲是Afee`（`linkKind: "search"`）
   - 注：搜索链接渲染到 `href` 时可使用 `encodeURI` 保障合法性，界面文案关键词保持原样。

3. **外链区 4 条精确 URL 契约**：
   - QQ音乐艺人页：`https://y.qq.com/n/ryqq_v2/singer/003x7xt63WSsSB`
   - Apple Music：`https://music.apple.com/gb/artist/asen/1636240804`
   - 果酱音乐专访：`https://www.jammyfm.com/p/236613.html`
   - 界面新闻：`https://www.jiemian.com/article/11340492.html`

---

## 4. 组件划分与单文件模块架构（Component Architecture）

尽管最终交付为单个 `index.html`，内部仍须保持严格的逻辑分层与职责隔离，杜绝全局状态污染。

### 4.1 逻辑组件树

```mermaid
flowchart TD
    App["App Shell (index.html)"]
    App --> TopNav["TopNav + ProgressBar (静态+滚动态)"]
    App --> Hero["HeroBanner + ProfileDossier (静态首屏)"]
    App --> TimelineSec["TimelineSection (#timeline)"]
    App --> DiscoSec["DiscographySection (#discography)"]
    App --> AfeeSec["AfeeSeriesSection (#afee-series)"]
    App --> LinksSec["LinksSection (#links)"]
    App --> Footer["AttributionFooter (静态声明)"]
    App --> Dialog["AlbumDetailDialog (原生 dialog)"]
    App --> BackTop["BackToTopButton"]

    TimelineSec --> FilterBar["TimelineFilterBar (分类+计数)"]
    TimelineSec --> YearRail["YearScrubberRail (桌面右侧/移动顶条)"]
    TimelineSec --> YearGroup["TimelineYearGroup × 11 (年代大字+竖轴节点)"]
    YearGroup --> EventCard["StandardEventCard (普通事件)"]
    YearGroup --> AlbumNodeCard["AlbumMilestoneCard (突出专辑节点+迷你CSS封面)"]

    DiscoSec --> DiscoFilter["DiscographyFilterBar (作品分类)"]
    DiscoSec --> ReleaseCard["ReleaseSleeveCard × 9 (1:1 CSS封面+元信息)"]

    AfeeSec --> EpisodeCard["AfeeEpisodeCard × 6 (B站外链+时间线定位)"]
    LinksSec --> LinkGroup["LinkCategoryGroup × 2 (音乐页/媒体访谈)"]
```

### 4.2 核心组件职责与接口定义

| 组件名 | 职责边界 | 输入 Props / 数据源 | 输出事件 / 交互钩子 |
| :--- | :--- | :--- | :--- |
| `TopNav` & `ProgressBar` | 吸顶磨砂导航、当前阅读板块高亮、顶部 `2px` 渐变阅读进度条 | `activeSectionId`, `scrollProgress (0..1)` | 锚点平滑滚动 |
| `HeroBanner` | 展示标题、副题、纯 CSS 雨后景深与艺人核心档案（含 `Asian Energy` 来源注记） | 静态 HTML（与 `APP_DATA.profile` 保持一致） | 点击 CTA 滚至 `#timeline` 或 `#discography` |
| `TimelineFilterBar` | 按「全部 / 专辑与作品 / 人物与厂牌 / 舞台与巡演」筛选时间线，并实时更新可见节点计数 | `activeFilter`, `visibleCount`, `totalCount` | `onFilterChange(filterKey)` |
| `YearScrubberRail` | 桌面端右侧粘性标尺 / 移动端横向年代胶囊条，标记当前可视年份与专辑高亮年份 | `timeline[]`, `activeYear`, `visibleYears` | `onJumpToYear(year)` |
| `TimelineYearGroup` | 渲染单个年份块：左侧超大年代数字 + 篇章小标 + 关联阿菲集徽章；中间竖轴圆点/暖金信标；右侧事件列表 | `TimelineYear`, `filteredEvents[]`, `isActive` | 触发子卡交互、接收脉冲高亮 |
| `AlbumMilestoneCard` | **突出专辑节点卡片**：双区排布（迷你纯 CSS 概念封面 + 发售日期/核心标签/摘要） | `TimelineEvent` + 关联 `ReleaseItem` | 点击「查看专辑详情」打开 `AlbumDetailDialog`；点击「前往年表」定位 `#discography` |
| `StandardEventCard` | 普通事件卡片（厂牌、综艺、单曲、巡演、访谈），简洁高可读；带可选来源注记或外链图标 | `TimelineEvent` + 可选 `ExternalLink` | 若有 `linkRefId` 提供直达外链按钮 |
| `ReleaseSleeveCard` | 专辑年表卡片：顶部 `1:1` 纯 CSS 概念封面（含专属视觉主题与角标）+ 下方标题/年份/三部曲标识/要点 | `ReleaseItem` | 点击卡片打开 `AlbumDetailDialog`；次按钮「定位 YYYY 年时间线」 |
| `AlbumDetailDialog` | 原生 `<dialog>` 详情浮层，呈现放大版 CSS 封面、完整核实要点、来源说明与站内/B站跳转 | `ReleaseItem` + 关联 `AfeeEpisode` | `Esc`/遮罩/关闭钮关闭并恢复触发按钮焦点 |
| `AfeeEpisodeCard` | 展示单集序号、时间跨度、专题副题、直达/搜索标识 | `AfeeEpisode` | 主动作新窗口打开 B 站；辅动作「看站内同期时间线」跳转并脉冲高亮对应年份 |
| `LinkCard` | 展示平台名、文章/主页标题、简述、外链箭头图标 | `ExternalLink` | `target="_blank" rel="noopener noreferrer"` 外链跳转 |

### 4.3 单文件 `index.html` 内部代码分区规范

为防止单文件退化为混乱代码，代码模型须严格按以下顺序组织 `<style>` 与 `<script>`：

- **`<style>` 七段式分区**：
  1. `/* 01. Design Tokens */`（`:root` 令牌）
  2. `/* 02. Reset, Base & Accessibility */`（盒模型、`focus-visible`、skip-link、`prefers-reduced-motion`）
  3. `/* 03. Atmosphere & Layout Primitives */`（雨后背景层、容器、板块标题）
  4. `/* 04. TopNav & Hero */`（吸顶导航、进度条、Hero、档案信息条）
  5. `/* 05. Timeline, Spine & Year Rail */`（筛选条、竖轴、年代大字、普通卡、专辑高亮卡、粘性标尺）
  6. `/* 06. Discography Sleeves, Afee & Links */`（9 款纯 CSS 概念封面主题、年表网格、六集卡片、外链卡）
  7. `/* 07. Dialog, Footer & Responsive Queries */`（原生弹层、页脚、返回顶部、断点覆盖）
- **`<script>` 五段式分区（包裹在单一 IIFE `(() => { 'use strict'; ... })()` 中）**：
  1. `/* 01. Canonical Data (APP_DATA) */`
  2. `/* 02. State Store */`（轻量单对象状态：`timelineFilter`, `discoFilter`, `activeYear`, `activeSection`）
  3. `/* 03. Pure Renderers & Templates */`（安全 HTML 模板拼接辅助函数 + 5 个板块渲染函数 + CSS 封面工厂）
  4. `/* 04. Interaction Controllers */`（事件委托、筛选、双向跳转脉冲、`<dialog>` 焦点管理、`IntersectionObserver` 滚动监听）
  5. `/* 05. Bootstrap */`（`DOMContentLoaded` 初始化）

---

## 5. 交互设计与状态流转（Interaction & State Flows）

### 5.1 核心交互清单

| 编号 | 交互模块 | 触发方式 | 预期行为与反馈 | 性能与无障碍约束 |
| :--- | :--- | :--- | :--- | :--- |
| **I-01** | **阅读进度 & 板块吸顶高亮** | 页面滚动 | 顶部 `2px` 进度条通过 `transform: scaleX(ratio)` 实时推进；`IntersectionObserver` 自动切换导航激活态（`aria-current="location"`）。 | 使用 `requestAnimationFrame` 节流滚动进度计算，避免触发布局重排。 |
| **I-02** | **时间线多维筛选** | 点击筛选胶囊（`all` / `works` / `bio` / `stage`） | 即时过滤各年份下事件；若某年份下无匹配事件则折叠隐藏该年份及其在标尺中的可选态；更新计数提示（`aria-live="polite"`）。 | 使用 `aria-pressed` 标识选中态；切换筛选时保留平滑过渡。 |
| **I-03** | **年代标尺联动快跳** | 点击桌面右侧标尺 / 移动横向年代条 | 平滑滚动至 `#year-XXXX`（留出 `scroll-margin-top` 避开吸顶导航），并给目标年份施加 `1.2s` 柔和光晕脉冲。滚动浏览时标尺反向高亮当前年份。 | 若目标年份被当前筛选隐藏，点击前自动重置时间线筛选为 `all` 并提示。 |
| **I-04** | **滚动渐显与竖轴点亮** | 年份块进入视口 | 首次进入视口触发 `.is-revealed`（`opacity: 0 -> 1`, `translateY(18px -> 0)`）；当前居中年份激活 `.is-active`，放大/点亮对应竖轴节点与年代大字。 | 在 `@media (prefers-reduced-motion: reduce)` 下直接显示全部元素、关闭位移与光晕动画。 |
| **I-05** | **专辑 ↔ 时间线双向联动** | 点击时间线专辑卡「前往年表」或专辑卡「定位时间线」 | 自动切换至目标板块（若目标被筛选隐藏则先自动切回 `all`），平滑滚动定位，并给目标卡片添加 `.is-flash-focus` 暖金描边闪烁（`1.6s` 后移除）。 | 滚动结束后将键盘焦点安全移至目标元素或保持上下文清晰。 |
| **I-06** | **专辑详情弹层** | 点击任意专辑封面卡片或时间线专辑卡「详情」 | 打开原生 `<dialog>` 模态框，展示放大版纯 CSS 概念封面、核实发售日、三部曲位置、要点、关联阿菲集链接与「回到 YYYY 年时间线」按钮。 | 支持 `Esc` 键与点击 backdrop 关闭；关闭时焦点返回原触发元素；打开时锁定底层滚动。 |
| **I-07** | **阿菲六集站内/站外双通道** | 点击六集卡片内两个动作按钮 | 主按钮新标签页打开对应 B 站视频/搜索页；辅助按钮「站内同期节点」滚动至该集覆盖的首个时间线年份并轻高亮该时段覆盖年份。 | 所有外链强制携带 `target="_blank" rel="noopener noreferrer"` 及视觉外链符号 `↗`。 |
| **I-08** | **专辑年表分类筛选** | 点击年表筛选（`all` / `studio_album` / `trilogy` / `mixtape_collab`） | 动态筛选展示 9 张作品卡片；选中 `小镇三部曲` 时仅展示 2020/2021/2024 三张专辑并清晰呈现 I → II → III 收官顺序。 | 同 I-02，`aria-pressed` + `aria-live`。 |
| **I-09** | **返回顶部** | 滚动超过 `600px` 显示右下角按钮，点击触发 | 平滑滚回顶部（降级为瞬时滚动当启用减动效）。 | 移动端避开底部安全区（`env(safe-area-inset-bottom)`）。 |

### 5.2 状态流转约束（防止联动冲突）
- **跨板块跳转前重置过滤**：执行 `jumpToYear(year)` 或 `jumpToRelease(releaseId)` 时，控制器必须先检测目标是否被当前 `timelineFilter` 或 `discoFilter` 隐藏；若被隐藏，先将对应筛选切回 `all` 并重新渲染，再在下一动画帧执行 `scrollIntoView({ behavior })` 与 `.is-flash-focus` 高亮。
- **单一事件委托**：时间线、专辑网格、阿菲网格的点击事件优先绑定在各自容器上（Event Delegation），避免每次筛选重渲染导致重复绑定监听器或内存泄漏。

---

## 6. 给批量代码模型的实现清单（Implementation Checklist）

本清单面向负责编码落地的下游模型，请**严格按顺序执行**并在收尾时逐项自检。

### 6.1 交付文件范围
- **新建**：
  1. `/home/hatch/workspace/asen-life-site/index.html`（完整单文件站点，内嵌全部 CSS 与 JS）
  2. `/home/hatch/workspace/asen-life-site/README.md`（项目介绍、板块特性、GitHub Pages 部署方法、核实资料来源与非商用版权声明）
- **只读（严禁改动）**：
  - `WORK_ORDER.md`
  - `ARCHITECTURE.md`

### 6.2 分阶段实施任务清单

- [ ] **Phase 1 — HTML 骨架与静态首屏/页脚**
  - [ ] 设置 `<!DOCTYPE html>`、`<html lang="zh-CN">`、响应式 `viewport`、恰当的 `<title>` 与纯文字 `<meta name="description">`。
  - [ ] 写入轻量内联 SVG Favicon（`data:image/svg+xml`，深底青金极简 `A` 或雨滴符号，零外链）。
  - [ ] 编写跳过导航链接（`.skip-link`）、顶部吸顶导航（4 个锚点 + 顶部进度条容器）、静态 Hero 首屏（完整呈现 `Asen 艾志恒`、`从咸丰小镇到雨后醒来` 及人物档案条，标注 `Asen 源于 Asian Energy（公开资料说法）`）。
  - [ ] 编写 4 大 `<section>` 容器骨架（`#timeline`、`#discography`、`#afee-series`、`#links`）、原生 `<dialog id="album-dialog">`、返回顶部按钮、`<noscript>` 提示及完整页脚声明（严格覆盖：粉丝非商用站、资料来源阿菲是Afee人物开荒系列及公开报道、图片/文字版权归原作者、如有侵权联系删除）。

- [ ] **Phase 2 — 视觉系统与纯 CSS 美术实现**
  - [ ] 严格按 §2.2 定义 `:root` 全套 CSS 变量与零外链中文字体栈。
  - [ ] 实现雨后氛围背景层（多径向光晕 + 极淡斜雨纹）与 `prefers-reduced-motion` 完整降级规则。
  - [ ] 实现时间线非对称桌面布局与左贴轴移动端布局：超大 `tabular-nums` 年代大字、2px 渐变竖轴、普通圆点 vs 暖金双环专辑节点信标、专辑高亮卡片与普通事件卡片的明确视觉区隔。
  - [ ] 实现全部 9 款 `.album-sleeve` 纯 CSS 概念唱片封面（尤其确保 `sleeve-nesa` 呈现 `ASEN` 水平镜像水印 + `NESA` 前景对照，`sleeve-afterrain` 呈现雨后破晓青金光晕涟漪）。
  - [ ] 实现粘性年代标尺（`>=1280px` 右侧竖排；`<1280px` 时间线顶部横向滚动胶囊条）。

- [ ] **Phase 3 — 规范化数据录入（严格核对事实基准表）**
  - [ ] 在 `<script>` 顶部完整构建 `APP_DATA`，覆盖 §3.3 全部 11 个年代（1996, 2016, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026）的所有核实事件，一个不漏。
  - [ ] 核对 4 个精确发售日期：`2022-01-07`（地基街头）、`2022-11-05`（NESA）、`2024-06-19`（Life After Small Town）、`2025-10-15`（在雨后醒来），以及出生日期 `1996-08-03`。
  - [ ] 核对来源注记显式存在：`Asian Energy（公开资料说法）`、`本人访谈自述`（1996 节点）、`网易云2025中文说唱年度专辑`（2025 节点）。
  - [ ] 核对阿菲六集链接：仅第 4 集使用 `https://www.bilibili.com/video/BV1xmjD6cEQ7/`，其余 5 集使用 `https://search.bilibili.com/all?keyword=人物开荒艾志恒Asen阿菲是Afee`。
  - [ ] 核对 4 条外链 URL 逐字符一致（QQ音乐、果酱音乐、界面新闻、Apple Music），且 2020 时间线「果酱音乐专访」节点通过 `linkRefId` 关联至果酱音乐外链。

- [ ] **Phase 4 — 渲染函数与交互控制器实现**
  - [ ] 实现纯 JS 渲染模块：`renderTimeline`、`renderYearRail`、`renderDiscography`、`renderAfeeSeries`、`renderLinks`、`renderCoverArtwork`（供时间线迷你封面、年表封面与弹层大图复用同一纯 CSS 封面结构）。
  - [ ] 实现全部 9 项交互（I-01 至 I-09），包括事件委托、筛选重渲染与计数播报、`IntersectionObserver` 显现与活跃年份追踪、跨板块双向联动自动清筛选并脉冲高亮、原生 `<dialog>` 开关与焦点恢复。

- [ ] **Phase 5 — `README.md` 编写**
  - [ ] 概述站点主题、纯静态单文件架构特性（零外部图片/CDN、纯 CSS 视觉、移动端适配）。
  - [ ] 提供 GitHub Pages 一键部署说明（仓库根目录 `index.html` 直接启用 Pages）。
  - [ ] 完整列出资料来源（阿菲是Afee B站《人物开荒》六集、果酱音乐专访、界面新闻报道、QQ音乐、Apple Music）与粉丝非商用版权及侵权删除说明。

### 6.3 红线防错守则（Code Model Anti-Patterns）
- **禁止**引入 `tailwindcss`、`fonts.googleapis.com`、`cdn.jsdelivr.net`、`unpkg.com` 等任何外部资源链接。
- **禁止**出现任何 `<img>` 标签指向外部 URL，或 CSS `background-image: url(http...)`。
- **禁止**擅自编造未在 `WORK_ORDER.md` 中出现的专辑曲目名、其他 B 站 BV 号、额外访谈引语或虚构巡演城市。
- **禁止**在移动端产生横向溢出（检查超大年代字号、长英文专辑名、筛选栏与外链 URL 换行/截断）。
- **禁止**省略外链安全属性 `target="_blank" rel="noopener noreferrer"`。

### 6.4 验收自检矩阵（Acceptance Checklist）

实现完成后，下游模型须运行或逐项验证以下指标全部通过：

| 检查项 | 验证方式 / 判定标准 |
| :--- | :--- |
| 零外链图片与 CDN | 检查 `index.html`：不含 `<img`、不含 `url(http`、不含外部 `<script src=` 或外部 `<link rel="stylesheet"`。 |
| 精确 URL 核验 | 全文搜索验证 5 个关键 URL（QQ音乐、果酱音乐、界面新闻、Apple Music、B站 `BV1xmjD6cEQ7`）及 B 站搜索链接完整无误。 |
| 11 年份完整性 | 1996, 2016, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026 全部渲染且按年代升序，6 个突出作品节点具有明显视觉区分。 |
| 六集与页脚合规 | 阿菲六集全部展示（第 4 集标明直达视频）；页脚包含非商用声明、来源归属、版权归原作者与侵权联系删除。 |
| 交互闭环 | 时间线筛选、专辑筛选、年代标尺跳年、专辑详情 `<dialog>`（含 Esc 关闭）、专辑↔时间线双向跳转均无控制台报错。 |
| 多端视口适配 | 在 `375×812`、`768×1024`、`1440×900` 三个视口下无横向滚动条（`scrollWidth <= innerWidth`），文字与卡片无重叠截断。 |
| 减动效与可访问性 | `prefers-reduced-motion: reduce` 下所有内容直接可见且停止背景/微光动画；键盘 Tab 焦点轮廓清晰。 |
| 交付清单汇报 | 最终仅产出 `index.html` 与 `README.md`（保留 `WORK_ORDER.md` 与 `ARCHITECTURE.md`），汇报完整文件清单。 |
