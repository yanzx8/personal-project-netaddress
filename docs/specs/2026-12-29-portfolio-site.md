# 个人作品集网站 技术方案

| 项目 | 内容 |
|---|---|
| 文档编号 | SPEC-20261229-01 |
| 状态 | 已确认（v1.3 视觉改版待验收） |
| 版本 | v1.3 |
| 日期 | 2026-12-29 |
| 作者 | Dev |
| 关联文档 | [接口契约](../handover/01-interface-contract.md)、[设计规范](../handover/02-design-system.md)、[部署运维手册](../handover/03-deployment-runbook.md)、[内容维护指南](../handover/04-content-guide.md)、[测试验收清单](../handover/05-test-acceptance-checklist.md)、[上线检查单](../handover/06-go-live-checklist.md)、[交接签收单](../handover/07-handover-signoff.md)、[视觉改版（工程图册）与首页刊头 技术方案](2026-12-29-visual-refresh.md) |

## 1. 背景与目标

项目负责人是 Java 后端开发者，具备 AI Agent 全栈开发经验，后续会持续产出多个项目，需要一个长期使用的个人作品集网站，用于向招聘方、合作方和同行展示项目，并最终公网可访问。

目标：

1. 建立一个设计感强、不像通用模板的静态作品集网站：工程图册视觉（v1.3 起，原为杂志编辑风），图纸白底、石墨黑文字、制图蓝点缀，无衬线标题与克制的字号层级，严格网格、制图网格底纹与细线分隔。
2. 内容与代码分离：新增或替换项目只改数据文件和图片，不改页面组件；项目数量增长后索引页与切换逻辑自动适配。
3. 每个项目有独立详情页，可在项目之间切换，完整呈现背景、思路、技术架构图、界面截图、量化数据图表。
4. 构建产物为纯静态文件，部署到 Cloudflare Pages，国内可访问且运行时不依赖任何外部字体或 CDN。
5. 交付完整的企业级交接文档：实施计划、接口契约、设计规范、部署运维手册、内容维护指南、测试验收清单、上线检查单、交接签收单、变更记录。

v1.0 已完成编码实现并通过首轮验收（QA 报告 r1、r2）。v1.1 为项目负责人 2026-12-29 提出的界面改版：首页聚焦精选作品、关于与技能栈独立为 `/about` 页面、页头统一为印章字标 + 四项导航（QA 报告 r3 通过）。v1.2 为项目负责人同日提出的首页版式调整：取消封面故事与「全部作品」分区，所有项目同等对待、按数组顺序从上到下排列；首页移除角色大字且不设任何标题行，页头下方直接开始第一个作品条目。v1.3 为项目负责人同日提出的视觉改版（Q-20 至 Q-22）：视觉体系由「杂志编辑风」整体更换为「工程图册」，首页新增紧凑刊头，首页编号降为图号小字，关于页移除正文印章并收紧留白，页脚联系去重，详情页标题平衡折行，占位 SVG 重绘为无文字线框示意；详细方案见 [SPEC-20261229-02](2026-12-29-visual-refresh.md)。

## 2. 非目标

- 暗色模式切换（只有一套工程图册亮色主题，联系区与页脚使用黑底反转形成节奏）。
- 中英双语切换。
- 后端服务、数据库、CMS 管理后台、REST API。
- 评论、博客文章、访客统计看板。
- 项目分类筛选的实际实现（`?category=` 仅作为预留约定，首版不实现筛选交互）。
- 头像照片与个人形象展示（关于页使用印章字标、姓名与文字排版，不放头像）。
- 微信等需扫码的社交入口（首版联系方式只放链接型入口）。

## 3. 需求清单

### 3.1 功能需求（FR）

| 编号 | 需求 | 说明 |
|---|---|---|
| FR-01 | 全站视觉与基础框架 | Vue 3 + Vite 单页应用，工程图册设计系统（v1.3 起，详见设计规范 v2.0），全站不使用 emoji 与淡蓝淡紫渐变。 |
| FR-02 | 全站统一页头 | 所有页面共用同一页头：左侧仅印章字标 `SealMark`（无姓名文字，点击回首页），右侧导航四项「项目 / 关于 / 技能 / 联系」，当前项高亮；窄屏折叠为菜单。首页页头之下为紧凑刊头（见 FR-17）；`tagline` 不在首页展示。 |
| FR-03 | 首页作品列表（纵向大图条目） | 首页在页头与紧凑刊头之后是 `<section id="projects">`，按 `projects` 数组顺序从上到下渲染全部项目，**无版块标题行、无主打项目**，所有项目同一版式、同等分量；数组顺序即重要度排名。每个条目由 `ProjectEntry` 渲染：左侧 16:9 封面，右侧元信息行（图号、分类与年份同行）、标题、摘要、全部标签、前 3 项指标与「查看项目」入口；条目之间以细线分隔。 |
| FR-04 | 关于（独立页面 `/about`） | 简介区 `#about`：`h1` 姓名、`facts` 小表、`tagline` 导语与 `bio` 段落；v1.3 起正文不再放置印章字标；首页不再显示。 |
| FR-05 | 技能栈（独立页面 `/about`） | 技能区 `#skills`：按 `skills` 分组以账本行渲染（两位序号、组名、条目名称与 note），条目网格桌面 3 列 / 平板 2 列 / 手机 1 列（v1.3），不使用进度条；首页不再显示。 |
| FR-06 | 联系与页脚 | 黑底反转区：大号邮箱与 `contacts` 链接（v1.3 起联系列表不重复主邮箱项，无其余项时不渲染列表）、简历下载（`resume.available` 为 false 时隐藏）、版权与 colophon（不再显示刊号 `issue.volume`）。全站页面均带该页脚，锚点 `#contact`。 |
| FR-07 | 项目详情 Hero | 展示超大编号、标题、副标题、元信息（角色、时间、分类、年份）、标签、演示 / 仓库链接（缺省隐藏）、封面；`sample` 为 true 时展示「示例内容 · 待替换」文字角标。 |
| FR-08 | 背景与解决思路 | 渲染 `background` 段落与 `approach` 条目。 |
| FR-09 | 技术架构图 | 按 `architecture` 数据由 `ArchitectureDiagram` 渲染分层矢量图与图注；桌面端分层横向排列，移动端纵向堆叠。 |
| FR-10 | 界面截图 | 按 `gallery` 渲染大图与图注；为空时不渲染该区块。 |
| FR-11 | 量化成果 | 按 `metrics` 渲染数字卡片，按 `charts` 用 ECharts 渲染图表；为空时隐藏对应部分。 |
| FR-12 | 复盘 | 渲染 `takeaways` 列表。 |
| FR-13 | 项目切换 | 详情页提供上一个 / 下一个入口，按数组顺序循环回绕；支持键盘 `ArrowLeft` / `ArrowRight`；切换后回到页面顶部；仅 1 个项目时隐藏切换区。 |
| FR-14 | 404 | 未知 slug 与未知路径显示 404 页，`document.title` 含 `404`，提供返回首页链接。 |
| FR-15 | SEO 与页面元信息 | 每个路由（含 `/about`）更新 `document.title`、`meta[name=description]`、`og:title`、`og:description`，构建注入的首屏内联脚本在首屏绘制前按路径设置对应值；`index.html` 含 `lang="zh-CN"`、favicon、基础 OG 标签。 |
| FR-16 | 内容校验脚本 | `npm run check:content` 校验 `site.js` 与 `projects.js` 是否符合接口契约；`-- --release` 为上线前严格模式（示例项目计数必须为 0）。 |
| FR-17 | 首页紧凑刊头（v1.3） | 新增 `SiteMasthead`，仅首页渲染，位于页头下方、`#projects` 上方：左侧为页面唯一可见 `h1`（`site.name`）与其下定位行 `site.title`；右侧图签表两行展示卷期（`site.issue.volume`）与年份（`site.issue.year`）；不展示 `tagline`、`bio`、`facts`；窄屏纵向堆叠。 |
| FR-18 | 视觉改版（v1.3） | 色板、字族、字号阶梯、制图网格底纹、图表色板、印章与 favicon 按设计规范 v2.0 落地；详情页标题平衡折行；占位 SVG 重绘为无文字线框示意。 |

### 3.2 非功能需求（NFR）

| 编号 | 类别 | 要求 | 是否硬性 |
|---|---|---|---|
| NFR-01 | 性能 | 首页首屏 JS + CSS（gzip）目标不超过 300KB；详情页（含按需引入的 ECharts）目标不超过 500KB；字体按 unicode-range 分片按需加载；封面与截图按内容指南压缩。 | 否（目标值，由 Dev 自测记录报告） |
| NFR-02 | 国内可访问 | 运行时不请求任何外部域名：字体、图标、图表、纹理全部随产物自托管或内联。 | 是（AC-11） |
| NFR-03 | 响应式 | 375px、768px、1440px 三个重点视口排版完整，无横向溢出；320px 起可用。 | 是（AC-12） |
| NFR-04 | 无障碍 | 对比度满足 WCAG 2.1 AA（正文不低于 4.5:1，大号文字不低于 3:1）；键盘可达、焦点可见；图片有 alt；尊重 `prefers-reduced-motion`。 | 是（AC-13） |
| NFR-05 | 可维护 | 新增项目不改组件代码；字段受 `check:content` 约束；文档覆盖接口、设计、部署、内容维护。 | 是（AC-09） |
| NFR-06 | 可部署 | 构建产物为纯静态文件，可直接托管于 Cloudflare Pages；详情页直达与刷新不 404。 | 是（AC-01、AC-03） |
| NFR-07 | 浏览器兼容 | 最近两个大版本的 Chrome、Edge、Safari、Firefox。 | 否（由 QA 在验收环境抽查） |

