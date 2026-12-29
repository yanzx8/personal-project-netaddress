# 视觉改版（工程图册）与首页刊头 技术方案

| 项目 | 内容 |
|---|---|
| 文档编号 | SPEC-20261229-02 |
| 状态 | 已确认 |
| 版本 | v1.0 |
| 日期 | 2026-12-29 |
| 作者 | Dev |
| 关联文档 | [主方案](2026-12-29-portfolio-site.md)、[接口契约](../handover/01-interface-contract.md)、[设计规范](../handover/02-design-system.md)、[内容维护指南](../handover/04-content-guide.md)、[测试验收清单](../handover/05-test-acceptance-checklist.md) |

## 1. 背景与目标

项目负责人 2026-12-29 审视当前界面后认为整体观感不足，主要问题为：

1. 「杂志编辑风」的暖纸白 + 朱红 + 衬线标题 + 等宽小标签组合，接近常见的 AI 生成页面特征，辨识度不足。
2. 首页页头下方直接进入作品列表，顶部没有落点。
3. 详情页标题出现单字孤行（「企业知识库 Agent 平台」在 1440 宽下折成「……平 / 台」）。
4. 关于页正文与页头重复出现印章、页脚大号邮箱与联系列表重复、关于页简介与技能区留白失衡、配色层次偏平。
5. 占位 SVG 带有「COVER PLACEHOLDER」黑色顶栏与重复标题，观感像模板。

站点当前主要展示两类项目：全栈项目与 AI Agent 应用项目，均以系统架构、界面截图与量化数据来呈现。本次改版将视觉方向调整为「工程图册」：图纸白、石墨黑、单一制图蓝，无衬线标题配 Archivo 数字与 IBM Plex Mono 图号，用制图网格、图签、图号与细线表达内容；同时在首页新增紧凑刊头，并修正上述版式与细节问题。

## 2. 非目标

- 不改 `src/data/site.js`、`src/data/projects.js` 的字段结构与内容；占位文案仍为占位，真实素材仍由项目负责人提供后按内容指南替换。
- 不替换真实项目截图，只重绘 8 张占位 SVG。
- 不改路由、锚点、SEO 元信息与 `scripts/check-content.mjs` 校验逻辑。
- 不新增页面与功能（不做分类筛选、暗色模式切换、博客等）。
- 不改图标来源与图标枚举。
- 不修改 `docs/qa/` 下的测试报告与缺陷单。

## 3. 需求清单

### 3.1 功能需求（FR）

| 编号 | 需求 | 说明 |
|---|---|---|
| FR-01 | 视觉系统 v2.0（工程图册） | 色板、字族、字号阶梯、制图网格底纹、图表色板、印章与 favicon 按[设计规范 v2.0](../handover/02-design-system.md) 落地；全部组件引用设计令牌，不写死表外色值。 |
| FR-02 | 首页紧凑刊头 | 新增 `SiteMasthead`，仅首页渲染，位于页头下方、`#projects` 上方：左侧为页面唯一可见 `h1`（`site.name`）与其下定位行 `site.title`；右侧图签表两行展示 `卷期`（`site.issue.volume`）与 `年份`（`site.issue.year`）；底部 1px 石墨黑线；1440 宽下整区高约 120–160px。 |
| FR-03 | 首页作品条目调整 | 大号装饰编号降为「图号」等宽小字，与 `分类`、`年份` 同行显示；标题、标签、指标标签按新字体体系调整；分栏比例、封面 hover 缩放与结构顺序不变。 |
| FR-04 | 项目详情页调整 | 修复标题孤行：`--fs-h1` 上限降为 4rem，`.hero-title` 使用 `text-wrap: balance` 与 `overflow-wrap: break-word`，1440 宽下 `hero-grid` 调为约 1.6:1；编号块改为图版灰底、底边 4px 制图蓝；按钮、章节标题、元信息标签、架构图、指标、图库、切换区样式切换新体系。 |
| FR-05 | 关于页调整 | 移除正文 72px 印章，`site.name` 升为 `h1`（`--fs-h2`）；收紧简介区与技能区留白；技能条目桌面 3 列（每组 3 项排成一行）、平板 2 列、手机 1 列；页尾「查看项目」链接与首页样式一致；页头 40px 印章保留。 |
| FR-06 | 页脚去重 | 联系列表不渲染与主邮箱相同的那一项（主邮箱取 `contacts` 中首个 `mailto:` 项，没有则取第一项）；没有其余联系项时不渲染列表容器，简历按钮照常显示。 |
| FR-07 | 占位 SVG 重绘 | `public/images/projects/` 下 8 张 SVG 重绘为无文字、无黑色顶栏的极简线框界面示意，使用新色板；封面 16:9、截图 16:9 或 3:2；`src`、`alt`、`caption` 不变。 |
| FR-08 | 字体依赖调整 | 移除 `@fontsource/noto-serif-sc` 与 `@fontsource-variable/fraunces`；新增 `@fontsource-variable/archivo`；`@fontsource/noto-sans-sc` 引入 400、500、700、900；`src/main.js` 同步调整导入。 |
| FR-09 | 共用组件与 404 适配 | `SiteHeader`、`SiteFooter`、`SealMark`、`MetricTile`、`ProjectGallery`、`ArchitectureDiagram`、`EChart`、`NotFoundView` 样式切换新体系；结构与交互不变。 |

