# 接口契约文档

| 项目 | 内容 |
|---|---|
| 文档编号 | IFC-20261229-01 |
| 契约版本 | v1.3 |
| 状态 | 已确认 |
| 日期 | 2026-12-29 |
| 维护人 | Dev |
| 关联方案 | [个人作品集网站 技术方案](../specs/2026-12-29-portfolio-site.md)、[视觉改版（工程图册）与首页刊头 技术方案](../specs/2026-12-29-visual-refresh.md) |

## 1. 约定

1. 本站是纯静态前端，没有后端 API，也不读取运行时环境变量。本文档定义全部对外与对内的前端契约：内容数据契约（第 2 节）、组件接口（第 3 节）、路由接口（第 4 节）、图表与架构图配置结构（含在第 2 节）、部署配置接口（第 5 节）、校验与容错约定（第 6 节）。
2. 命名：字段一律 camelCase；`slug`、`id` 一律小写 kebab-case；年份为四位数字；展示用日期区间写成 `YYYY.MM – YYYY.MM` 形式的字符串。
3. 路径：以 `/` 开头的资源路径对应 `public/` 目录下的同名文件；项目图片统一放在 `/images/projects/<slug>/` 下。
4. 变更类型：
   - 兼容变更：新增可选字段、放宽约束、新增枚举值。升次版本（如 v1.0 → v1.1）。
   - 破坏性变更：重命名或删除字段、收紧约束、改变字段语义或渲染行为。升主版本（如 v1.0 → v2.0），并先更新本契约与关联方案，再改代码。
5. 「必填」指字段必须存在且不为 `undefined`、`null`；可选字段缺省时使用「默认」列的值。
6. 第 2 节字段表的「约束」列是 `npm run check:content`（第 6 节）校验规则的依据；两者不一致时以本契约为准，并视为缺陷修正。

## 2. 内容数据契约

### 2.1 SiteConfig（`src/data/site.js`）

导出方式：`export const site = { ... }`，在 `src/data/site.js` 中作为命名导出 `site` 提供。

| 字段 | 类型 | 必填 | 默认 | 约束 | 说明 |
|---|---|---|---|---|---|
| `name` | string | 是 | — | 1–20 字符 | 姓名或昵称，用于首页刊头 `h1`、关于页、页脚、标题后缀与印章首字；不出现在页头字标旁 |
| `title` | string | 是 | — | 1–40 字符 | 定位行，如「Java 后端开发 / AI Agent 全栈」；v2.0 起展示在首页刊头姓名下方 |
| `tagline` | string | 是 | — | 1–60 字符 | 一句话定位；v1.1 起作为关于页导语展示，不出现在首页 |
| `issue.volume` | string | 是 | — | 匹配 `^VOL\.\d{2}$` | 刊号，如 `VOL.01`；v2.0 起展示在首页刊头图签中 |
| `issue.year` | number | 是 | — | 四位整数，1900–2100 | 刊号年份；展示在首页刊头图签与页脚版权行 |
| `bio` | string[] | 是 | — | 1–4 段，每段 1–300 字符 | 关于我正文段落 |
| `facts` | object[] | 是 | — | 1–4 条 | 关于区侧栏小注 |
| `facts[].label` | string | 是 | — | 1–8 字符 | 小注标签，如「方向」 |
| `facts[].value` | string | 是 | — | 1–30 字符 | 小注内容 |
| `skills` | object[] | 是 | — | 1–6 组 | 技能分组 |
| `skills[].group` | string | 是 | — | 1–10 字符 | 分组名，如「后端」 |
| `skills[].items` | object[] | 是 | — | 每组 1–8 项 | 技能条目 |
| `skills[].items[].name` | string | 是 | — | 1–30 字符 | 技能名 |
| `skills[].items[].note` | string | 否 | `""` | 0–40 字符 | 补充说明 |
| `contacts` | object[] | 是 | — | 1–6 条 | 联系入口；页脚主邮箱取首个 `mailto:` 项（没有则取第一项），联系列表不重复该主邮箱项（v2.0） |
| `contacts[].label` | string | 是 | — | 1–10 字符 | 展示名称，如「邮箱」 |
| `contacts[].value` | string | 是 | — | 1–40 字符 | 展示文本 |
| `contacts[].href` | string | 是 | — | 以 `mailto:` 或 `https://` 开头 | 跳转地址 |
| `contacts[].icon` | string | 是 | — | 图标枚举（见 3.8） | 前置图标名 |
| `resume.label` | string | 是 | — | 1–10 字符 | 按钮文案，如「下载简历」 |
| `resume.href` | string | 是 | — | 以 `/` 开头；`available` 为 true 时对应 `public/` 文件必须存在 | 简历文件路径，默认 `/resume.pdf` |
| `resume.available` | boolean | 是 | — | — | 为 false 时首页与页脚都不渲染简历入口 |
| `seo.title` | string | 是 | — | 1–60 字符 | 首页 `document.title` |
| `seo.description` | string | 是 | — | 1–160 字符 | 首页 `meta[name=description]` 与 `og:description` |