## 4. 方案取舍

| 决策点 | 选定方案 | 备选方案 | 选择理由 |
|---|---|---|---|
| 前端技术 | Vue 3 + Vite | 纯静态 HTML/CSS/JS | 展示效果两者上限相同；Vue 组件化与 vue-router 更利于多项目持续扩展。构建产物仍是纯静态文件，部署无额外成本；本机已有 Node 环境。 |
| 路由模式 | history 模式 + `_redirects` 重写 | hash 模式（`#/projects/...`） | URL 干净、利于分享和 SEO；Cloudflare Pages 用 `_redirects` 一行解决刷新 404。 |
| 项目切换体验 | 索引页 + 独立详情页（详情页内上一个 / 下一个） | 单页舞台式切换；两者结合 | 每个项目有可分享的独立地址，切换成本低，后续项目增多时索引页天然可扩展筛选。 |
| 量化图表 | ECharts 按需引入（core + Bar/Line/Grid/Tooltip/Legend） | 现成图片图表 | 数据驱动、改数据即更新；配色跟随主题；按需引入控制体积。 |
| 架构图 | HTML 语义结构 + CSS + 内联 SVG 箭头，由 `architecture` 数据渲染 | 设计软件出图后放图片 | 矢量清晰、风格统一、响应式、改数据即更新。 |
| 字体 | `@fontsource` 自托管打包 | Google Fonts 外链 | Google Fonts 在国内不可用；自托管保证国内可访问与版式一致。 |
| 图标 | 内联 SVG：线性图标取自 Iconoir（MIT），品牌标志取自 Simple Icons（CC0），不引入运行时依赖 | 图标字体、通用图标库、emoji | 不用 emoji；Iconoir 细线风格与工程图册一致、AI 味低；内联后无外部请求。 |
| 样式方案 | 手写 CSS 变量（tokens.css）+ 组件 scoped 样式 | Tailwind、UI 组件库 | 工程图册风格需要精确控制版式与细节，UI 组件库默认风格反而要大量覆盖；零额外依赖。 |
| 动效 | 纯 CSS + IntersectionObserver 指令 `v-reveal` + 路由过渡 | GSAP 等动画库 | 克制、体积小、易尊重 reduced-motion。 |
| 部署 | Cloudflare Pages | GitHub Pages、Vercel、国内对象存储 | 免费、全球 CDN、国内通常可访问、支持 Git 推送自动部署与自定义域名；无需备案。 |
| 内容校验 | 独立 Node 脚本 `scripts/check-content.mjs` | 仅靠人工检查 | 让接口契约可执行，内容维护出错时在提交前拦截。 |
| 首页信息架构（v1.2） | 作品条目纵向均匀排列：全部项目同版式、同等分量，数组顺序即从上到下的重要度排名，无标题行、无角色大字；关于与技能在 `/about` | v1.1 的「封面故事 + 卡片网格」；纯文字目录式 | 不再人为突出某个项目，排名直观、曝光权重一致；页头下方直接进入作品，首屏信息密度更高。 |
| 页头（v1.1） | 左侧仅印章字标，右侧全站统一四项导航 | 保留姓名文字；各页不同导航 | 去掉冗余的姓名文字，统一入口并带当前项高亮；内页也能直接去关于、技能与项目。 |
| 视觉方向（v1.3） | 「工程图册」：图纸白 `#F2F3EF`、石墨黑 `#14181C`、制图蓝 `#1E4BD8`；Noto Sans SC + Archivo + IBM Plex Mono；24px 制图网格底纹 | 维持杂志编辑风；深色控制台风 | 项目内容是全栈与 AI Agent 应用的架构、截图与指标，图纸语言更贴近内容；去掉「奶油暖白 + 衬线 + 陶土红 + 等宽小标签」的 AI 页面高发组合；详见 [SPEC-20261229-02](2026-12-29-visual-refresh.md)。 |
| 首页刊头（v1.3） | 紧凑刊头：姓名 `h1` + 定位行 `site.title` + 右侧图签（`VOL.01` / `2026`），高约 120–160px | 完整刊头（加 `tagline`）；只在页头显示姓名 | 项目负责人确认；首屏仍能看到作品 01 封面，顶部有明确落点。 |
| 首页编号（v1.3） | 降为图号等宽小字，与分类、年份同行 | 保留 68px 大号装饰编号 | 编号没有信息量却抢标题重心；图号仍保留目录与详情页页码的对应关系。 |
| 占位图（v1.3） | 重绘 8 张无文字极简线框 SVG | 保留现有占位图 | 占位图上的「COVER PLACEHOLDER」黑色顶栏与重复标题是首屏最显眼的模板痕迹。 |

## 5. 已做假设

- 姓名、角色文案、简介、技能、联系方式、简历、2 个项目及全部图片与数据均为占位内容，上线前由内容维护按[内容维护指南](../handover/04-content-guide.md)替换；项目以 `sample: true` 标记，`--release` 校验会拦截未替换的示例项目。
- 两个示例项目贴近「Java 后端 + AI Agent」方向：`ai-knowledge-agent`（企业知识库 Agent 平台，AI Agent 类）与 `flash-order-system`（高并发订单系统，后端系统类），仅用于把版式、切换与图表效果搭完整。
- 站点部署在域名根路径 `/`，不涉及子路径部署；`vite.config.js` 的 `base` 固定为 `/`。
- 首版不接入访问统计；如需可在上线后以 Cloudflare Web Analytics 追加，不影响首版验收。
- 仓库托管在 GitHub（由项目负责人创建并授权），Cloudflare Pages 绑定该仓库的 `main` 分支自动部署。
- 站点运行时不读取任何环境变量或密钥。
- 构建与 CI 使用 Node 22（`.node-version` 与 Cloudflare 环境变量 `NODE_VERSION=22` 双保险），本地开发环境 Node 24 兼容。
- 项目负责人于 2026-12-29 确认本方案后，后续变更需按[文档索引](../README.md)中的变更流程更新本方案、接口契约与变更记录。
- v1.2 起，`projects` 数组顺序即首页作品条目从上到下的重要度排名；所有项目同等展示，不再区分主打项目与次要项目，首页只有一个作品列表，没有「封面故事」「全部作品」等分区。
- v1.2 起，首页不展示 `site.title`（角色大字）、`site.tagline`、`site.issue.volume` 与任何版块标题，页头下方直接开始第一个作品条目；`site.title` 仅用于关于页元信息与页面描述，`site.tagline` 仅作关于页导语，`site.name` 只出现在关于页、页脚与页面标题中。（v1.3 起由 Q-21 修订：首页新增紧凑刊头，展示 `site.name`、`site.title` 与 `site.issue.volume`；`site.tagline` 仍不在首页展示。）
- 站点当前主要展示两类项目：全栈项目与 AI Agent 应用项目；本次视觉改版不修改示例项目数据与分类枚举。
- v1.3 起视觉体系为「工程图册」，色板、字族、制图网格底纹与图表色板以[设计规范 v2.0](../handover/02-design-system.md) 为准；设计规范升主版本 v2.0，接口契约与内容指南、测试清单同步升 v1.3。
- v1.3 起首页刊头仅复用 `site.name`、`site.title`、`site.issue.volume`、`site.issue.year`，不新增数据字段；关于页正文不再使用 `SealMark`，`SealMark` 仅用于页头 40px 与 favicon。

## 6. 待确认问题

无。前序讨论中已确认的决策如下：