### 3.2 非功能需求（NFR）

| 编号 | 类别 | 要求 | 是否硬性 |
|---|---|---|---|
| NFR-01 | 可访问性 | 对比度满足 WCAG 2.1 AA：`--color-ink`、`--color-ink-2`、`--color-accent`、`--color-accent-ink` 对 `--color-paper` 分别约 16.0、6.4、6.2、9.1:1；`--color-paper`、`--color-muted-on-dark`、`--color-accent-on-dark` 对 `--color-ink` 分别约 16.0、8.3、7.9:1；图表色板 5 色对纸白均不低于 3:1。焦点环为 2px `--color-accent`。 | 是（AC-24） |
| NFR-02 | 国内可访问 | 运行时不请求任何外部域名；字体改为自托管 Archivo 后仍全部随产物打包。 | 是（沿用 AC-11） |
| NFR-03 | 响应式 | 375px、768px、1440px 与 320px 下无横向溢出；刊头在小于 768px 时纵向堆叠；技能条目 3 / 2 / 1 列切换。 | 是（AC-17、AC-21、AC-24） |
| NFR-04 | 性能 | 首页首屏 JS + CSS（gzip）不超过 300KB 目标；移除 2 个字体包、新增 1 个字体包后总体积不高于改版前。 | 否（目标值，自测记录） |
| NFR-05 | 可维护性 | 颜色、字体、间距一律取用设计令牌；只有 `public/` 下的静态 SVG 与 favicon 允许直接写色值，且与令牌保持一致。 | 是（AC-18、AC-23） |
| NFR-06 | 动效 | 沿用现有动效规范与 `prefers-reduced-motion` 规则，不新增动画。 | 是（沿用 AC-13） |

## 4. 方案取舍