示例：

```js
export const site = {
  name: '你的名字',
  title: 'Java 后端开发 / AI Agent 全栈',
  tagline: '把服务端做稳，把 Agent 做实用。',
  issue: { volume: 'VOL.01', year: 2026 },
  bio: ['这里是个人简介第一段（占位）。'],
  facts: [{ label: '方向', value: 'Java 后端 · AI Agent' }],
  skills: [{ group: '后端', items: [{ name: 'Java', note: 'Spring Boot' }] }],
  contacts: [
    { label: '邮箱', value: 'hello@example.com', href: 'mailto:hello@example.com', icon: 'mail' },
    { label: 'GitHub', value: 'github.com/your-name', href: 'https://github.com/your-name', icon: 'github' },
  ],
  resume: { label: '下载简历', href: '/resume.pdf', available: true },
  seo: { title: '你的名字 — 个人作品集', description: 'Java 后端开发的作品集。' },
}
```

### 2.2 projects（`src/data/projects.js`）

导出方式：命名导出 `export const projects = [ ... ]`；同时导出以下辅助函数，供路由与视图复用：

| 函数 | 签名 | 行为 |
|---|---|---|
| `getProjectBySlug` | `(slug: string) => Project \| undefined` | 按 `slug` 精确匹配；未找到返回 `undefined`，由 `ProjectView` 渲染 404 内容 |
| `getAdjacentProjects` | `(slug: string) => { prev: Project \| null, next: Project \| null }` | 按数组顺序取前一项与后一项，首尾循环回绕；仅 1 个项目时两者均为 `null` |

数组顺序即展示顺序与切换顺序。`projects` 至少包含 1 个项目。