| 编号 | 问题 | 结论 | 状态 |
|---|---|---|---|
| Q-01 | 身份定位 | Java 后端开发（有 AI Agent 全栈开发经验） | 已确认（2026-12-29） |
| Q-02 | 技术方案 | 对比纯静态后选定 Vue 3 + Vite | 已确认（2026-12-29） |
| Q-03 | 视觉风格 | 杂志编辑风：暖纸白 + 墨黑 + 朱红，大号衬线标题，网格与细线（v1.3 起由 Q-20 修订为「工程图册」） | 已确认（2026-12-29） |
| Q-04 | 文案语言 | 中文为主，技术名词保留英文 | 已确认（2026-12-29） |
| Q-05 | 上线方式 | Cloudflare Pages | 已确认（2026-12-29） |
| Q-06 | 项目切换方式 | 索引页 + 独立详情页，详情页内上一个 / 下一个切换 | 已确认（2026-12-29） |
| Q-07 | 图表与图标 | 量化图表用 ECharts 数据生成，架构图代码矢量绘制；图标从网上找 AI 味低的线性图标，不用 emoji | 已确认（2026-12-29） |
| Q-08 | 附加板块 | 个人简介、技能栈、联系方式、简历下载 | 已确认（2026-12-29） |
| Q-09 | 项目数量与素材 | 1–2 个真实项目，素材未整理，先搭好框架与示例后续替换 | 已确认（2026-12-29） |
| Q-10 | 文档范围 | 完整交付包（五件套 + 测试验收清单、上线检查单、变更记录、交接签收单） | 已确认（2026-12-29） |
| Q-11 | 接口范围 | 前端契约四类（数据、组件、路由、图表与架构图配置）+ 部署配置接口，不预留后端 API | 已确认（2026-12-29） |
| Q-12 | 分工 | QA 负责验收测试；Dev 负责方案文档、编码实施、上线发布、内容维护 | 已确认（2026-12-29） |
| Q-13 | 本阶段交付边界 | 本轮只交付文档，不写业务代码 | 已确认（2026-12-29） |
| Q-14 | 关于与技能栈的归属（v1.1） | 从首页移出，合并为独立关于页 `/about`；导航「关于」「技能」分别定位 `#about`、`#skills` | 已确认（2026-12-29） |
| Q-15 | 首页丰富方式（v1.1） | 精选作品主导：首屏封面故事 + 其余项目卡片网格，去掉超大标题、刊号与 tagline（首页版式已由 Q-18、Q-19 取代） | 已确认（2026-12-29） |
| Q-16 | 页头左侧（v1.1） | 只保留印章字标，去掉姓名文字 | 已确认（2026-12-29） |
| Q-17 | 改版涉及验收标准（v1.1） | 由项目负责人发起，方案、接口契约、设计规范、内容指南与测试清单同步升到 v1.1，QA 复验受影响的 TC | 已确认（2026-12-29） |
| Q-18 | 首页项目是否区分主次（v1.2） | 不区分：取消封面故事与「全部作品」分区，所有项目同一版式、同等分量，按数组顺序从上到下排列（纵向大图条目） | 已确认（2026-12-29） |
| Q-19 | 首页顶部文字（v1.2） | 移除「Java 后端开发 / AI Agent 全栈」角色大字，且不要任何标题行，页头下方直接开始第一个作品条目（v1.3 起由 Q-21 修订：新增紧凑刊头） | 已确认（2026-12-29） |
| Q-20 | 视觉方向（v1.3） | 采用「工程图册」：图纸白 `#F2F3EF`、石墨黑 `#14181C`、制图蓝 `#1E4BD8`；Noto Sans SC + Archivo + IBM Plex Mono；24px 制图网格底纹 | 已确认（2026-12-29） |
| Q-21 | 首页刊头（v1.3） | 紧凑刊头（A）：姓名 + 定位行 `site.title` + 右侧图签（`VOL.01` / `2026`），高约 120–160px | 已确认（2026-12-29） |
| Q-22 | 占位图处理（v1.3） | 重绘 8 张占位 SVG 为无文字极简线框示意（A） | 已确认（2026-12-29） |
| Q-23 | 站点展示方向（v1.3） | 全栈项目与 AI Agent 应用项目（当前主要是这两类） | 已确认（2026-12-29） |

## 7. 接口变更

新建站点，无存量后端接口。v1.0 新增前端契约 v1.0；v1.1 随首页改版与关于页新增做以下契约变更（完整字段表、组件接口、路由表、部署配置接口与校验规则见[接口契约文档](../handover/01-interface-contract.md)）：

| 接口 | 变更类型 | 版本 | 说明 | 契约位置 |
|---|---|---|---|---|
| `SiteConfig`（`src/data/site.js`） | 新增 | v1.0 | 站点身份、简介、技能、联系、简历、SEO 配置 | [接口契约](../handover/01-interface-contract.md) 2.1 节 |
| `Project`（`src/data/projects.js`） | 新增 | v1.0 | 项目条目：标识、正文、架构图、图库、指标、图表、复盘 | [接口契约](../handover/01-interface-contract.md) 2.2 节 |
| `ChartSpec` | 新增 | v1.0 | ECharts 图表配置结构 | [接口契约](../handover/01-interface-contract.md) 2.3 节 |
| `ArchitectureSpec` | 新增 | v1.0 | 分层架构图配置结构 | [接口契约](../handover/01-interface-contract.md) 2.4 节 |
| 组件接口（9 个组件） | 新增 | v1.0 | props、默认值、边界行为 | [接口契约](../handover/01-interface-contract.md) 3 节 |
| 路由接口（3 条路由 + 4 个锚点） | 新增 | v1.0 | 路径、名称、标题模板、滚动行为 | [接口契约](../handover/01-interface-contract.md) 4 节 |
| 部署配置接口 | 新增 | v1.0 | 构建命令、输出目录、Node 版本、`_redirects` | [接口契约](../handover/01-interface-contract.md) 5 节 |
| 内容校验接口 `npm run check:content` | 新增 | v1.0 | 校验项、输出格式、退出码、`--release` 模式 | [接口契约](../handover/01-interface-contract.md) 6 节 |
| 路由 `/about`（`about`） | 新增 | v1.1 | 关于页：`#about` 简介区 + `#skills` 技能区；标题 `关于 — <name>` | [接口契约](../handover/01-interface-contract.md) 4 节 |
| 锚点 `#about`、`#skills` | 变更 | v1.1 | 由首页移到 `/about`；首页只保留 `#projects`、`#contact` | [接口契约](../handover/01-interface-contract.md) 4 节 |
| 组件 `ProjectRow` / `ProjectFeature` / `ProjectCard` | 删除 / 新增 / 新增 | v1.1 | `ProjectRow` 删除；`ProjectFeature`（封面故事）与 `ProjectCard`（网格卡片）替代 | [接口契约](../handover/01-interface-contract.md) 3 节 |
| 组件 `SiteHeader` | 变更 | v1.1 | 删除 `variant` 属性；仅印章字标 + 四项导航 + 当前项高亮 | [接口契约](../handover/01-interface-contract.md) 3 节 |
| 组件 `SiteFooter` | 变更 | v1.1 | colophon 不再展示 `issue.volume` | [接口契约](../handover/01-interface-contract.md) 3 节 |
| 首屏元信息映射 | 变更 | v1.1 | 构建注入脚本的映射表增加 `about`，`/about` 命中关于页元信息 | [接口契约](../handover/01-interface-contract.md) 5 节 |
| 组件 `ProjectEntry` / `ProjectFeature` / `ProjectCard` | 新增 / 删除 / 删除 | v1.2 | `ProjectEntry` 统一渲染首页每个作品条目（`project`、`position`）；删除 `ProjectFeature`（封面故事）与 `ProjectCard`（网格卡片） | [接口契约](../handover/01-interface-contract.md) 3 节 |
| 首页 `#projects` 区域 | 变更 | v1.2 | 由「封面故事 + 全部作品」两个分区改为单一作品条目列表，无标题行；数组顺序即从上到下的重要度排名 | [接口契约](../handover/01-interface-contract.md) 2.5、4 节 |
| 设计令牌（`src/styles/tokens.css`） | 变更 | v2.0 | 色板、字体栈、字号阶梯更新；删除 `--font-serif`，新增 `--grid-step` | [设计规范](../handover/02-design-system.md) 第 3–5 节 |
| 图表主题（`src/charts/theme.js`） | 变更 | v2.0 | `CHART_PALETTE` 与 `CHART_THEME` 色值更新，文字字体改为无衬线栈 | [设计规范](../handover/02-design-system.md) 第 3 节 |
| 组件 `SiteMasthead` | 新增 | v1.3 | 首页紧凑刊头（`site`），组件共 10 个 | [接口契约](../handover/01-interface-contract.md) 3.10 节 |
| 组件 `ProjectEntry` | 变更 | v1.3 | 编号改为图号小字与分类、年份同行，不再渲染大号装饰编号 | [接口契约](../handover/01-interface-contract.md) 3.5 节 |
| 组件 `SiteFooter` | 变更 | v1.3 | 联系列表不重复主邮箱项，无其余项时不渲染列表 | [接口契约](../handover/01-interface-contract.md) 3.7 节 |
| 组件 `SealMark` | 变更 | v1.3 | 制图蓝底无衬线；关于页不再使用 72px 印章 | [接口契约](../handover/01-interface-contract.md) 3.9 节 |
| 首页路由 `/` | 变更 | v1.3 | 首页区域增加紧凑刊头 `.masthead` | [接口契约](../handover/01-interface-contract.md) 4 节 |

## 8. 改动点

v1.0 全部为新增文件；v1.1 改版在既有代码上修改与增删，见下表「v1.1 改动点」。