| 决策点 | 选定方案 | 备选方案 | 选择理由 |
|---|---|---|---|
| 视觉方向 | 「工程图册」：图纸白 `#F2F3EF`、石墨黑 `#14181C`、制图蓝 `#1E4BD8`，无衬线标题 + Archivo 数字 + IBM Plex Mono 图号 | 维持杂志编辑风仅修细节；深色控制台风 | 项目内容是全栈与 Agent 应用的架构、截图与指标，图纸语言比杂志更贴近内容；同时去掉「奶油暖白 + 衬线 + 陶土红 + 等宽小标签」这一 AI 页面高发组合。深色风本身也是常见 AI 模板特征。 |
| 字族 | 中文统一 Noto Sans SC（400/500/700/900），拉丁展示与数字用 Archivo Variable，等宽保留 IBM Plex Mono 只给数字、拉丁与图号 | 保留 Noto Serif SC + Fraunces | 移除衬线是去掉模板感的关键一步；字族从 5 个减到 4 个，中文等宽回退问题一并消除；Archivo 与 IBM Plex Mono 同属工业感无衬线，气质统一。 |
| 文字底纹 | 24px 制图网格底纹（`rgba(20, 24, 28, 0.04)`）取代纸张噪点 | 保留噪点；完全去掉底纹 | 网格与「工程图册」语言一致，代码为两行渐变、无外部资源；噪点在 0.05 不透明度下几乎不可见。 |
| 形状与线 | 保持直角、无阴影、1px 细线 | 引入圆角或阴影 | 图纸与规格书的视觉语言依赖精确的线与直角。 |
| 首页刊头 | 紧凑刊头（A）：姓名 `h1` + 定位行 `site.title` + 右侧图签（`VOL.01` / `2026`），高约 120–160px | 完整刊头（加 `tagline`，占大半首屏）；只在页头显示姓名 | 项目负责人已确认紧凑方案；首屏仍能看到作品 01 的封面，编辑感与信息密度平衡。 |
| 项目编号 | 降为图号小字，与分类、年份同行 | 保留 68px 大号编号 | 大号编号没有信息量却抢标题重心；图号仍保留目录与详情页页码的对应关系。 |
| 关于页印章 | 移除正文 72px 印章，只保留页头 40px 印章 | 两处都保留 | 同屏两个相同红/蓝方块重复；姓名升为主标题后已足够建立页面起点。 |
| 占位图 | 重绘 8 张无文字极简线框 SVG | 保留现有占位图 | 占位图上的「COVER PLACEHOLDER」黑色顶栏与重复标题是首屏最显眼的模板痕迹；重绘不影响数据与校验。 |
| 详情页编号块 | 图版灰底 + 底边 4px 制图蓝粗线 | 整块制图蓝底 | 避免详情页顶部出现大块高饱和色；用一条粗线集中点睛。 |
| 版本号 | 设计规范升 v2.0（色板与字族重定，属破坏性变更），接口契约升 v1.3（新增组件与行为变更），内容指南升 v1.3，测试验收清单升 v1.3，主方案升 v1.3 | 全部只升次版本 | 按[文档索引](../README.md)第 3 节，视觉体系更换视为主版本变更。 |

## 5. 已做假设

- 项目负责人 2026-12-29 已确认：采用「工程图册」方向；首页刊头选紧凑方案；占位图选重绘方案。
- 站点当前主要展示全栈项目与 AI Agent 应用项目；本次不改示例项目数据与分类枚举（`AI Agent`、`后端系统`、`全栈应用`、`其他`）。
- 刊头仅首页展示，数据全部复用 `site.name`、`site.title`、`site.issue.volume`、`site.issue.year`，不新增字段。
- 制图网格固定为 24px 间隔（新令牌 `--grid-step: 24px`），横竖各 1px 线，颜色 `rgba(20, 24, 28, 0.04)`，由 `body::after` 固定覆盖全屏，`pointer-events: none`，`z-index: 9999`，取代原纸张噪点纹理。
- 中文标签、图注、说明一律使用 `--font-sans`（400/500，常用 `--fs-small: 0.875rem`）；等宽 `--font-mono` 与 `--fs-label: 0.75rem` 只用于纯数字、拉丁字符与图号（如 `01`、`VOL.01`、`2026`、`%`、`ms`、序号、colophon）。
- 图表坐标轴、图例与 tooltip 文字改回无衬线栈（Noto Sans SC），字号 12px，颜色 `--color-ink-2`，不使用等宽。
- 详情页编号块：底色 `--color-paper-deep`，底边 `4px solid var(--color-accent)`，数字颜色 `--color-ink`。
- 关于页 `h1` 使用 `--fs-h2` 字号与 900 字重；右栏 `tagline` 导语改为 `--font-sans` 700。
- 首页 `#projects` 仍不设置版块标题行；页头与刊头之外不再新增其他顶部内容。
- `SealMark` 组件保留，仅页头使用 40px；关于页正文、页脚不再使用印章。
- 焦点环沿用 `outline: 2px solid var(--color-accent)`，随令牌变为制图蓝；深色区沿用 `--color-accent-on-dark`。
- 文档与代码分开提交；v1.3 方案与交接文档确认后先提交文档，再提交代码。

## 6. 待确认问题