| 字段 | 类型 | 必填 | 默认 | 约束 | 说明 |
|---|---|---|---|---|---|
| `slug` | string | 是 | — | 匹配 `^[a-z0-9]+(-[a-z0-9]+)*$`，≤40 字符，全站唯一 | 决定路由 `/projects/<slug>` 与图片目录 `/images/projects/<slug>/` |
| `index` | string | 是 | — | 匹配 `^\d{2}$`，全站唯一 | 展示编号，如 `01`；按数组顺序递增；v2.0 起首页作为图号小字与分类、年份同行展示，详情页 Hero 作为编号块展示 |
| `title` | string | 是 | — | 1–30 字符 | 项目标题 |
| `subtitle` | string | 是 | — | 1–50 字符 | 副标题 |
| `category` | string | 是 | — | 枚举：`AI Agent`、`后端系统`、`全栈应用`、`其他` | 项目分类；为后续筛选预留，首版只展示 |
| `year` | number | 是 | — | 四位整数，1900–2100 | 项目年份 |
| `role` | string | 是 | — | 1–30 字符 | 担任角色 |
| `duration` | string | 是 | — | 1–20 字符 | 时间区间，如 `2025.09 – 2026.01` |
| `summary` | string | 是 | — | 10–120 字符 | 一句话简介；索引行与详情页 description 使用 |
| `tags` | string[] | 是 | — | 1–6 项，每项 1–12 字符 | 技术或领域标签 |
| `sample` | boolean | 是 | — | — | 示例占位内容标记；为 true 时详情页显示「示例内容 · 待替换」角标，`--release` 校验要求全站为 false |
| `cover.src` | string | 是 | — | 以 `/images/projects/<slug>/` 开头，文件存在 | 封面图路径 |
| `cover.alt` | string | 是 | — | 1–60 字符 | 封面替代文本 |
| `links` | object | 是 | — | 可为 `{}` | 外部链接集合 |
| `links.demo` | string | 否 | 不渲染 | 以 `https://` 开头 | 在线演示地址；缺省时不显示演示按钮 |
| `links.repo` | string | 否 | 不渲染 | 以 `https://` 开头 | 仓库地址；缺省时不显示仓库按钮 |
| `background` | string[] | 是 | — | 1–4 段，每段 1–400 字符 | 背景与目标段落 |
| `approach` | object[] | 是 | — | 1–5 条 | 解决思路条目 |
| `approach[].title` | string | 是 | — | 1–20 字符 | 要点标题 |
| `approach[].text` | string | 是 | — | 1–200 字符 | 要点说明 |
| `architecture` | ArchitectureSpec | 是 | — | 见 2.4 | 技术架构图数据 |
| `gallery` | GalleryItem[] | 是 | — | 0–8 项 | 界面截图；空数组时区块不渲染 |
| `gallery[].src` | string | 是 | — | 以 `/images/projects/<slug>/` 开头，文件存在 | 图片路径 |
| `gallery[].alt` | string | 是 | — | 1–60 字符 | 替代文本 |
| `gallery[].caption` | string | 是 | — | 1–40 字符 | 图注 |
| `gallery[].ratio` | string | 否 | `16/9` | 枚举：`16/9`、`3/2` | 图片宽高比，仅影响版式占位 |
| `metrics` | Metric[] | 是 | — | 0–4 项 | 量化指标卡片；空数组时区块不渲染 |
| `metrics[].value` | string | 是 | — | 1–8 字符 | 数值文本，字符串以保留格式，如 `99.9`、`3.2`、`<200` |
| `metrics[].unit` | string | 是 | — | 1–6 字符 | 单位，如 `%`、`ms`、`QPS` |
| `metrics[].label` | string | 是 | — | 1–16 字符 | 指标名称 |
| `metrics[].note` | string | 否 | `""` | 0–30 字符 | 口径或补充说明 |
| `charts` | ChartSpec[] | 是 | — | 0–4 项，`id` 项目内唯一 | 图表；空数组时区块不渲染 |
| `takeaways` | string[] | 是 | — | 1–4 条，每条 1–120 字符 | 复盘与收获 |

### 2.3 ChartSpec

| 字段 | 类型 | 必填 | 默认 | 约束 | 说明 |
|---|---|---|---|---|---|
| `id` | string | 是 | — | 匹配 `^[a-z0-9]+(-[a-z0-9]+)*$`，项目内唯一 | 图表标识，用于 DOM `id` 与调试 |
| `title` | string | 是 | — | 1–30 字符 | 图表标题 |
| `note` | string | 否 | `""` | 0–60 字符 | 口径、数据来源或示例数据说明 |
| `type` | string | 是 | — | 枚举：`bar`、`line` | 图表类型 |
| `x` | string[] | 是 | — | 0–12 项，每项 1–12 字符 | 类目轴标签；为空视为无数据 |
| `series` | object[] | 是 | — | 0–4 条；为空视为无数据 | 数据系列 |
| `series[].name` | string | 是 | — | 1–20 字符 | 系列名，显示在图例与 tooltip |
| `series[].data` | number[] | 是 | — | 与 `x` 等长；元素为有限数字，允许 0 与负数 | 数值数组 |
| `yUnit` | string | 否 | `""` | 0–10 字符 | 数值轴单位，显示在 tooltip 与轴标签，如 `ms`、`%` |

约束说明：