```
personal_project_netaddress/
  index.html
  package.json
  package-lock.json
  vite.config.js
  .node-version
  .gitignore
  README.md
  public/
    _redirects
    favicon.svg
    resume.pdf
    images/projects/
      ai-knowledge-agent/cover.svg  shot-01.svg  shot-02.svg  shot-03.svg
      flash-order-system/cover.svg  shot-01.svg  shot-02.svg  shot-03.svg
  scripts/
    check-content.mjs
  src/
    main.js
    App.vue
    router/index.js
    seo.js
    charts/theme.js
    styles/tokens.css
    styles/base.css
    data/site.js
    data/projects.js
    composables/useReveal.js
    components/
      SiteHeader.vue  SiteFooter.vue  SealMark.vue
      ProjectEntry.vue
      MetricTile.vue  ProjectGallery.vue  ArchitectureDiagram.vue  EChart.vue
      icons/index.js
    views/
      HomeView.vue  AboutView.vue  ProjectView.vue  NotFoundView.vue
```

### 8.1 v1.1 改动点

| 文件 | 操作 | 内容 |
|---|---|---|
| `src/views/HomeView.vue` | 修改 | 重写为封面故事（项目 01）+ 全部作品卡片网格；删除刊号、tagline、关于、技能区块 |
| `src/views/AboutView.vue` | 新增 | 简介区 `#about` + 技能账本区 `#skills` + 回项目链接 |
| `src/components/SiteHeader.vue` | 修改 | 仅印章字标 + 全站统一四项导航 + 当前项高亮，删除 `variant` 与姓名文字 |
| `src/components/SiteFooter.vue` | 修改 | colophon 去掉 `issue.volume` |
| `src/components/ProjectFeature.vue` | 新增 | 首页封面故事（项目 01） |
| `src/components/ProjectCard.vue` | 新增 | 其余项目网格卡片 |
| `src/components/ProjectRow.vue` | 删除 | 被 `ProjectFeature` 与 `ProjectCard` 取代 |
| `src/router/index.js` | 修改 | 新增 `/about` 路由 |
| `src/seo.js` | 修改 | 新增 `ABOUT_META`，`resolveRouteMeta` 支持 `about` |
| `vite.config.js` | 修改 | 首屏内联元信息脚本映射表增加 `about`，`/about` 命中关于页元信息 |
| `src/styles/tokens.css` | 修改 | 新增 `--fs-role` |

不改：`src/data/*.js`、`scripts/check-content.mjs`、`src/views/ProjectView.vue` 正文区块、ECharts 与架构图组件。

### 8.2 v1.2 改动点

| 文件 | 操作 | 内容 |
|---|---|---|
| `src/views/HomeView.vue` | 修改 | 去掉角色大字、封面故事与「全部作品」分区；页头下直接按数组顺序渲染全部作品条目，无标题行 |
| `src/components/ProjectEntry.vue` | 新增 | 首页作品条目（`project`、`position`）：左封面、右信息（大号编号、分类与年份、标题、摘要、标签、前 3 项指标、查看项目） |
| `src/components/ProjectFeature.vue` | 删除 | v1.1 封面故事组件，被 `ProjectEntry` 取代 |
| `src/components/ProjectCard.vue` | 删除 | v1.1 网格卡片组件，被 `ProjectEntry` 取代 |
| `src/styles/tokens.css` | 修改 | 删除不再使用的 `--fs-role` |

不改：`SiteHeader.vue`、`AboutView.vue`、`SiteFooter.vue`、`ProjectView.vue`、`NotFoundView.vue`、`router/index.js`、`seo.js`、`vite.config.js`、`src/data/*.js`、`scripts/check-content.mjs`。

### 8.3 v1.0 文件职责（存档）

```
personal_project_netaddress/
  index.html
  package.json
  package-lock.json
  vite.config.js
  .node-version
  .gitignore
  README.md
  public/
    _redirects
    favicon.svg
    resume.pdf
    images/projects/
      ai-knowledge-agent/cover.svg  shot-01.svg  shot-02.svg  shot-03.svg
      flash-order-system/cover.svg  shot-01.svg  shot-02.svg  shot-03.svg
  scripts/
    check-content.mjs
  src/
    main.js
    App.vue
    router/index.js
    charts/theme.js
    styles/tokens.css
    styles/base.css
    data/site.js
    data/projects.js
    composables/useReveal.js
    components/
      SiteHeader.vue  SiteFooter.vue  SealMark.vue  ProjectRow.vue
      MetricTile.vue  ProjectGallery.vue  ArchitectureDiagram.vue  EChart.vue
      icons/index.js
    views/
      HomeView.vue  ProjectView.vue  NotFoundView.vue
```

| 文件 | 操作 | 职责 |
|---|---|---|
| `index.html` | 新增 | 页面入口：`lang="zh-CN"`、description、OG 标签、favicon、挂载点 |
| `package.json` | 新增 | 依赖与脚本：`dev`、`build`、`preview`、`check:content`；`"type": "module"` |
| `vite.config.js` | 新增 | Vue 插件、`base: '/'` 配置 |
| `.node-version` | 新增 | 固定构建 Node 主版本 `22` |
| `.gitignore` | 新增 | 忽略 `node_modules/`、`dist/`、本地环境文件 |
| `README.md` | 新增 | 项目简介、本地运行、目录说明，链接到 `docs/` 文档入口 |
| `public/_redirects` | 新增 | Cloudflare Pages SPA 重写 `/* /index.html 200` |
| `public/favicon.svg` | 新增 | 朱红印章首字图标 |
| `public/resume.pdf` | 新增 | 简历占位 PDF，上线前替换 |
| `public/images/projects/<slug>/*.svg` | 新增 | 示例项目的封面与截图占位图，上线前替换为真实图片 |
| `scripts/check-content.mjs` | 新增 | 按接口契约校验 `site.js` 与 `projects.js`，支持 `--release` |
| `src/main.js` | 新增 | 创建应用、挂载路由、注册 `v-reveal` 指令、引入全局样式与字体 |
| `src/App.vue` | 新增 | 站点外壳：跳转主内容链接、路由过渡出口、页脚 |
| `src/router/index.js` | 新增 | 3 条路由、标题与描述模板、`scrollBehavior`、`afterEach` 元信息更新 |
| `src/charts/theme.js` | 新增 | 图表色板 `CHART_PALETTE`、字号与 tooltip 样式常量（与 tokens 同步） |
| `src/styles/tokens.css` | 新增 | 设计令牌：色彩、字体、字号、间距、断点、动效时长 |
| `src/styles/base.css` | 新增 | 重置、基础排版、焦点样式、纸张纹理、工具类、reduced-motion 规则 |
| `src/data/site.js` | 新增 | 站点配置数据（占位内容） |
| `src/data/projects.js` | 新增 | 项目数组（2 个示例项目，`sample: true`）及查询辅助函数 |
| `src/composables/useReveal.js` | 新增 | `v-reveal` 滚动显隐指令，尊重 reduced-motion |
| `src/components/SiteHeader.vue` | 新增 | 字标 + 导航；首页为锚点导航，内页为返回索引；窄屏折叠菜单 |
| `src/components/SiteFooter.vue` | 新增 | 黑底联系区（`contacts`、简历下载）与版权 colophon |
| `src/components/SealMark.vue` | 新增 | 朱红方形印章字标 |
| `src/components/ProjectRow.vue` | 新增 | 项目索引行，桌面 hover / focus 显示封面预览 |
| `src/components/MetricTile.vue` | 新增 | 量化指标数字卡片 |
| `src/components/ProjectGallery.vue` | 新增 | 界面截图大图与图注，空数组不渲染 |
| `src/components/ArchitectureDiagram.vue` | 新增 | 分层架构图，数据驱动、响应式 |
| `src/components/EChart.vue` | 新增 | ECharts 封装：按需引入、自适应、空数据占位、减少动效 |
| `src/components/icons/index.js` | 新增 | Iconoir 线性图标与 Simple Icons 品牌标志的 SVG 路径定义、图标枚举、来源与许可注释 |
| `src/views/HomeView.vue` | 新增 | 首页：刊头、项目索引、关于、技能栈 |
| `src/views/ProjectView.vue` | 新增 | 项目详情：Hero、正文区块、图表、架构图、图库、复盘、上一个 / 下一个切换与键盘事件 |
| `src/views/NotFoundView.vue` | 新增 | 404 页 |

### 8.4 v1.3 改动点

视觉改版（工程图册）与首页刊头的完整改动清单、接口与验收细节见 [SPEC-20261229-02](2026-12-29-visual-refresh.md) 第 7、8 节。摘要如下：