| 编号 | 问题 | 结论 | 状态 |
|---|---|---|---|
| Q-01 | 视觉方向是否由「杂志编辑风」改为「工程图册」 | 采用工程图册：图纸白 `#F2F3EF`、石墨黑 `#14181C`、制图蓝 `#1E4BD8`；Noto Sans SC + Archivo + IBM Plex Mono；24px 制图网格底纹 | 已确认（2026-12-29） |
| Q-02 | 首页刊头体量 | A 紧凑刊头：姓名 + 定位行 `site.title` + 右侧图签（`VOL.01` / `2026`），高约 120–160px | 已确认（2026-12-29） |
| Q-03 | 占位图处理 | A 重绘 8 张占位 SVG 为无文字极简线框示意 | 已确认（2026-12-29） |
| Q-04 | 本站展示的项目方向 | 全栈项目与 AI Agent 应用项目（当前主要是这两类） | 已确认（2026-12-29） |
| Q-05 | 本方案文档本身 | 项目负责人确认本方案 | 已确认（2026-12-29） |

## 7. 接口变更

数据契约 `SiteConfig`、`Project`、`ChartSpec`、`ArchitectureSpec` 字段无变化；路由、锚点、SEO 与 `check:content` 无变化。变更如下（完整内容见[接口契约 v1.3](../handover/01-interface-contract.md)）：

| 接口 | 变更类型 | 版本 | 说明 | 契约位置 |
|---|---|---|---|---|
| 设计令牌（`src/styles/tokens.css`） | 变更 | v2.0 | 色彩、字体栈、字号阶梯更新；删除 `--font-serif`，新增 `--grid-step` | [设计规范](../handover/02-design-system.md) 第 3–5 节 |
| 图表主题（`src/charts/theme.js`） | 变更 | v2.0 | `CHART_PALETTE` 与 `CHART_THEME` 色值更新；文字字体改为无衬线栈 | [设计规范](../handover/02-design-system.md) 第 3 节 |
| 组件 `SiteMasthead` | 新增 | v1.3 | 首页紧凑刊头，props：`site`（SiteConfig，必填） | [接口契约](../handover/01-interface-contract.md) 3.10 节 |
| 组件 `ProjectEntry` | 变更 | v1.3 | 渲染行为调整：编号降为图号小字与分类、年份同行；其余结构与交互不变 | [接口契约](../handover/01-interface-contract.md) 3.5 节 |
| 组件 `SiteFooter` | 变更 | v1.3 | 联系列表过滤主邮箱对应项；无其余项时不渲染列表 | [接口契约](../handover/01-interface-contract.md) 3.7 节 |
| 组件 `SealMark` | 变更 | v1.3 | 视觉由朱红衬线改为制图蓝无衬线；props 不变；关于页不再使用 72px | [接口契约](../handover/01-interface-contract.md) 3.9 节 |
| 页面 `HomeView` / `AboutView` | 变更 | v1.3 | 首页新增刊头并移除 `sr-only` 标题；关于页移除正文印章并调整版式 | [接口契约](../handover/01-interface-contract.md) 4 节 |

## 8. 改动点

```
personal_project_netaddress/
  package.json  package-lock.json
  public/
    favicon.svg
    images/projects/ai-knowledge-agent/cover.svg  shot-01.svg  shot-02.svg  shot-03.svg
    images/projects/flash-order-system/cover.svg  shot-01.svg  shot-02.svg  shot-03.svg
  src/
    main.js
    styles/tokens.css  styles/base.css
    charts/theme.js
    components/
      SiteMasthead.vue（新增）
      ProjectEntry.vue  MetricTile.vue  ProjectGallery.vue
      ArchitectureDiagram.vue  EChart.vue  SealMark.vue
      SiteHeader.vue  SiteFooter.vue
    views/
      HomeView.vue  AboutView.vue  ProjectView.vue  NotFoundView.vue
```