- 若 `series` 为空或 `x` 为空：该图表视为无数据，页面显示占位说明「暂无图表数据」。
- 若 `series` 非空且 `x` 非空：每个 `series[].data` 的长度必须等于 `x` 的长度，且每个元素必须是有限数字。
- 系列颜色按 `CHART_PALETTE` 顺序取用，第 n 条系列使用第 n 个颜色；`bar` 为柱状图，`line` 为折线图（不堆叠）。

### 2.4 ArchitectureSpec

| 字段 | 类型 | 必填 | 默认 | 约束 | 说明 |
|---|---|---|---|---|---|
| `caption` | string | 是 | — | 1–60 字符 | 图注 |
| `layers` | object[] | 是 | — | 1–5 层，自上而下 | 架构分层 |
| `layers[].label` | string | 是 | — | 1–8 字符 | 层名，如「接入层」 |
| `layers[].nodes` | object[] | 是 | — | 每层 1–6 个 | 该层节点 |
| `layers[].nodes[].title` | string | 是 | — | 1–20 字符 | 节点名 |
| `layers[].nodes[].note` | string | 否 | `""` | 0–30 字符 | 节点说明，如技术选型 |
| `layers[].nodes[].emphasis` | boolean | 否 | `false` | 每层至多 1 个为 `true` | 是否强调该节点（制图蓝边框与浅蓝底强调样式，v2.0） |

### 2.5 示例项目

示例项目仅用于把版式、切换与图表效果搭完整，全部标记 `sample: true`；上线前按[内容维护指南](04-content-guide.md)替换。

| 顺序 | slug | index | title | category | year | 图表数 |
|---|---|---|---|---|---|---|
| 1 | `ai-knowledge-agent` | `01` | 企业知识库 Agent 平台 | `AI Agent` | 2026 | 2 |
| 2 | `flash-order-system` | `02` | 高并发订单系统 | `后端系统` | 2025 | 2 |

站内示例项目合计 2 个、图表合计 4 张，与 `check:content` 基线输出一致。

v1.2 起 `projects` 数组顺序即首页作品条目从上到下的重要度排名：所有项目由 `ProjectEntry` 以同一版式纵向排列、同等对待，不再区分主打项目或分区。

## 3. 组件接口

通用约定：组件均为单文件组件 `<script setup>`，共 10 个（v1.3 新增 `SiteMasthead`）；未列出的 prop 不存在；v1.2 中组件不向外触发自定义事件（`emits` 为空），也不提供插槽；样式使用 scoped。

### 3.1 EChart.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `spec` | ChartSpec | 是 | — | 图表配置（见 2.3） |
| `height` | string | 否 | `'320px'` | 图表容器高度，CSS 长度值；移动端不小于 260px |

行为：

- 从 `echarts/core` 按需注册 BarChart、LineChart、GridComponent、TooltipComponent、LegendComponent、CanvasRenderer。
- 挂载后初始化实例；用 `ResizeObserver` 监听容器，尺寸变化时调用 `resize()`；卸载时调用 `dispose()`。
- `spec` 变化时以 `notMerge: true` 重新 `setOption`。
- 无数据（`series` 为空或 `x` 为空）时不初始化 ECharts，改为渲染文本「暂无图表数据」。
- `prefers-reduced-motion: reduce` 时关闭图表入场与更新动画（`animation: false`）。
- 颜色：系列使用 `src/charts/theme.js` 的 `CHART_PALETTE`；文字、坐标轴、分割线、tooltip 使用主题常量（图纸白底、石墨黑框，坐标与图例文字为无衬线栈，v2.0）。
- 无障碍：图表容器带 `role="img"` 与 `aria-label`，取值为 `title`，有 `note` 时追加「，」与 `note`。

### 3.2 ArchitectureDiagram.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `spec` | ArchitectureSpec | 是 | — | 架构图配置（见 2.4） |

行为：渲染 `<figure>` 与 `<figcaption>`（文案为 `caption`）；每层为一个分组，包含层标签与节点列表；节点展示 `title`，`note` 非空时展示；`emphasis: true` 的节点带强调样式（`.is-emphasis`）；层与层之间渲染向下箭头（内联 SVG，`aria-hidden="true"`）。视口宽度小于 768px 时节点纵向堆叠，768px 及以上时同层节点横向排列、各层自上而下。