| 文件 | 操作 | 内容 |
|---|---|---|
| `package.json`、`package-lock.json` | 修改 | 移除 `@fontsource/noto-serif-sc`、`@fontsource-variable/fraunces`；新增 `@fontsource-variable/archivo` |
| `src/main.js` | 修改 | 字体导入调整为 Noto Sans SC 400/500/700/900、Archivo Variable、IBM Plex Mono 400/500 |
| `src/styles/tokens.css` | 修改 | 新色板、字体栈（删 `--font-serif`）、字号阶梯、新增 `--grid-step` |
| `src/styles/base.css` | 修改 | 制图网格底纹替换噪点；公共标签、按钮、区块标题样式切换新体系 |
| `src/charts/theme.js` | 修改 | 新图表色板与主题色；文字字体改为无衬线 |
| `src/components/SiteMasthead.vue` | 新增 | 首页紧凑刊头 |
| `src/views/HomeView.vue` | 修改 | 渲染刊头，移除 `sr-only` `h1` |
| `src/components/ProjectEntry.vue` | 修改 | 编号降为图号小字与分类、年份同行；标题、标签、指标样式调整 |
| `src/components/MetricTile.vue`、`ProjectGallery.vue`、`ArchitectureDiagram.vue`、`EChart.vue`、`SealMark.vue`、`SiteHeader.vue` | 修改 | 样式切换新体系；结构与 props 不变 |
| `src/components/SiteFooter.vue` | 修改 | 联系列表过滤主邮箱项；列表为空时不渲染；样式切换 |
| `src/views/ProjectView.vue` | 修改 | 标题平衡折行、Hero 栏宽 1.6:1、编号块样式与其余视觉样式 |
| `src/views/AboutView.vue` | 修改 | 移除正文印章、姓名升 `h1`、收紧留白、技能 3/2/1 列、页尾链接样式 |
| `src/views/NotFoundView.vue` | 修改 | 标题字体与编号块样式切换 |
| `public/favicon.svg`、`public/images/projects/**/*.svg`（8 张） | 修改 | 制图蓝印章图标；占位 SVG 重绘为无文字线框示意 |

不改：`src/data/*.js`、`src/router/index.js`、`src/seo.js`、`src/composables/useReveal.js`、`src/components/Icon.vue`、`src/components/icons/index.js`、`scripts/check-content.mjs`、`vite.config.js`、`index.html`、`docs/qa/**`。

## 9. 分工与里程碑

角色定义与 RACI 矩阵见[文档索引](../README.md)第 4 节。简版：Dev 负责方案文档、编码实现、自测、缺陷修复、上线发布与内容维护；QA 独立验收（只读业务代码，产出测试报告与缺陷单）；项目负责人负责拍板、确认方案、提供真实素材与账号权限、授权上线、签收。

| 里程碑 | 内容 | 产出 | 退出条件 | 责任角色 |
|---|---|---|---|---|
| M0 | 方案与交接文档 | `docs/` 全部文档 | 项目负责人确认本方案 | Dev |
| M1 | 工程骨架与设计系统 | Vite 工程、tokens、基础样式、字体、图标、路由壳 | `npm run build` 通过，设计令牌落地 | Dev |
| M2 | 首页 | 统一页头、封面故事、全部作品卡片、关于页、联系页脚 | 首页与关于页符合 FR-01–FR-06、FR-15 | Dev |
| M3 | 项目详情 | Hero、正文、架构图、图库、指标与 ECharts、复盘、切换、404 | 详情页符合 FR-07–FR-14 | Dev |
| M4 | 内容校验与提测 | `check-content.mjs`、数据占位、自测记录、分支提交 | AC-01–AC-16 自测通过，方案文档补充自测记录 | Dev |
| M5 | 验收与缺陷修复 | QA 测试报告、缺陷单、修复与复测 | 无未关闭的阻断 / 严重缺陷，QA 报告结论为通过 | QA、Dev |
| M6 | 上线、替换内容与签收 | 上线检查单、Cloudflare 部署、真实内容替换、交接签收单 | 上线检查单全部勾选，签收单签署完成 | Dev、项目负责人 |
| M7 | v1.1 界面改版 | 技术方案与交接文档升 v1.1、首页改版与关于页代码、QA 复验 | 受影响的 AC 与新增 AC-15、AC-16 通过 QA 复验 | Dev、QA |
| M8 | v1.2 首页版式调整 | 技术方案与交接文档升 v1.2、作品条目纵向均匀排列、移除角色大字与标题行、QA 复验 | 受影响的 AC-02、AC-05、AC-13 与相关 TC 通过 QA 复验 | Dev、QA |
| M9 | v1.3 视觉改版（工程图册）与首页刊头 | 设计规范 v2.0、接口契约 v1.3、内容指南 v1.3、测试清单 v1.3、SPEC-20261229-02 与代码改版、QA 复验 | 受影响的 AC-02、AC-05、AC-13、AC-15、AC-16 与新增 AC-17 至 AC-24 通过 QA 复验 | Dev、QA |

分支约定：编码阶段从 `main` 切出功能分支 `feat/portfolio-site`；文档与代码分开提交，不主动 push。

## 10. 验收标准（AC）

通用前置：Node 22（或兼容的 20.19+ / 24）、`npm ci` 完成、`npm run build` 成功、`npm run preview` 在 `http://localhost:4173` 运行。人工浏览器检查使用最近版本的 Chrome 或 Edge。