| 文件 | 操作 | 职责 |
|---|---|---|
| `package.json`、`package-lock.json` | 修改 | 移除 `@fontsource/noto-serif-sc`、`@fontsource-variable/fraunces`；新增 `@fontsource-variable/archivo` |
| `src/main.js` | 修改 | 引入 `noto-sans-sc` 400/500/700/900、`archivo` 变量字体与 `ibm-plex-mono` 400/500 |
| `src/styles/tokens.css` | 修改 | 新色板、字体栈（删 `--font-serif`）、字号阶梯、新增 `--grid-step` |
| `src/styles/base.css` | 修改 | 制图网格底纹替换噪点；`.label`、`.tags`、`.btn-outline`、`.section-*` 等公共样式切换新体系 |
| `src/charts/theme.js` | 修改 | 新图表色板与主题色；图表文字字体改为无衬线 |
| `src/components/SiteMasthead.vue` | 新增 | 首页紧凑刊头（姓名 `h1`、定位行、图签表） |
| `src/views/HomeView.vue` | 修改 | 渲染 `SiteMasthead`，移除 `sr-only` `h1` |
| `src/components/ProjectEntry.vue` | 修改 | 编号降为图号小字与分类、年份同行；标题、标签、指标样式调整 |
| `src/components/MetricTile.vue` | 修改 | 标签改无衬线、数字 Archivo、单位等宽 |
| `src/components/ProjectGallery.vue` | 修改 | 图注与序号样式调整 |
| `src/components/ArchitectureDiagram.vue` | 修改 | 层标签与 note 改无衬线、强调节点改新色板 |
| `src/components/EChart.vue` | 修改 | 空数据占位样式随令牌更新 |
| `src/components/SealMark.vue` | 修改 | 字体改为 `--font-sans` 900；底色随令牌变为制图蓝 |
| `src/components/SiteHeader.vue` | 修改 | 导航当前项短线随令牌变制图蓝；其余不变 |
| `src/components/SiteFooter.vue` | 修改 | 联系列表过滤主邮箱项；列表为空时不渲染；样式切换新体系 |
| `src/views/ProjectView.vue` | 修改 | 标题断行修复（`text-wrap: balance`、栏宽 1.6:1、字号上限 4rem）；编号块样式；按钮、元信息、章节、切换区样式 |
| `src/views/AboutView.vue` | 修改 | 移除正文印章；姓名升 `h1`；收紧留白；技能条目 3/2/1 列；页尾链接样式 |
| `src/views/NotFoundView.vue` | 修改 | 标题字体与编号块样式切换新体系 |
| `public/favicon.svg` | 修改 | 制图蓝底纸白字，与 `SealMark` 一致 |
| `public/images/projects/ai-knowledge-agent/*.svg`（4 张） | 修改 | 重绘为无文字极简线框示意，使用新色板 |
| `public/images/projects/flash-order-system/*.svg`（4 张） | 修改 | 同上 |
| `docs/specs/2026-12-29-visual-refresh.md` | 新增 | 本方案 |
| `docs/specs/2026-12-29-portfolio-site.md` | 修改 | 主方案升 v1.3：FR、取舍、假设、待确认问题、接口变更、8.4 改动点、M9、AC、TC、变更记录 |
| `docs/handover/02-design-system.md` | 修改 | 升 v2.0：全量替换为工程图册规范 |
| `docs/handover/01-interface-contract.md` | 修改 | 升 v1.3：新增 `SiteMasthead`，更新 `ProjectEntry`、`SiteFooter`、`SealMark` 与首页路由说明 |
| `docs/handover/04-content-guide.md` | 修改 | 升 v1.3：姓名/定位行/刊号展示位置、占位图与系列颜色说明 |
| `docs/handover/05-test-acceptance-checklist.md` | 修改 | 升 v1.3：改写受影响 TC，新增 TC-42 至 TC-50，更新追溯关系 |
| `docs/CHANGELOG.md`、`docs/README.md` | 修改 | 记录 v1.3 视觉改版，文档索引加入本方案 |

不改：`src/data/*.js`、`src/router/index.js`、`src/seo.js`、`src/composables/useReveal.js`、`src/components/Icon.vue`、`src/components/icons/index.js`、`scripts/check-content.mjs`、`vite.config.js`、`index.html`、`docs/qa/**`。

## 9. 分工与里程碑