### 3.3 ProjectGallery.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `items` | GalleryItem[] | 是 | — | 截图列表（见 2.2） |

行为：`items` 为空数组时不渲染任何内容；每项渲染 `<figure>`，内含 `<img>`（`loading="lazy"`、`decoding="async"`、必填 `alt`、按 `ratio` 设定 `aspect-ratio`）与 `<figcaption>`（`caption`）。

### 3.4 MetricTile.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `metric` | Metric | 是 | — | 指标条目（见 2.2） |
| `index` | number | 是 | — | 从 1 开始的序号，渲染为两位编号 `01`、`02` |

行为：展示 `value`、`unit`、`label`，`note` 非空时展示 `note`；数字使用等宽数字字体（`font-variant-numeric: tabular-nums`）。

### 3.5 ProjectEntry.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `project` | Project | 是 | — | 项目条目（`projects` 数组中的任意一项，所有项目同等渲染） |
| `position` | number | 是 | — | 从 1 开始的数组位置，用于 `v-reveal` 错峰延迟（`(position - 1) × 60ms`），不作为展示编号 |

行为（v2.0）：渲染首页一个作品条目。封面：`<RouterLink>` 指向 `/projects/<slug>`，`aria-label` 为 `查看项目：<title>`，内部为 16:9 图片（1px 细线框、容器 `overflow: hidden`、`decoding="async"`）；在 `prefers-reduced-motion: no-preference` 下 hover 或 `:focus-visible` 时图片 `scale(1.02)`，其他情况不缩放（保持 BUG-002 修复）。信息：元信息行（图号 `project.index` 以等宽小字展示，与 `category`、`year` 同行，三项以 1px 竖线分隔；v2.0 起不再渲染大号装饰编号）、标题链接（指向 `/projects/<slug>`）、`summary`、全部 `tags`、前 3 项 `metrics`（按数据顺序，`value` + `unit` 与 `label`；不足 3 项按实际数量，为空时不渲染指标行）、「查看项目」链接（含 `arrow-right` 图标）。版式：≥1024px 封面与信息 7:5 分栏，768–1023px 6:6，<768px 纵向堆叠（封面 → 元信息行 → 标题 → 摘要 → 标签 → 指标 → 查看项目）。不发事件、不提供插槽。

### 3.6 SiteHeader.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `site` | SiteConfig | 是 | — | 站点配置 |

行为：所有页面共用、不区分变体（v1.1 删除 `variant`）。左侧仅 `SealMark`（40px，取 `site.name` 首字符），外层链接到 `/` 且 `aria-label="返回首页"`，不显示姓名文字。右侧导航四项：项目、关于、技能、联系——「项目」在首页为 `#projects`、在其他页面为 `/#projects`；「关于」为 `/about#about`（pathname 为 `/about`）；「技能」为 `/about#skills`；「联系」为 `#contact`（页脚全站存在）。当前项高亮规则：首页（hash 不为 `#contact`）与项目详情页高亮「项目」；`/about` 且 hash 不为 `#skills` 高亮「关于」；`/about` 且 hash 为 `#skills` 高亮「技能」；任意页面 hash 为 `#contact` 时高亮「联系」；仅一项高亮，「关于」「技能」带 `aria-current="page"`。视口小于 768px 时导航折叠为菜单按钮（`aria-expanded`、`aria-controls`），展开后点击任一项跳转并收起。v2.0 起当前项短线与印章随令牌改为制图蓝，结构与行为不变。

### 3.7 SiteFooter.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `site` | SiteConfig | 是 | — | 站点配置 |

行为：黑底反转区，全站存在，带 `id="contact"`；展示大号邮箱（取 `contacts` 中 `href` 以 `mailto:` 开头的一项，没有则取第一项）、其余 `contacts` 链接（含 `Icon`；v2.0 起不渲染主邮箱对应项，没有其余项时不渲染列表容器）、简历下载按钮（仅 `resume.available` 为 true 时渲染）、版权行与 colophon（含 `site.name` 与 `site.issue.year`；v1.1 起不展示 `site.issue.volume`）。