| 编号 | 验收标准（操作 + 预期） | 边界条件 |
|---|---|---|
| AC-01 | 删除 `node_modules/` 与 `dist/` 后执行 `npm ci`（无锁文件时 `npm install`）与 `npm run build`：两条命令退出码均为 0；`dist/` 下存在 `index.html`、`_redirects`、`assets/`、`images/`、`favicon.svg`、`resume.pdf`；`dist/_redirects` 内容匹配 `^/\*\s+/index\.html\s+200$`。 | 重新构建（不清理）同样成功；构建日志无 Error。 |
| AC-02 | 访问 `/`：返回 200；页面含页头（左侧仅印章、右侧四项导航）、紧凑刊头（`.masthead`，v1.3）、作品列表（`#projects`）与联系（`#contact`）；刊头显示 `site.name`（页面唯一可见 `h1`）、定位行 `site.title` 原文、卷期 `VOL.01` 与年份 `2026`；首页不出现 `site.tagline` 文案、任何版块标题行（如「作品」「全部作品」）以及「关于」「技能栈」区块；页头下方第一个内容是刊头，刊头之后紧接第一个作品条目；页头无姓名文字；点击页头「项目」「联系」分别滚动到作品列表与联系区；`document.documentElement.lang` 为 `zh-CN`。 | 直接打开 `/#projects` 定位到第一个作品条目且不被页头遮挡；首页访问 `/#skills`（该页无此元素）不报错、控制台无 Error；页面只有 1 个项目时刊头与作品条目正常展示；刊头细节见 AC-17。 |
| AC-03 | 依次访问每个项目的 `/projects/<slug>`：返回 200 且渲染对应项目标题与内容；浏览器刷新后仍正常显示、不出现 404 页。 | 带尾斜杠 `/projects/<slug>/` 正常渲染同一项目；Cloudflare 线上环境同样成立（依赖 `_redirects`）。 |
| AC-04 | 详情页提供上一个 / 下一个入口且可点击切换：下一个进入数组下一项，上一个进入前一项；首项的上一个指向末项、末项的下一个指向首项；键盘 `ArrowRight` / `ArrowLeft` 与按钮效果一致；切换后 URL、标题、编号、内容同步更新且页面回到顶部。 | 仅 1 个项目时隐藏切换区；在首页与 404 页按方向键不跳转、无报错。 |
| AC-05 | 首页 `#projects` 按 `projects` 数组顺序从上到下渲染全部项目，所有项目同一版式、同等分量（无主打条目、无第二组分区）：每个条目左侧为 16:9 封面（1px 细线），右侧依次为元信息行（图号为等宽小字，与分类、年份同行并以 1px 竖线分隔，不再渲染大号装饰编号）、标题、摘要、全部标签、前 3 项指标（按数据顺序）与「查看项目」入口；封面、标题、「查看项目」均可点击进入 `/projects/<slug>`；相邻条目之间以 1px 细线分隔。1024px 及以上封面与信息按 7:5 分栏，768–1023px 为 6:6，小于 768px 纵向堆叠（封面 → 元信息行 → 标题 → 摘要 → 标签 → 指标 → 查看项目）。hover 或键盘聚焦条目时封面 `scale(1.02)` 且不引起布局位移；`prefers-reduced-motion: reduce` 下不缩放。 | 仅 1 个项目时正常展示 1 条；`metrics` 不足 3 项时按实际数量展示，为 `[]` 时不渲染指标行；封面缩放不产生横向溢出；页面上可确认只有一个作品列表（不存在「封面故事」「全部作品」两个分区）。 |
| AC-06 | 访问 `/projects/not-exist`：显示 404 页（含返回首页链接），`document.title` 含 `404`；访问任意未知路径 `/foo/bar` 同样显示 404 页。 | 404 页返回首页链接可用；控制台无未捕获异常。 |
| AC-07 | 详情页技术架构图由 `architecture` 数据渲染：全部 `layers[].label`、`nodes[].title`、`nodes[].note` 文本可见且顺序与数据一致；`emphasis: true` 节点具有可区分的强调样式；1440px 宽度下各层自上而下、同层节点横向排列，375px 宽度下节点纵向堆叠且无横向溢出。 | 1 层 1 节点可正常渲染；超过 5 层、每层超过 6 节点或每层超过 1 个 emphasis 时 `check:content` 报错，页面不白屏、不抛未捕获异常。 |
| AC-08 | 详情页每个非空 `charts` 条目渲染一个图表（canvas），标题与 `note` 可见；系列颜色取自主题色板，不出现 ECharts 默认蓝色 `#5470c6`；窗口在 1440px 与 375px 之间变化后 canvas 宽度跟随容器、图表不溢出；`prefers-reduced-motion: reduce` 时无入场动画。 | `series` 为空数组或 `x` 为空时视为无数据：不抛错、控制台无 Error，该图表位置显示「暂无图表数据」占位说明；`charts` 为 `[]` 时整个区块不渲染。 |
| AC-09 | `npm run check:content` 退出码 0，并输出摘要：项目 2 个、图表 4 张、示例项目 2 个。`npm run check:content -- --release` 因存在 `sample: true` 项目而退出码非 0 并列出示例项目 slug。人为构造错误（重复 slug、x 与 data 长度不一致、缺必填字段、cover 文件不存在、文案含 emoji、链接不是 https）时退出码非 0，错误信息包含项目下标或 slug 与字段路径。 | 没有图表或没有可选区块的项目可通过普通校验；`--release` 在 `sample` 计数为 0 时退出码 0。 |
| AC-10 | 某项目 `gallery`、`metrics`、`charts` 为空数组且 `links` 为 `{}` 时：详情页不渲染对应区块、不留空白占位，演示 / 仓库按钮不出现；Hero、背景、思路、架构图、复盘、切换区仍正常显示。 | 仅隐藏单个链接（只缺 `demo` 或只缺 `repo`）时另一个按钮仍显示；全部可选内容为空时页面控制台无 Error。 |
| AC-11 | 源码与构建产物中不存在 emoji 字符；`dist/` 中不存在 `fonts.googleapis.com`、`fonts.gstatic.com`、`cdn.jsdelivr.net`、`unpkg.com`、`cdnjs.cloudflare.com` 等外部字体或 CDN 引用；所有图标为内联 SVG，`src/components/icons/index.js` 头部含 Iconoir（MIT）与 Simple Icons（CC0）来源及许可注释；preview 下 DevTools Network 的请求全部同源。 | 内容数据（`site.js`、`projects.js` 的所有文案与 alt）不含 emoji，由 `check:content` 同步校验。 |
| AC-12 | 在 375×812、768×1024、1440×900 三个视口下打开首页、关于页与每个项目详情页，`document.documentElement.scrollWidth <= window.innerWidth` 均为 true；页面顶部导航在每个视口下都能到达各目标（窄屏折叠菜单可展开与关闭）。 | 320px 宽度下同样无横向滚动；展开的折叠菜单不遮挡跳转目标。 |
| AC-13 | 所有 `img` 的 `alt` 非空；用 Tab 从页首可依次聚焦跳转主内容链接、印章字标、导航项、作品条目的封面 / 标题 /「查看项目」、详情页切换按钮、联系链接与简历按钮，焦点元素有可见轮廓（2px 制图蓝 `--color-accent`）；正文颜色对比度满足 AA（`--color-ink`、`--color-ink-2`、`--color-accent`、`--color-accent-ink` 对 `--color-paper` 分别约 16.0、6.4、6.2、9.1:1，`--color-paper`、`--color-muted-on-dark`、`--color-accent-on-dark` 对 `--color-ink` 分别约 16.0、8.3、7.9:1，均不低于 4.5:1，大号文字不低于 3:1）；开启 `prefers-reduced-motion: reduce` 后无位移动画、无错峰动画、作品条目封面 hover 不缩放，所有内容（含 `v-reveal` 区块与图表最终态）直接可见。 | `--color-accent` 在纸白背景上大小文字均可用（v2.0 对比度约 6.2:1）；关闭 JS 时不影响已渲染文章内容的可读性要求仅作最佳努力，不作硬性判定。 |
| AC-14 | 首页 `document.title` 等于 `site.seo.title`；详情页为 `<项目标题> — <site.name>`；关于页为 `关于 — <site.name>`；404 页 title 含 `404`；切换路由后 title 随之更新；每页 `meta[name=description]` 分别为 `site.seo.description`、`project.summary`、关于页描述（`关于 <site.name>：<site.title>。个人简介与技能栈。`）；`index.html` 含 `<html lang="zh-CN">`、favicon link、`og:title`、`og:description`、`og:type`；简历链接可下载到 `/resume.pdf`，`resume.available` 为 false 时不出现简历按钮或坏链。 | 直接在新标签页打开详情页或 `/about` 时，首屏 title 即为对应页面标题而非首页标题；`resume.available` 为 false 时首页与页脚均不出现简历按钮。 |
| AC-15 | 关于页 `/about`：直达与刷新均返回 200 并正常渲染；页面含 `#about` 区（`h1` `site.name`、`site.tagline` 导语、全部 `bio` 段落、全部 `facts` 条目，v1.3 起正文不再渲染 `SealMark`）与 `#skills` 区（按顺序渲染全部分组，每组显示两位序号、组名、全部条目的名称与 note；条目网格桌面 3 列、平板 2 列、手机 1 列）；点击页头「关于」滚动到 `#about`，点击「技能」滚动到 `#skills`；直接打开 `/about#skills` 加载后定位到技能区；页尾有返回 `/#projects` 的「查看项目」链接。 | `skills[].items[].note` 为空时不渲染 note 占位；`bio` 只有 1 段时首段导语样式正常；`/about/`（尾斜杠）正常渲染；布局细节见 AC-21。 |
| AC-16 | 全站统一页头：首页、关于页、项目详情页、404 页顶部均显示同一页头——左侧仅有 `SealMark` 印章字标（无姓名文字，链接到 `/`），右侧导航按顺序为「项目 / 关于 / 技能 / 联系」；「项目」在首页指向 `#projects`、在其他页指向 `/#projects`，「关于」指向 `/about#about`（pathname 为 `/about`），「技能」指向 `/about#skills`，在任意页面点击「项目」「关于」「技能」均到达对应目标；「联系」在任意页面滚动到 `#contact`；当前项高亮且仅一项（加粗 + 文字下方 2px 制图蓝短线）：首页与项目详情页高亮「项目」，`/about` 高亮「关于」，`/about#skills` 高亮「技能」，hash 为 `#contact` 时高亮「联系」。 | 404 页页头同样可用；从项目详情页点击「技能」进入 `/about#skills` 并定位到技能区；窄屏菜单展开后跳转并自动收起。 |
| AC-17 | 访问 `/`（1440×900）：页头下方、`#projects` 上方存在刊头 `.masthead`，整区高度 120–160px；刊头内可见 `h1` 文本等于 `site.name`，且全页 `h1` 数量为 1；刊头显示定位行 `site.title` 原文、卷期 `VOL.01` 与年份 `2026`，不显示 `site.tagline` 原文；刊头底部为 1px `--color-ink` 线；`#projects` 第一个子元素仍是第一个作品条目。375 宽下刊头纵向堆叠、无横向溢出。 | `site.name` 为 20 字符、`site.title` 为 40 字符（临时副本）时 375 与 1440 宽下无横向溢出；仅 1 个项目时刊头与列表正常展示；刊头内不含 `a`、`button`。 |
| AC-18 | 视觉令牌与字体：`src/styles/tokens.css` 色值、字体栈与设计规范 v2.0 第 3–4 节一致；`body` 计算样式 `background-color` 为 `rgb(242, 243, 239)`、`font-family` 以 `"Noto Sans SC"` 开头；`package.json` 不含 `@fontsource/noto-serif-sc`、`@fontsource-variable/fraunces`，含 `@fontsource-variable/archivo`；`src/` 与 `dist/` 中无 `Fraunces`、`Noto Serif` 匹配；`body::after` 为线性渐变制图网格且不含 `feTurbulence`；`dist/` 无外部字体或 CDN。 | 任意页面 Network 请求均为同源；`--font-serif` 已从令牌与样式中移除。 |
| AC-19 | 标签与字体角色：详情页 `.meta-row dt` 计算 `font-family` 为无衬线栈且不含 `IBM Plex Mono`；首页条目 `.entry-meta` 中图号为等宽、分类与年份为无衬线；`.btn-outline` 为无衬线 15px，不再等宽大写；`.tags li` 为无衬线 13px 且项间 1px 竖线；指标标签、图注、架构图层标签与 note、联系区标签均为无衬线；图表坐标轴与图例文字为无衬线栈。 | 纯数字或拉丁元素（图号、单位、序号、`VOL.01`、colophon）仍为等宽；`body`、`h1`–`h3` 不含衬线字体。 |
| AC-20 | 详情页标题与 Hero：1440 宽下 `/projects/ai-knowledge-agent` 的 `h1` 计算 `text-wrap` 为 `balance`，折为两行且末行不少于 2 个字符、无单字孤行；`.hero-grid` 两列宽度比约 1.6:1（允许 ±0.15）；`h1` 字号不超过 64px；`.hero-index` 底色为 `--color-paper-deep`、底边为 4px `--color-accent`；375 宽下两个详情页正常折行、无横向溢出。 | 临时副本把项目标题设为 30 字符时 1440 与 375 宽下无横向溢出且末行不少于 2 个字符；`/projects/flash-order-system` 同样满足平衡折行。 |
| AC-21 | 关于页布局：1440 宽打开 `/about`，`#about` 区内不存在 `.seal-mark`（页头印章除外），`#about` 内 `h1` 文本等于 `site.name` 且字号约 40px；`.skills-head` 上边线 1px `--color-ink`、下边线 1px `--color-rule`；`.skill-row` 上下内边距各 24px；`.skill-items` 在 1440 宽为 3 列、768 宽为 2 列、375 宽为 1 列；页尾「查看项目」链接为无衬线 `--fs-lead` 500 并带 20px 箭头。 | 某组 1 项或 8 项时按 3 列网格自动换行、不溢出；`/about#skills` 直达定位仍正常。 |
| AC-22 | 页脚联系去重：首页页脚大号邮箱仍为 `hello@example.com`；联系列表条目数为 `contacts.length − 1`（基线为 2），不包含主邮箱项，其余联系项可点击。 | 临时副本中 `contacts` 仅 1 个 `mailto:` 项时：主邮箱正常、不渲染列表容器、简历按钮仍显示；无 `mailto:` 项（首项为 https）时：主邮箱取第一项、列表不含该项、条目数为 `contacts.length − 1`。 |
| AC-23 | 占位图重绘：`public/images/projects/` 下 8 个 SVG 不含 `<text`、`PLACEHOLDER`、旧色值 `#16130F`、`#C63D22`、`#F3EEE5`；封面 `viewBox` 为 16:9，截图为 16:9 或 3:2；首页与详情页图片请求返回 200 且 `alt` 非空；`npm run check:content` 退出码 0，输出「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」。 | SVG 不含任何文字元素；封面渲染后为 16:9、无横向溢出。 |
| AC-24 | 全站回归：375、768、1440 与 320 宽下打开 `/`、`/about`、两个详情页与 404 页，`document.documentElement.scrollWidth <= window.innerWidth` 均为 true，控制台无 Error；详情页图表系列颜色取自新色板（`#1E4BD8`、`#14181C`、`#B87A0E`、`#0F7A68`），不出现 `#5470C6` 与 `#C63D22`；`prefers-reduced-motion: reduce` 下首页内容直接可见、封面不缩放；1440 宽下焦点环颜色为制图蓝。 | 对比度按设计规范 v2.0 第 3 节参考值核对；`npm run build` 退出码 0、无 Error。 |