| 里程碑 | 内容 | 产出 | 退出条件 | 责任角色 |
|---|---|---|---|---|
| M0 | 方案确认 | 本方案、主方案 v1.3 与交接文档升版 | 项目负责人确认 Q-05 | Dev、项目负责人 |
| M1 | 视觉系统落地 | `tokens.css`、`base.css`、`theme.js`、字体依赖、`favicon.svg` | `npm run build` 通过，令牌与设计规范一致 | Dev |
| M2 | 页面改版 | 刊头、首页条目、详情页、关于页、页脚、404 | 各组件按新体系渲染 | Dev |
| M3 | 占位图重绘 | 8 张 SVG | 无文字、无旧色值，图片正常加载 | Dev |
| M4 | 自测与提测 | 自测记录、提测信息 | AC-17 至 AC-24 自测通过，`check:content` 退出码 0 | Dev |
| M5 | 验收复验 | QA 测试报告 | 受影响的 AC-02、AC-05、AC-13、AC-15、AC-16 与新增 AC-17 至 AC-24 通过 | QA、Dev |

## 10. 验收标准（AC）

通用前置沿用主方案第 10 节：`npm run build` 成功、`npm run preview` 运行于 `http://localhost:4173`、最近版本 Chrome 或 Edge。视口 V1=375×812、V2=768×1024、V3=1440×900。

| 编号 | 验收标准（操作 + 预期） | 边界条件 |
|---|---|---|
| AC-17 | 访问 `/`（V3）：页头下方、`#projects` 上方存在刊头区（`.masthead`），整区高度在 120–160px 之间；刊头内可见 `h1` 文本等于 `site.name`，且全页 `document.querySelectorAll('h1').length === 1`；刊头显示定位行 `site.title` 原文、卷期 `VOL.01` 与年份 `2026`，不显示 `site.tagline` 原文；刊头底部为 1px 石墨黑线；`#projects` 的第一个子元素仍是第一个作品条目。V1（375 宽）下刊头纵向堆叠、无横向溢出。 | `site.name` 为 20 字符、`site.title` 为 40 字符（临时副本）时 V1 与 V3 下无横向溢出；仅 1 个项目时刊头与列表正常展示；刊头内不含任何链接或按钮。 |
| AC-18 | 视觉令牌与字体：`src/styles/tokens.css` 的色值、字体栈与设计规范 v2.0 第 3–4 节逐项一致；`document.body` 计算样式 `background-color` 为 `rgb(242, 243, 239)`，`font-family` 以 `"Noto Sans SC"` 开头；`package.json` 不含 `@fontsource/noto-serif-sc` 与 `@fontsource-variable/fraunces`，含 `@fontsource-variable/archivo`；`src/` 与 `dist/` 中检索 `Fraunces`、`Noto Serif` 无匹配；`body::after` 的 `background-image` 为线性渐变网格且不含 `feTurbulence`；`dist/` 无外部字体或 CDN 引用。 | 任意页面 Network 请求均为同源；`--font-serif` 已从令牌与样式中移除。 |
| AC-19 | 标签与字体角色：详情页 `.meta-row dt`（中文标签）计算 `font-family` 为无衬线栈且不含 `IBM Plex Mono`；首页条目 `.entry-meta` 中图号为等宽、分类与年份为无衬线；`.btn-outline` 为无衬线、字号 0.9375rem（15px），不再等宽大写；`.tags li` 为无衬线 13px、项间 1px 竖线；指标标签、图注、架构图层标签与 note、联系区标签均为无衬线；图表坐标轴与图例文字为无衬线栈。 | 纯数字或拉丁元素（图号、单位、序号、`VOL.01`、`colophon`）仍为等宽；`body`、`h1`–`h3` 不含衬线字体。 |
| AC-20 | 详情页标题与 Hero：V3 打开 `/projects/ai-knowledge-agent`，`h1` 计算样式 `text-wrap` 为 `balance`；标题折为两行且末行不少于 2 个字符、不出现单字孤行；`.hero-grid` 两列宽度比约为 1.6:1（允许 ±0.15）；`h1` 字号不超过 64px；`.hero-index` 底色为 `--color-paper-deep`、底边为 4px `--color-accent`。V1 下两个详情页标题正常折行、无横向溢出。 | 临时副本把项目标题设为 30 字符时 V3 与 V1 下均无横向溢出且末行不少于 2 字符；项目 `/projects/flash-order-system` 同样满足平衡折行。 |
| AC-21 | 关于页布局：V3 打开 `/about`，`#about` 区内不存在 `.seal-mark`（页头印章除外），`#about` 内 `h1` 文本等于 `site.name` 且字号约为 40px（`--fs-h2`）；`.skills-head` 仍有顶部墨线与底部细线；`.skill-row` 的上下内边距为 24px；`.skill-items` 在 V3 下为 3 列（每组 3 项排成一行）、V2 下为 2 列、V1 下为 1 列；页尾「查看项目」链接为无衬线 `--fs-lead` 500 并带 20px 箭头。 | 某组只有 1 项或 8 项时按 3 列网格自动换行，不溢出；`/about#skills` 直达定位仍正常。 |
| AC-22 | 页脚联系去重：V3 打开 `/`，页脚大号邮箱仍为 `hello@example.com`；联系列表条目数为 `contacts.length − 1`（基线为 2），不包含主邮箱项；其余联系项仍可点击。 | 临时副本把 `contacts` 改为仅 1 个 `mailto:` 项时：主邮箱正常显示、不渲染列表容器、简历按钮仍显示；把 `contacts` 改为无 `mailto:` 项（首项为 https 链接）时：主邮箱取第一项、列表不含该项、条目数为 `contacts.length − 1`。 |
| AC-23 | 占位图重绘：`public/images/projects/` 下 8 个 SVG 均不含 `<text`、不含字符串 `PLACEHOLDER`、不含旧色值 `#16130F`、`#C63D22`、`#F3EEE5`；封面 SVG 的 `viewBox` 宽高比为 16:9，截图 SVG 为 16:9 或 3:2；首页与详情页图片请求均返回 200、`alt` 非空；`npm run check:content` 退出码 0，输出「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」。 | SVG 中不得出现任何文字元素；封面渲染后仍为 16:9 比例、无横向溢出。 |
| AC-24 | 全站回归：V1、V2、V3 与 320px 宽下打开 `/`、`/about`、两个详情页、404 页，`document.documentElement.scrollWidth <= window.innerWidth` 均为 true；控制台无 Error；详情页图表系列颜色取自新色板（`#1e4bd8`、`#14181c`、`#b87a0e`、`#0f7a68`），不出现 ECharts 默认蓝 `#5470c6` 与旧色 `#c63d22`；`prefers-reduced-motion: reduce` 下首页内容直接可见、封面不缩放；V3 下 `--color-accent` 焦点环颜色为制图蓝。 | 对比度按设计规范 v2.0 第 3 节参考值核对；`npm run build` 退出码 0、无 Error。 |