### 3.8 Icon.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `name` | IconName | 是 | — | 图标名，见下方枚举 |
| `size` | number | 否 | `20` | 像素尺寸，允许 `16`、`20`、`24` |

IconName 枚举：`arrow-right`、`arrow-left`、`arrow-up-right`、`download`、`mail`、`github`、`link`、`chevron-down`、`menu`、`close`。

行为：渲染内联 `<svg>`，`width` 与 `height` 取 `size`，`aria-hidden="true"`，`focusable="false"`。线性图标来自 Iconoir（MIT），`stroke="currentColor"`、`stroke-width="1.5"`；品牌标志（`github`）来自 Simple Icons（CC0），为填充路径。未识别的 `name` 回退为 `link` 图标。来源与许可注释写在 `src/components/icons/index.js` 头部。

### 3.9 SealMark.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `text` | string | 是 | — | 1–2 个字符，取 `site.name` 首字符 |
| `size` | number | 否 | `40` | 边长（像素），即宽高均为 `size` |

行为：制图蓝底（`--color-accent`）纸白字（`--color-paper`）的方形印章字标，字体 `--font-sans` 900（v2.0 由朱红衬线改为制图蓝无衬线）；`aria-hidden="true"`（相邻文本或链接的 `aria-label` 已提供名称）。使用尺寸：页头 40；v2.0 起关于页正文不再使用；`favicon.svg` 与 `SealMark` 同源设计。

### 3.10 SiteMasthead.vue

| prop | 类型 | 必填 | 默认 | 说明 |
|---|---|---|---|---|
| `site` | SiteConfig | 是 | — | 站点配置 |

行为（v1.3 新增）：仅在首页渲染，位于 `SiteHeader` 下方、`#projects` 上方。根元素为 `<section class="masthead" aria-labelledby="masthead-title">`；左侧为页面唯一 `<h1>`（`id="masthead-title"`，文本为 `site.name`），其下为定位行 `site.title`；右侧为图签表，两行：`卷期` 对应 `site.issue.volume`、`年份` 对应 `site.issue.year`。不渲染 `site.tagline`、`bio`、`facts`；不含链接、按钮与事件；小于 768px 时纵向堆叠。

## 4. 路由接口

使用 `vue-router` 的 `createWebHistory`，`base` 为 `/`。共 4 条路由。

| 路径 | 名称 | 视图 | 参数 | `document.title` | 说明 |
|---|---|---|---|---|---|
| `/` | `home` | `HomeView.vue` | — | `site.seo.title` | 首页：统一页头、紧凑刊头（`.masthead`，v1.3）、作品条目列表（`#projects`，无版块标题行）、联系页脚（`#contact`） |
| `/about` | `about` | `AboutView.vue` | — | `关于 — <site.name>` | 关于页：简介区 `#about`、技能区 `#skills` |
| `/projects/:slug` | `project` | `ProjectView.vue` | `slug`：string，必填 | 找到项目时为 `<project.title> — <site.name>`；未找到时为 `页面未找到（404） — <site.name>` | 项目详情；`slug` 未命中时在视图内渲染 `NotFoundView` 内容 |
| `/:pathMatch(.*)*` | `not-found` | `NotFoundView.vue` | — | `页面未找到（404） — <site.name>` | 未知路径 |

`meta.description` 规则：首页为 `site.seo.description`；关于页为 `关于 <site.name>：<site.title>。个人简介与技能栈。`；项目详情为对应 `project.summary`；404 为固定文案「页面不存在或项目已下线」。路由 `afterEach` 同步更新 `document.title`、`meta[name=description]`、`og:title` 与 `og:description`。

锚点约定：

| 锚点 | 所在区块 | 出现页面 |
|---|---|---|
| `#projects` | 作品条目列表（按数组顺序纵向排列的全部项目） | 首页 |
| `#about` | 关于页简介区 | 关于页 |
| `#skills` | 关于页技能区 | 关于页 |
| `#contact` | 联系区（`SiteFooter`） | 全部页面 |