## 11. 测试用例清单（TC）

详细前置条件、操作步骤与预期见[测试验收清单](../handover/05-test-acceptance-checklist.md)，两处编号一一对应。

| 编号 | 对应 AC | 测试点 |
|---|---|---|
| TC-01 | AC-01 | 清理后重新安装依赖并构建成功 |
| TC-02 | AC-01 | 构建产物目录完整且 `_redirects` 内容正确 |
| TC-03 | AC-02 | 首页含页头、紧凑刊头、作品列表、联系区；刊头显示姓名、定位行与刊号年份，无版块标题行、tagline、关于、技能；锚点可跳转 |
| TC-04 | AC-02 | `/#projects` 直达定位到第一个作品条目，首页 `/#skills` 不报错，页面语言为 `zh-CN` |
| TC-05 | AC-03 | 每个项目详情页可直达且刷新不 404 |
| TC-06 | AC-03 | 带尾斜杠的详情页地址正常渲染 |
| TC-07 | AC-04 | 上一个 / 下一个按钮切换正确 |
| TC-08 | AC-04 | 首尾项目切换循环回绕 |
| TC-09 | AC-04 | 键盘左右方向键切换，首页方向键无副作用 |
| TC-10 | AC-04 | 切换后回到顶部且编号、标题与首页作品条目同步 |
| TC-11 | AC-05 | 作品条目数量、顺序与字段完整（含图号小字元信息行与前 3 项指标） |
| TC-12 | AC-05 | 点击条目封面、标题与「查看项目」及键盘 Enter 均进入对应详情 |
| TC-13 | AC-05 | 只有一个作品列表、无主打分区，条目间细线分隔且版式一致 |
| TC-14 | AC-06 | 无效 slug 显示 404 页且 title 含 404 |
| TC-15 | AC-06 | 未知路径显示 404 页并可返回首页 |
| TC-16 | AC-07 | 架构图层标签、节点与强调样式完整渲染 |
| TC-17 | AC-07 | 架构图在 1440 与 375 宽度下布局正确无溢出 |
| TC-18 | AC-07 | 架构图超出数据上限时脚本报错且页面不崩溃 |
| TC-19 | AC-08 | 图表数量、标题、注释与主题色板正确 |
| TC-20 | AC-08 | 窗口缩放后图表跟随容器重绘 |
| TC-21 | AC-08 | 空图表数据不报错并显示占位说明 |
| TC-22 | AC-08 | 减少动效模式下图表无入场动画 |
| TC-23 | AC-09 | 校验脚本基线通过与发布模式拦截示例项目 |
| TC-24 | AC-09 | 六类错误数据的校验报错信息准确 |
| TC-25 | AC-10 | 可选区块为空时隐藏且无空白占位 |
| TC-26 | AC-11 | 源码与文案无 emoji |
| TC-27 | AC-11 | 产物无外部字体与 CDN，图标为内联 SVG 且带许可注释 |
| TC-28 | AC-12 | 三个视口下首页、关于页与详情页无横向溢出 |
| TC-29 | AC-12 | 窄屏导航在首页、关于页、详情页可展开、跳转并收起 |
| TC-30 | AC-13 | 图片 alt 非空，Tab 顺序（含作品条目封面、标题、查看项目）可达，焦点轮廓为制图蓝 |
| TC-31 | AC-13 | 正文与大号文字对比度达 AA（按设计规范 v2.0 色值） |
| TC-32 | AC-13 | 减少动效下无位移 / 错峰动画、内容直接可见、条目封面不缩放；允许动效时 hover 缩放 |
| TC-33 | AC-14 | 路由切换时首页、详情页、关于页、404 的 title 与 description 更新正确 |
| TC-34 | AC-14 | `index.html` 元信息完整，详情页与 `/about` 直达首屏标题正确 |
| TC-35 | AC-14 | 简历可下载，`available` 为 false 时无简历按钮或坏链 |
| TC-36 | AC-15 | 关于页直达、刷新与内容完整（简介区与技能区） |
| TC-37 | AC-15 | 导航「关于」「技能」定位、`/about#skills` 直达与「查看项目」返回 |
| TC-38 | AC-16 | 四个页面页头一致：仅印章字标无姓名，四项导航均可到达目标 |
| TC-39 | AC-16 | 页头当前项高亮（制图蓝短线）在首页、详情页、关于页、技能锚点、联系锚点下正确 |
| TC-40 | AC-05 | 作品条目在三个视口下的分栏（7:5 / 6:6 / 单列），hover / 聚焦封面缩放不引起位移 |
| TC-41 | AC-05 | 仅 1 个项目、指标为空或不足 3 项时首页条目的边界表现 |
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
| 中文字体自托管后产物体积偏大、首屏加载慢 | 首屏体验下降 | 中 | 仅引入所需字重；依赖 `@fontsource` 的 unicode-range 分片按需加载；标题字重与正文字重分开；Dev 自测记录构建体积。 |
| ECharts 引入使详情页包体偏大 | 详情页首屏变慢 | 中 | 只注册 Bar、Line、Grid、Tooltip、Legend 与 CanvasRenderer；首页路由不加载图表相关代码（异步组件或路由级懒加载）。 |
| 示例占位内容被误当作真实内容上线 | 对外形象受损 | 中 | `sample: true` 角标可见；`check:content -- --release` 拦截；上线检查单 GL-01 强制确认。 |
| Cloudflare Pages 在国内访问速度不稳定 | 部分访客加载慢 | 中 | 全部资源同源自托管、控制资源体积；提供自定义域名作为改善手段；如长期不可接受，按部署手册预案迁移至国内对象存储（需备案，超出首版范围）。 |
| 架构图数据超限或文案过长导致版式破坏 | 页面溢出、错位 | 低 | `check:content` 对层数、节点数、字段长度做硬约束；CSS 使用 `overflow-wrap: anywhere` 与响应式断点；QA 在三个视口验证。 |
| 图标来源许可不清 | 合规风险 | 低 | 仅采用 Iconoir（MIT）与 Simple Icons（CC0），在 `icons/index.js` 头部保留来源与许可注释。 |
| 后续新增项目时字段写错 | 页面渲染异常 | 中 | 接口契约 + `check:content` + 内容维护指南 SOP + 上线前 `--release` 校验。 |
| 路由使用 history 模式，托管平台未配置重写 | 详情页或关于页刷新 404 | 低 | `public/_redirects` 随 `dist/` 发布；AC-01、AC-03 与部署冒烟均覆盖。 |
| 改版后旧文档、旧测试用例与代码不一致 | 验收口径混乱 | 中 | 本次改动先升版方案、契约、设计规范、内容指南与测试清单到 v1.1，再改代码，由 QA 按 v1.1 复验。 |

## 13. 自测记录

由 Dev 在 code 阶段填写，仅记录自测命令与结果摘要；正式验收结论以 QA 测试报告为准。