## 11. 测试用例清单（TC）

详细步骤写入[测试验收清单](../handover/05-test-acceptance-checklist.md)，编号与主方案第 11 节一致。

| 编号 | 对应 AC | 测试点 |
|---|---|---|
| TC-42 | AC-17 | 首页刊头内容、位置、高度与唯一 `h1` |
| TC-43 | AC-17 | 刊头在 375 宽下堆叠与长文案边界 |
| TC-44 | AC-18 | 令牌色值、字体栈、字体依赖与制图网格底纹 |
| TC-45 | AC-19 | 中文标签无衬线化、按钮与标签样式、图表字体 |
| TC-46 | AC-20 | 详情页标题平衡折行、Hero 栏宽与编号块样式 |
| TC-47 | AC-21 | 关于页无正文印章、姓名标题、技能列数与留白 |
| TC-48 | AC-22 | 页脚联系列表去重及单联系 / 无邮箱边界 |
| TC-49 | AC-23 | 8 张占位 SVG 重绘校验与内容校验基线 |
| TC-50 | AC-24 | 全站视口回归、图表新色板与减少动效回归 |

## 12. 风险与应对

| 风险 | 影响 | 可能性 | 应对措施 |
|---|---|---|---|
| 移除衬线字体与替换字体后，中文标题字重或字宽变化导致折行、溢出 | 版式错位 | 中 | 标题统一 `text-wrap: balance` 与 `overflow-wrap: break-word`；400/500/700/900 四个字重实测；三视口冒烟覆盖长标题边界。 |
| Noto Sans SC 900 字体切片体积偏大 | 首屏加载变慢 | 中 | 仅引入需要的四个字重；按 unicode-range 按需加载；自测记录产物体积并与改版前对比。 |
| 旧设计规范、旧 AC 与代码不一致 | 验收口径混乱 | 中 | 本次先同步主方案 v1.3、设计规范 v2.0、接口契约 v1.3、内容指南 v1.3 与测试清单 v1.3，再改代码，由 QA 按新版复验。 |
| 占位 SVG 重绘后与新色板不一致 | 观感割裂 | 低 | 占位 SVG 只使用令牌对应色值，由 AC-23 检查旧色值不残留。 |
| 刊头与 v1.2「首页无标题行」约束冲突遗留 | 测试与实现不一致 | 中 | 主方案 v1.3 改写 FR-02、FR-03、AC-02、AC-05 与相关 TC，明确刊头为首页唯一新增顶部区块。 |