滚动行为（`scrollBehavior`）：

1. 浏览器前进 / 后退且存在 `savedPosition` 时恢复该位置。
2. 目标带 `hash` 时滚动到对应元素（减少动效模式下 `behavior` 为 `auto`，否则 `smooth`）。
3. 其余情况（含仅 `params` 变化的项目切换）滚动到页面顶部 `{ top: 0 }`。

静态托管重写：`public/_redirects` 内容为 `/* /index.html 200`，保证任意路径直达与刷新都返回 `index.html`，由前端路由接管。

预留：查询参数 `?category=` 为后续分类筛选预留，v1.0 不读取、不实现筛选行为，也不在本文档中作为可用接口。

## 5. 部署配置接口

| 配置项 | 值 | 说明 |
|---|---|---|
| 包管理器 | npm（提交 `package-lock.json`） | 安装命令 `npm ci` |
| 构建命令 | `npm run build` | 等价于 `vite build` |
| 输出目录 | `dist` | 纯静态文件 |
| 本地预览 | `npm run preview` | 默认 `http://localhost:4173`，支持 SPA 回退 |
| 内容校验 | `npm run check:content` | 等价于 `node scripts/check-content.mjs`；发布前加 `-- --release` |
| Node 版本 | 22 | `.node-version` 写 `22`；Cloudflare Pages 环境变量 `NODE_VERSION=22` |
| 构建基路径 | `base: '/'` | 仅支持部署在域名根路径，不支持子路径 |
| 运行时环境变量 | 无 | 站点不读取任何环境变量或密钥 |
| 运行时外部请求 | 无 | 字体、图标、图表、纹理随产物自托管或内联 |
| SPA 重写 | `public/_redirects` → `/* /index.html 200` | 随构建复制到 `dist/_redirects` |
| 项目图片 | `/images/projects/<slug>/` | 源文件位于 `public/images/projects/<slug>/` |
| 简历文件 | `/resume.pdf` | 源文件位于 `public/resume.pdf`；路径由 `resume.href` 决定 |
| 站点图标 | `/favicon.svg` | 源文件位于 `public/favicon.svg` |
| 首屏元信息映射 | `home`、`about`、`notFound` 与全部项目 `slug` | 构建时由 `src/data/site.js`、`src/data/projects.js` 与 `src/seo.js` 生成，注入 `<head>` 同步脚本；`/about` 与 `/projects/<slug>` 直达时在首屏绘制前设置 title、description、`og:title`、`og:description` |
| 宿主平台 | Cloudflare Pages | 部署步骤、域名与回滚见[部署运维手册](03-deployment-runbook.md) |

## 6. 校验与容错约定

### 6.1 内容校验命令

命令：`npm run check:content`（普通模式）与 `npm run check:content -- --release`（发布模式）。实现：`scripts/check-content.mjs`，以 ESM 方式导入 `src/data/site.js` 与 `src/data/projects.js`。

| 规则 | 校验内容 |
|---|---|
| R-01 | `site` 各字段的存在性、类型、长度与格式约束（2.1） |
| R-02 | `projects` 为非空数组 |
| R-03 | `slug` 格式合法且全站唯一 |
| R-04 | `index` 为两位数字且全站唯一 |
| R-05 | 项目必填字符串非空、必填数组非空（`title`、`subtitle`、`summary`、`tags`、`background`、`approach`、`takeaways`、`architecture.layers` 等），可选数组允许为空 |
| R-06 | 枚举合法：`category`、`charts[].type`、`gallery[].ratio`、`contacts[].icon` |
| R-07 | 所有长度上限（2.1–2.4 各表） |
| R-08 | `cover.src` 与 `gallery[].src` 以 `/images/projects/<slug>/` 开头，且对应 `public/` 下文件存在 |
| R-09 | `links.demo`、`links.repo`（若存在）与 `contacts[].href` 符合协议要求；`resume.href` 以 `/` 开头 |
| R-10 | 架构图边界：1–5 层、每层 1–6 个节点、每层至多 1 个 `emphasis: true` |
| R-11 | 图表结构：`id` 项目内唯一、类型合法、`x` 0–12 项、`series` 0–4 条；非空时各 `data` 与 `x` 等长且元素为有限数字 |
| R-12 | `resume.available` 为 true 时 `resume.href` 对应 `public/` 下文件存在 |
| R-13 | `site` 与 `projects` 的全部文案及 `alt` 不含 emoji（匹配 `\p{Extended_Pictographic}`） |
| R-14 | 仅发布模式：`sample: true` 的项目数必须为 0 |