| 日期 | 命令 | 结果摘要 | 执行人 |
|---|---|---|---|
| 2026-12-29 | `npm install`（生成 `package-lock.json`） | 退出码 0，安装 43 个包；本地 Node 24.22.1 兼容 | Dev |
| 2026-12-29 | `npm run build` | 退出码 0，无 Error；`dist/` 含 `index.html`、`_redirects`、`assets/`、`images/`、`favicon.svg`、`resume.pdf`；首屏 JS+CSS（gzip）约 279KB，详情页（含 ECharts）约 454KB | Dev |
| 2026-12-29 | `npm run check:content` | 退出码 0，输出「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」 | Dev |
| 2026-12-29 | `npm run check:content -- --release` | 退出码 1，列出 `projects[0](ai-knowledge-agent).sample`、`projects[1](flash-order-system).sample` 两条错误（基线含示例项目，符合预期） | Dev |
| 2026-12-29 | `npm run preview` + curl / 无头 Chrome 冒烟 | `/`、两个详情页、带尾斜杠详情页、未知 slug、未知路径、`/resume.pdf`、`/favicon.svg`、图片均返回 200 并渲染预期内容；404 页 title 含 404；上一个 / 下一个与方向键切换、返回索引锚点滚动、折叠菜单、ECharts canvas（宽度等于容器）、320 / 375 / 1440 视口无横向溢出；控制台无未捕获异常 | Dev |
| 2026-12-29 | 临时副本上的校验脚本错误用例冒烟 | slug 重复、`x` 与 `data` 长度不一致、缺 `summary`、封面文件缺失、文案含 emoji、`links.repo` 非 https、架构层数超限与同层多个 emphasis 均退出码 1，并定位到项目下标 / slug 与字段路径 | Dev |
| 2026-12-29 | `npm run build`（v1.1） | 退出码 0，无 Error；`dist/index.html` 内联元信息映射含 `about` 与 `/about` 分支，`dist/_redirects` 存在；首页首屏 JS + CSS（gzip）约 280KB，新增 `AboutView` 异步块约 2KB（gzip） | Dev |
| 2026-12-29 | `npm run check:content`（v1.1） | 退出码 0，输出「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」 | Dev |
| 2026-12-29 | `npm run preview` + 无头 Chrome（CDP）三视口冒烟（v1.1） | 1440×900、768×1024、375×812 下分别打开 `/`、`/about`、`/projects/flash-order-system`、`/projects/not-exist` 共 12 组：均无横向溢出；320px 下 `/` 与 `/about` 无横向溢出；`/about` 与 `/about/` 正常渲染；直达 `/about`、`/projects/flash-order-system` 的逐帧 title 首帧即为「关于 — 你的名字」「高并发订单系统 — 你的名字」，未先出现首页标题 | Dev |
| 2026-12-29 | 无头 Chrome 导航与内容冒烟（v1.1） | 首页含 `#projects`、`#contact`，不含 `#about`、`#skills`、`VOL.` 与 tagline 原文；封面故事展示角色标题两行（1440 宽主行 48px）、项目 01 封面、前 3 项指标（检索命中率 / 首字响应 / 查资料效率），「全部作品」展示项目 02 卡片；四页页头仅印章字标、四项导航顺序一致；当前项高亮：首页与详情页「项目」、`/about`「关于」、`/about#skills`「技能」、点击联系后「联系」、未知 slug 的 404 页无高亮且仅一项；点击「关于」「技能」「项目」后锚点分别位于页头下方约 60–72px；375px 折叠菜单展开后点击跳转并收起；`/about` 含 72px 印章、tagline、全部 bio 段落、3 条 facts、4 组技能与 12 个条目；Tab 顺序为跳转主内容 → 印章字标 → 四项导航 → 封面故事标题 → 查看项目 → 封面 → 项目卡片 → 联系链接 | Dev |
| 2026-12-29 | `npm run build`（v1.2） | 退出码 0，无 Error；首页首屏 JS + CSS（gzip）约 279KB（JS 49.6KB + CSS 229.4KB），无新增异步块；`dist/_redirects` 存在 | Dev |
| 2026-12-29 | `npm run check:content`（v1.2） | 退出码 0，输出「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」 | Dev |
| 2026-12-29 | `npm run preview` + 无头 Chrome（CDP）三视口与 320 宽冒烟（v1.2） | 1440×900、768×1024、375×812、320 宽 × `/`、`/about`、`/projects/flash-order-system`、`/projects/not-exist` 共 16 组均无横向溢出；`/about`、详情页、404 渲染与 title 不变 | Dev |
| 2026-12-29 | 无头 Chrome 首页内容与版式冒烟（v1.2） | 首页正文不含 `site.title` 原文（「Java 后端开发」「AI Agent 全栈」）、tagline、`VOL.`、「全部作品」「封面故事」「/ WORKS」；可见标题仅两条作品条目标题（页面 h1 为 `sr-only` 的姓名）；`#projects` 内条目共 2 条，自上而下为 `01 ai-knowledge-agent`、`02 flash-order-system`，每条含 16:9 封面、编号、分类与年份、标题、摘要、4 个标签、前 3 项指标（与数据一致）与「查看项目」，封面/标题/查看项目均指向对应详情；1440 宽封面 672px 与信息 480px 为 7:5，768 宽 6:6，375 宽纵向堆叠；第一个条目顶部紧接页头（页头顶 65px、条目顶部 65px，内边距 64px），条目间 1px 细线 | Dev |
| 2026-12-29 | 无头 Chrome 交互与回归冒烟（v1.2） | `no-preference` 下真实 hover 与强制 `:hover` 时封面 `transform` 为 `matrix(1.02, 0, 0, 1.02, 0, 0)`、过渡 0.48s；`prefers-reduced-motion: reduce` 下为 `none`、条目直接可见（BUG-002 反向回归通过）；Tab 顺序为跳转主内容 → 印章字标 → 四项导航 → 第一条封面 / 标题 / 查看项目 → 第二条封面 / 标题 / 查看项目 → 联系链接与简历按钮，均有焦点轮廓；在 `/about#about` 点击「项目」后到 `/#projects`，高亮「项目」，第一条封面顶部 124px（页头底 65px）可见；404 页无高亮，详情页高亮「项目」，`/about` 高亮「关于」且 4 组技能正常 | Dev |
| 2026-12-29 | v1.3 视觉改版自测（`npm run build`、`npm run check:content`、`npm run preview` + 无头 Chrome（CDP）多视口冒烟） | 详见 [SPEC-20261229-02](2026-12-29-visual-refresh.md) 第 13 节：构建退出码 0；内容校验通过（项目 2 个、图表 4 张、示例项目 2 个）；320 / 375 / 768 / 1440 宽 × 5 个路由共 20 组无横向溢出、控制台无 Error；刊头、令牌、标签字体、标题折行、关于页、页脚去重、占位图与旧色值清理均按预期 | Dev |

## 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-29 | Dev | 初稿并确认：背景、需求、取舍、接口摘要、改动点、分工、AC 与 TC 清单 |
| v1.1 | 2026-12-29 | Dev | 项目负责人发起的界面改版（Q-14 至 Q-17）：首页改为精选作品（封面故事 + 卡片网格），关于与技能移至 `/about`，页头统一为仅印章字标 + 四项导航 + 当前项高亮；修订 FR-02 至 FR-06、FR-15、AC-02、AC-05、AC-12 至 AC-14，新增 AC-15、AC-16 与 TC-36 至 TC-41，补充 v1.1 接口变更与改动点；补充 v1.1 自测记录，澄清「关于」导航链接为 `/about#about`（pathname 为 `/about`） |
| v1.2 | 2026-12-29 | Dev | 项目负责人发起的首页版式调整（Q-18、Q-19）：取消封面故事与「全部作品」分区，所有项目同版式按数组顺序从上到下排列（`ProjectEntry`）；移除首页角色大字且不设标题行。改写 FR-02、FR-03、AC-02、AC-05、AC-13 与 TC-03、TC-10、TC-11、TC-12、TC-13、TC-30、TC-32、TC-40、TC-41，新增 v1.2 接口变更与改动点（`ProjectEntry` 新增，`ProjectFeature`、`ProjectCard` 删除，`--fs-role` 删除）；补充 v1.2 自测记录 |
| v1.3 | 2026-12-29 | Dev | 项目负责人发起的视觉改版（Q-20 至 Q-23）：视觉体系由「杂志编辑风」改为「工程图册」，首页新增紧凑刊头（`SiteMasthead`），首页编号降为图号小字，关于页移除正文印章并调整技能列数，页脚联系去重，详情页标题平衡折行，占位 SVG 重绘为无文字线框示意；详细方案见 [SPEC-20261229-02](2026-12-29-visual-refresh.md)。修订 FR-01 至 FR-06、新增 FR-17、FR-18；修订 AC-02、AC-05、AC-13、AC-15、AC-16，新增 AC-17 至 AC-24 与 TC-42 至 TC-50；设计规范升 v2.0，接口契约、内容指南、测试验收清单同步升 v1.3 |