## 13. 自测记录

由 Dev 在 code 阶段填写，仅记录自测命令与结果摘要；正式验收结论以 QA 测试报告为准。

| 日期 | 命令 | 结果摘要 | 执行人 |
|---|---|---|---|
| 2026-12-29 | `npm uninstall @fontsource-variable/fraunces @fontsource/noto-serif-sc`、`npm install @fontsource-variable/archivo@^6.0.1` | 退出码 0；`package.json` 与 `package-lock.json` 同步更新，字体依赖为 Archivo Variable、IBM Plex Mono、Noto Sans SC | Dev |
| 2026-12-29 | `npm run build` | 退出码 0，无 Error；首屏 JS + CSS（gzip）约 271KB（较改版前约 279KB 略降），`ProjectView` 异步块约 169KB（gzip）；产物含 `index.html`、`_redirects`、`assets/`、`images/`、`favicon.svg`、`resume.pdf`；`src/` 与 `dist/` 无 Fraunces、Noto Serif、feTurbulence 与旧色值 `#c63d22`、`#16130f`、`#f3eee5` 匹配，无外部字体或 CDN 引用 | Dev |
| 2026-12-29 | `npm run check:content` / `npm run check:content -- --release` | 普通模式退出码 0，输出「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」；发布模式退出码 1 并列出 2 个示例项目（基线含示例项目，符合预期） | Dev |
| 2026-12-29 | `npm run preview` + 无头 Chrome（CDP）多视口冒烟 | 320 / 375 / 768 / 1440 宽 × `/`、`/about`、两个详情页、未知路径共 20 组均无横向溢出，控制台无 Error，404 页 title 含 404；首页 `.masthead` 高约 149px、底部 1px `rgb(20, 24, 28)`，全页 `h1` 唯一且为 `site.name`，刊头含 `site.title` 原文、`VOL.01`、`2026`、不含 `tagline`，`#projects` 首个元素为第一个作品条目；`body` 背景 `rgb(242, 243, 239)`、`font-family` 以 `"Noto Sans SC"` 开头、`::after` 为 24px 线性渐变网格；Archivo Variable 与 IBM Plex Mono 已加载；首页图号为等宽、分类与年份为无衬线、标签 13px 无衬线；页脚联系列表 2 项且不含主邮箱；详情页标题 `text-wrap: balance`、字号 64px、最大宽 608px，折为 317px / 326px 两行，Hero 栏宽比 1.6:1，编号块底色 `rgb(225, 229, 224)`、底边 4px `rgb(30, 75, 216)`，元信息标签与描边按钮为无衬线、按钮 15px；关于页 `#about` 内印章数为 0、`h1` 40px、技能列数 1440 / 768 / 375 分别为 3 / 2 / 1、技能行上下内边距 24px；8 张占位 SVG 无 `<text`、`PLACEHOLDER` 与旧色值 | Dev |

## 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-29 | Dev | 初稿：工程图册视觉方向、首页紧凑刊头、占位图重绘与版式修正；AC-17 至 AC-24、TC-42 至 TC-50 |