输出与退出码：

- 通过（退出码 0），输出一行摘要：

  ```text
  内容校验通过：项目 2 个，图表 4 张，示例项目 2 个
  ```

- 失败（退出码 1），逐条输出错误后汇总，每条错误包含位置与原因：

  ```text
  [ERROR] projects[0](ai-knowledge-agent).charts[1].series[0].data: 长度 5 与 x 长度 6 不一致
  [ERROR] projects[0](ai-knowledge-agent).sample: 发布模式不允许 sample: true 的示例项目
  内容校验失败：2 项错误
  ```

- 发布模式在 `sample` 计数为 0 时输出 `发布校验通过：项目 N 个，图表 M 张，示例项目 0 个` 并以 0 退出。

### 6.2 渲染容错

| 场景 | 约定行为 |
|---|---|
| `charts` 为空数组 | 量化成果区的图表部分不渲染 |
| 单张图表 `series` 为空或 `x` 为空 | 不初始化 ECharts，不报错，显示「暂无图表数据」 |
| `metrics` 为空数组 | 指标卡片部分不渲染；与 `charts` 同时为空时整个量化成果区块不渲染 |
| `gallery` 为空数组 | 界面截图区块不渲染 |
| `links.demo` 或 `links.repo` 缺省 | 对应按钮不渲染，另一个按钮正常显示 |
| `contacts[].icon` 未在枚举中 | 校验脚本报错；运行时回退为 `link` 图标 |
| 图片文件缺失 | 校验脚本报错拦截提交；运行时若仍破损，由浏览器显示 `alt` 文本 |
| 未知 `slug` | 渲染 404 内容，`document.title` 含 `404` |
| 未知路径 | 命中 `not-found` 路由，渲染 404 页 |
| 文案超出单行宽度 | 标题使用 `text-wrap: balance` 与 `overflow-wrap: break-word` 折行；摘要、标签使用 `overflow-wrap: anywhere` 折行，不撑破容器；长度上限由校验脚本保证 |

## 7. 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-29 | Dev | 初稿：数据契约、组件接口、路由接口、部署配置接口、校验与容错约定 |
| v1.1 | 2026-12-29 | Dev | 首页改版与关于页独立：新增路由 `/about` 与关于页元信息；锚点 `#about`、`#skills` 移至 `/about`，首页 `#projects` 含义改为精选作品；删除 `ProjectRow`，新增 `ProjectFeature`、`ProjectCard`；`SiteHeader` 删除 `variant` 并改为仅印章 + 统一四项导航 + 当前项高亮；`SiteFooter` colophon 去掉 `issue.volume`；首屏元信息映射增加 `about` |
| v1.2 | 2026-12-29 | Dev | 首页版式调整：删除 `ProjectFeature`、`ProjectCard`，新增 `ProjectEntry`（`project`、`position`，组件共 9 个）；`#projects` 改为单一作品条目列表，无标题行、无角色大字，数组顺序即重要度排名；封面 hover 缩放为 1.02 且仅在允许动效时生效 |
| v1.3 | 2026-12-29 | Dev | 视觉改版（工程图册）与首页刊头：新增组件 `SiteMasthead`（组件共 10 个）；`ProjectEntry` 编号改为图号小字与分类、年份同行；`SiteFooter` 联系列表不重复主邮箱项；`SealMark` 改为制图蓝无衬线且关于页不再使用 72px；`EChart` 文字改为无衬线；首页路由说明加入紧凑刊头；`name`、`title`、`issue`、`contacts`、`index`、`emphasis` 的展示说明更新；标题折行容错规则更新 |
