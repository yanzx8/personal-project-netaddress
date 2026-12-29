# 设计规范（工程图册）

| 项目 | 内容 |
|---|---|
| 文档编号 | DS-20261229-01 |
| 版本 | v2.0 |
| 状态 | 已确认 |
| 日期 | 2026-12-29 |
| 维护人 | Dev |
| 关联方案 | [个人作品集网站 技术方案](../specs/2026-12-29-portfolio-site.md)、[视觉改版（工程图册）与首页刊头 技术方案](../specs/2026-12-29-visual-refresh.md) |

## 1. 设计原则

1. 像一套工程图纸与产品规格书，而不是杂志或 SaaS 落地页：图签、图号、细线、表格、图注、colophon（版权页说明）。本项目展示的是全栈项目与 AI Agent 应用项目，图纸语言来自它们自身的架构图、界面与指标。
2. 纸与墨：冷调图纸白作底，石墨黑作字，制图蓝只做点睛（印章、图号、当前态、强调块、图表第一系列、焦点环）；任意一屏内制图蓝面积不超过 10%。
3. 无衬线排版即设计：中文黑体标题配 Archivo 数字与 IBM Plex Mono 图号；中文标签与说明一律无衬线，等宽只用于数字、拉丁与图号；装饰来自网格、细线、图号与留白，不用阴影和圆角。
4. 内容优先：动效服务于阅读节奏，克制且可关闭（`prefers-reduced-motion`）。
5. 一致性：颜色、字体、字号、间距、时长一律取用设计令牌（tokens），组件内不写死新值。

## 2. 反 AI 味清单

| 不做 | 要做 |
|---|---|
| 奶油暖白 + 陶土红 + 衬线大标题的「杂志风」模板组合 | 冷调图纸白 + 石墨黑 + 单一制图蓝 + 无衬线标题 |
| 淡蓝、淡紫、蓝紫渐变背景或文字渐变 | 图纸白 + 石墨黑 + 制图蓝三色体系 |
| 发光球、模糊色块、玻璃拟态、深色控制台风 | 制图网格底纹、细线、直角 |
| 大圆角卡片 + 彩色投影 | 无阴影；卡片即留白或 1px 细线分隔 |
| emoji 当图标或点缀 | 内联线性 SVG 图标（Iconoir）+ 少量品牌标志（Simple Icons） |
| 多个图标库混搭 | 全站一套图标，统一线宽与尺寸 |
| 渐变描边按钮、胶囊标签泛滥 | 直角描边按钮；标签用无衬线小字加细竖线分隔，不用圆角底色 |
| 中文用等宽字体 | 中文标签、图注、说明一律无衬线；等宽只给数字、拉丁与图号 |
| 超大装饰编号抢标题重心 | 首页编号降为图号小字（详情页页码块除外） |
| 进度条式技能展示 | 分类文字清单 |
| 「赋能 / 驱动 / 一站式」式营销堆砌与感叹号 | 第一人称、具体、克制的说明文字 |
| 居中大标题 + 双按钮 + 三图标的通用 Hero | 首页紧凑刊头：姓名、定位行与图签表 |
| 自动播放、上下跳动、闪烁动画 | 一次性的滚动显隐与页面过渡 |

## 3. 色彩 Tokens

定义位置：`src/styles/tokens.css`。

| Token | 值 | 用途 | 对比度备注 |
|---|---|---|---|
| `--color-paper` | `#F2F3EF` | 页面底色（图纸白） | 与 `--color-ink` 约 16.0:1 |
| `--color-paper-deep` | `#E1E5E0` | 区块交替底色、占位图底、编号块底 | 装饰用途，`--color-ink-2` 对其约 5.6:1 |
| `--color-ink` | `#14181C` | 主文字；深色反转区底色 | 对 `--color-paper` 约 16.0:1 |
| `--color-ink-2` | `#4E5964` | 次级文字、图注、元信息 | 对 `--color-paper` 约 6.4:1 |
| `--color-rule` | `#C4CAC4` | 1px 细线、分割线、边框 | 装饰性，不用于文字 |
| `--color-accent` | `#1E4BD8` | 制图蓝：印章底、图号、当前态短线、强调块、图表系列 1、焦点环 | 对 `--color-paper` 约 6.2:1，大小文字均可用 |
| `--color-accent-ink` | `#17379E` | 纸底上的强调文字、链接 hover | 对 `--color-paper` 约 9.1:1 |
| `--color-muted-on-dark` | `#A8B2BC` | 深色反转区次级文字 | 对 `--color-ink` 约 8.3:1 |
| `--color-rule-on-dark` | `#2E3740` | 深色反转区细线 | 装饰性 |
| `--color-accent-on-dark` | `#8FA9FF` | 深色反转区强调文字、链接、hover | 对 `--color-ink` 约 7.9:1 |

深色反转区文字使用 `--color-paper`（对 `--color-ink` 约 16.0:1），底色固定为 `--color-ink`。

图表色板：`CHART_PALETTE` 定义在 `src/charts/theme.js`，与 `tokens.css` 中 `--chart-1` 至 `--chart-5` 保持一致，修改时两处同改。

| 序号 | Token | 值 | 名称 | 用途 | 对 `--color-paper` 对比度 |
|---|---|---|---|---|---|
| 1 | `--chart-1` | `#1E4BD8` | 制图蓝 | 第 1 条系列 | 约 6.2:1 |
| 2 | `--chart-2` | `#14181C` | 石墨黑 | 第 2 条系列 | 约 16.0:1 |
| 3 | `--chart-3` | `#B87A0E` | 赭黄 | 第 3 条系列 | 约 3.2:1 |
| 4 | `--chart-4` | `#0F7A68` | 松石绿 | 第 4 条系列 | 约 4.7:1 |
| 5 | `--chart-5` | `#8A4F9E` | 紫灰 | 扩展预留（单图最多 4 条系列，v2.0 不使用） | 约 5.1:1 |

色板 5 色对 `--color-paper` 的对比度均不低于 3:1（满足图形对象 AA）。规则：不使用蓝紫渐变与任何表外色值；新增颜色先加 token 并更新本文档，再在组件中引用；图表禁止使用 ECharts 默认色。图表坐标轴、图例与 tooltip 文字使用无衬线栈（Noto Sans SC），12px，颜色 `--color-ink-2`；网格线为 `--color-rule`。

## 4. 字体与字号

| 用途 | 字体 | 来源包 | 字重 | 许可 |
|---|---|---|---|---|
| 中文标题、正文、标签与说明 | Noto Sans SC | `@fontsource/noto-sans-sc` | 400、500、700、900 | SIL OFL 1.1 |
| 拉丁展示字、大号数字 | Archivo Variable | `@fontsource-variable/archivo` | 可变字重，使用 600、700、800 | SIL OFL 1.1 |
| 等宽图号、单位、序号、colophon 拉丁 | IBM Plex Mono | `@fontsource/ibm-plex-mono` | 400、500 | SIL OFL 1.1 |

引入规则：在 `src/main.js` 中按需引入上述字重与子集（中文取 `chinese-simplified` 分片，拉丁取 `latin`），由 Vite 打包进 `dist/assets/`；不使用 Google Fonts 或任何外链字体；不引入表外字重。v2.0 起不再使用 Noto Serif SC 与 Fraunces。

| Token | 字体栈 |
|---|---|
| `--font-display` | `"Archivo Variable", "Archivo", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif` |
| `--font-sans` | `"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif` |
| `--font-mono` | `"IBM Plex Mono", "SFMono-Regular", Consolas, monospace` |

v2.0 起删除 `--font-serif`。中文字体不单独定义衬线栈，中文标题与正文统一走无衬线栈。

字号阶梯：

| Token | 字族 | 字号 | 字重 / 行高 | 字距 | 用途 |
|---|---|---|---|---|---|
| `--fs-display` | `--font-display` | `clamp(3rem, 8vw, 7.5rem)` | 800 / 1.04 | -0.02em | 404 页超大编号等装饰性大字（首页不使用） |
| `--fs-h1` | `--font-sans` | `clamp(2.25rem, 4.6vw, 4rem)` | 900 / 1.15 | -0.01em | 详情页项目标题、404 标题 |
| `--fs-h2` | `--font-sans` | `clamp(1.75rem, 3vw, 2.5rem)` | 700 / 1.2 | 0 | 栏目标题、区块标题；关于页姓名为 900 |
| `--fs-h3` | `--font-sans` | `clamp(1.25rem, 1.8vw, 1.5rem)` | 700 / 1.35 | 0 | 小节标题、条目列表标题（可放大） |
| `--fs-lead` | `--font-sans` | `clamp(1.125rem, 1.4vw, 1.375rem)` | 400 / 1.8 | 0 | 导语、项目摘要 |
| `--fs-body` | `--font-sans` | `1rem` | 400 / 1.85 | 0 | 正文 |
| `--fs-small` | `--font-sans` | `0.875rem` | 400 / 500 / 1.7 | 0 | 图注、中文标签、元信息、辅助说明 |
| `--fs-label` | `--font-mono` | `0.75rem` | 500 / 1.4 | 0.08em | 图号、序号、单位、年份与 colophon 等纯数字 / 拉丁标签 |
| `--fs-num` | `--font-display` | `clamp(2.5rem, 5vw, 4.5rem)` | 600 / 1 | 0，`tabular-nums` | 量化指标数字 |
| `--fs-index` | `--font-display` | `clamp(3rem, 6vw, 5.5rem)` | 600 / 1 | 0，`tabular-nums` | 详情页编号块、404 页编号 |

排版规则：中文正文单行不超过 38 个汉字（`max-width: 38em`）；中文标题不加字距；等宽标签不做 `text-transform`，按数据原样展示（如 `VOL.01`、`01`）；数字统一使用 `font-variant-numeric: tabular-nums`；标题使用 `text-wrap: balance` 与 `overflow-wrap: break-word`，不使用 `overflow-wrap: anywhere` 作为标题默认值；中文标签与说明不使用等宽字体。

## 5. 间距、网格与断点

| Token | 值 | 说明 |
|---|---|---|
| `--space-1` | `4px` | 最小间距 |
| `--space-2` | `8px` | 图标与文字间距 |
| `--space-3` | `12px` | 标签内间距 |
| `--space-4` | `16px` | 段落内小间距 |
| `--space-5` | `24px` | 网格槽宽、卡片内间距 |
| `--space-6` | `32px` | 段落间距 |
| `--space-7` | `48px` | 区块内小节间距 |
| `--space-8` | `64px` | 移动端区块间距 |
| `--space-9` | `96px` | 桌面端区块间距下限 |
| `--space-10` | `128px` | 桌面端区块间距 |
| `--space-11` | `160px` | 首页大区块间距上限 |
| `--grid-step` | `24px` | 制图网格底纹的横竖线间隔（v2.0 新增） |

布局令牌：`--layout-max: 1320px`；`--layout-pad: clamp(20px, 4vw, 48px)`；栏数：小于 768px 为 4 栏、768–1023px 为 8 栏、1024px 及以上为 12 栏；槽宽 24px（移动端 16px）。圆角统一为 `0`（直角）；全站不使用 `box-shadow`。

断点：`--bp-md: 768px`、`--bp-lg: 1024px`、`--bp-xl: 1280px`。CSS 自定义属性不能用于媒体查询条件，媒体查询中直接书写 `768px`、`1024px`、`1280px`，与上表保持一致。

层级：正文内容 `auto`；顶栏 `10`；移动端展开菜单 `20`；制图网格底纹覆盖层 `9999`（`pointer-events: none`）。

## 6. 版式与区块规范

- 全站页头：粘性置顶，底边 1px 细线；左侧仅 40px 印章字标（链接回首页），不显示姓名文字；右侧导航四项（项目 / 关于 / 技能 / 联系），`--font-sans`、`1.0625rem`（17px）/ 500，当前项 700 并在文字下方加 2px `--color-accent` 短线；窄屏折叠为 44×44 菜单按钮，展开后的菜单项同为正文字体 17px。
- 首页紧凑刊头（v2.0）：位于页头下方、`#projects` 上方，`.masthead` 容器内 12 栏网格，上下内边距 `clamp(24px, 2.5vw, 32px)`，底部 1px `--color-ink`；1440 宽下整区高约 120–160px。左侧 8 栏为 `h1` 姓名（`--font-sans` 900、`clamp(2rem, 3.2vw, 2.75rem)`、行高 1.15）与其下定位行 `site.title`（`--font-sans` 400、`--fs-body`、行高 1.6、`--color-ink-2`）；右侧 4 栏为图签表，两行两列：标签「卷期」「年份」用 `--fs-small` 500 `--color-ink-2`，值 `site.issue.volume` 与 `site.issue.year` 用 `--font-mono` 500 `--color-ink`，表顶 1px `--color-ink`、行间 1px `--color-rule`。小于 768px 纵向堆叠（姓名 → 定位行 → 图签）。刊头是首页唯一 `h1`，不含链接与按钮，不展示 `tagline`、`bio`、`facts`。
- 首页作品条目（v2.0 修订）：页头之后依次是紧凑刊头与作品列表；刊头之后直接是第一个作品条目，列表无版块标题行。所有项目同一版式、同等分量、按数组顺序纵向排列。每个条目 12 栏网格：封面 7 栏（≥1024px）、信息 5 栏；768–1023px 为 6:6；<768px 纵向堆叠（封面 → 元信息行 → 标题 → 摘要 → 标签 → 指标 → 查看项目）。条目的栏目间距 `clamp(32px, 5vw, 72px)`，上下内边距 `clamp(40px, 5vw, 64px)`，相邻条目之间 1px `--color-rule` 细线。封面：16:9、1px `--color-rule` 细线框、容器 `overflow: hidden`，不加角标与衬块。
- 作品条目信息栏：自上而下为元信息行（图号 `project.index` 用 `--font-mono` 500 `--fs-label` `--color-accent-ink`；分类与年份用 `--font-sans` 500 `--fs-small` `--color-ink-2`；三项同行，以 1px `--color-rule` 竖线分隔，不再使用大号装饰编号）；标题（`--font-sans` 700、`clamp(1.75rem, 2.4vw, 2.125rem)`、行高 1.3、`text-wrap: balance`）；摘要（`--fs-lead`、`--color-ink-2`）；全部标签（`--font-sans` 500 `0.8125rem`、`--color-ink-2`，项间 1px 竖线，无底色无圆角）；前 3 项指标（顶部 1px `--color-ink`、底部 1px `--color-rule`、三列，数值 `--font-display` 600 + 等宽单位，中文标签无衬线 `--fs-small` `--color-ink-2`；为空时不渲染）；「查看项目 →」文字链接（`--font-sans` 500、`--fs-lead`，`--color-ink`，底部 1px 细线，20px 箭头随 hover 右移 4px）。
- 关于页（v2.0 修订）：12 栏网格，左 4 栏、右 8 栏，区块下内边距 `clamp(40px, 5vw, 72px)`。左栏自上而下为 `h1` 姓名（`--font-sans` 900、`--fs-h2`、行高 1.2）、`facts` 小表（顶部 1px `--color-ink`，行间 1px `--color-rule`，中文标签 `--fs-small` 500 `--color-ink-2`，值为 `--fs-small` `--color-ink`）；v2.0 起正文不再放置印章字标。右栏为 `site.tagline` 导语（`--font-sans` 700、`--fs-lead`、1px `--color-rule` 分隔）与 `bio` 段落，首段使用 `--fs-lead`，其余 `--fs-body`。页尾「查看项目 →」文字链接回 `/#projects`，样式与首页一致（`--font-sans` 500、`--fs-lead`、20px 箭头）。
- 技能账本（v2.0 修订）：标题行 `.skills-head` 顶部 1px `--color-ink`、底部 1px `--color-rule`，标题「技能」为 `--font-sans` 700 `--fs-h2`。每个分组一行，顶部 1px `--color-rule`，上下内边距 24px；左侧（3 栏）为两位等宽序号（`--color-accent-ink`）与无衬线组名（`--fs-h3` 700）；右侧（9 栏）条目网格 ≥1024px 为 3 列、768–1023px 为 2 列、<768px 为 1 列，条目名称 `--font-sans` 500 `1rem`，note 为 `--fs-small` `--color-ink-2`，条目底部 1px `--color-rule`。
- 详情页 Hero（v2.0 修订）：编号块（`--fs-index`，底色 `--color-paper-deep`，底边 4px `--color-accent`）置于标题上方；hero 网格在 1440 宽下约为 1.6:1，标题 `h1` 使用 `--fs-h1`（上限 4rem）与 900 字重，`max-width: 9.5em`、`text-wrap: balance`、`overflow-wrap: break-word`；元信息用两列小表（中文标签 `--fs-small` 500 `--color-ink-2`，值 `--fs-small` `--color-ink`，行间 1px `--color-rule`）；副标题、标签、演示 / 仓库描边按钮依次排列。
- 详情页栏目标题：只显示「两位等宽编号 + 中文标题」（如 `03 背景与思路`），编号 `--font-mono` `--color-accent-ink`，标题 `--font-sans` 700 `--fs-h2`；区块显示顺序为 界面截图 → 背景与思路 → 技术架构 → 量化成果 → 复盘，编号按可见区块连续递增（隐藏区块不占号、后续自动前移）。
- 架构图：每层一个横向分组，层标签居左（`--fs-small` `--color-ink-2`），节点为直角方框（1px `--color-rule`，纸底），节点标题 `--font-sans` 700，note 为 `--fs-small` `--color-ink-2`；`emphasis` 节点用 `--color-accent` 边框与浅制图蓝底（不超过 10% 面积），标题 `--color-accent-ink`；层间向下箭头为细线加箭头头部。
- 指标与图表：指标卡片以细线分隔，序号用等宽小字，数值用 `--fs-num`，中文标签与口径说明用无衬线；图表区纸底无边框，网格线为 `--color-rule`，坐标与图例文字为无衬线 `--color-ink-2`。
- 联系区与页脚：`--color-ink` 底、`--color-paper` 字；大号邮箱为视觉焦点（`--font-display` 600，hover 转为 `--color-accent-on-dark`）；联系列表只列出主邮箱以外的联系项（不重复主邮箱），无其余项时不渲染列表；联系标签为无衬线 `--fs-small` 500 `--color-muted-on-dark`，值为 `--fs-small`；简历按钮为直角描边；底部 colophon 为等宽小字。
- 纵向节奏：桌面端区块间距 96–160px，移动端 64–96px。

## 7. 组件视觉状态

| 元素 | 默认 | hover | focus-visible | 禁用 / 当前 |
|---|---|---|---|---|
| 文本链接 | `--color-ink`，1px 下划线（`--color-rule`），`text-underline-offset: 4px` | 文字转 `--color-accent-ink`，下划线滑入为 `--color-accent` | `outline: 2px solid var(--color-accent)`，`outline-offset: 2px` | 当前导航项加粗并带制图蓝短下划线 |
| 描边按钮（在线演示、仓库、简历下载等） | 透明底、1px `--color-ink` 边框、直角、内边距 10px 18px、`--font-sans` 0.9375rem / 500（v2.0 由等宽 12px 大写改为无衬线 15px） | 底色变 `--color-ink`，文字变 `--color-paper` | 同焦点环 | `opacity: 0.4`，`cursor: not-allowed` |
| 图标按钮（菜单） | 44×44 触达区，1px 细线边框 | 底色 `--color-paper-deep` | 同焦点环 | — |
| 页头导航项 | 正文字体 17px / 500，`--color-ink` | 文字转 `--color-accent-ink` | 同焦点环 | 当前项 700、文字下方 2px `--color-accent` 短线；同一时刻仅一项 |
| 作品条目封面（v2.0 沿用） | 16:9 封面，1px 细线框，容器 `overflow: hidden` | 在允许动效时图片 `scale(1.02)`（仅在 `prefers-reduced-motion: no-preference` 下生效） | 同 hover 效果加焦点环 | `prefers-reduced-motion: reduce` 时不缩放 |
| 作品条目行（v2.0 修订） | 元信息行（图号 + 分类 + 年份）+ 标题 + 摘要 + 标签 + 前 3 项指标 + 查看项目 | 标题与「查看项目」转 `--color-accent-ink`，下划线转 `--color-accent`，箭头右移 4px；不改变条目尺寸与位置 | 同 hover 效果加焦点环 | — |
| 标签 | 无衬线 0.8125rem / 500，项间以细竖线分隔，无底色、无圆角 | — | — | — |
| 卡片 / 图片 | 直角、无阴影、无边框或 1px 细线，图注在下（无衬线 `--fs-small` + 等宽序号） | — | — | — |
| 上一个 / 下一个切换 | 无衬线小标签 + 方向箭头 + 大号无衬线项目标题（`--fs-h3` 700） | 标题转 `--color-accent-ink`，箭头沿方向移动 4px | 同焦点环 | 仅 1 个项目时整块不渲染 |

## 8. 图标规范

来源：线性图标取自 Iconoir（https://iconoir.com ，MIT 许可）；品牌标志取自 Simple Icons（https://simpleicons.org ，CC0 许可）。全部以 SVG 路径形式内联在 `src/components/icons/index.js`，文件头部保留来源与许可注释；不使用图标字体、运行时 CDN 或 emoji。

| 图标名 | 来源 | 线型 / 填充 | 用途 |
|---|---|---|---|
| `arrow-right` | Iconoir | 线性 | 下一个项目、前进 |
| `arrow-left` | Iconoir | 线性 | 上一个项目、返回 |
| `arrow-up-right` | Iconoir | 线性 | 外链（在线演示、仓库） |
| `download` | Iconoir | 线性 | 简历下载按钮 |
| `mail` | Iconoir | 线性 | 邮箱联系项 |
| `github` | Simple Icons | 填充 | GitHub 联系项 |
| `link` | Iconoir | 线性 | 通用链接、未知图标回退 |
| `chevron-down` | Iconoir | 线性 | 菜单展开指示、向下滚动提示 |
| `menu` | Iconoir | 线性 | 打开折叠菜单 |
| `close` | Iconoir | 线性 | 关闭折叠菜单 |

规则：线性图标统一 24 网格、`stroke="currentColor"`、`stroke-width="1.5"`、`stroke-linecap="round"`、`stroke-linejoin="round"`；尺寸只允许 16、20、24；与文字并排时间距 8px；纯装饰图标 `aria-hidden="true"`。新增图标须先更新图标枚举与本表，并注明来源与许可。

## 9. 标志、纹理与装饰

- 印章字标 `SealMark`：`--color-accent`（制图蓝）方形底、`--color-paper` 文字、`--font-sans` 900（v2.0 由衬线改为无衬线），字高约为边长的 0.52 倍；文字取 `site.name` 首字符；`size` 默认 40，仅用于页头；v2.0 起关于页正文不再使用 72px 印章。
- 站点图标 `public/favicon.svg`：与 `SealMark` 同一设计（制图蓝底纸白字），32×32 视图内居中单字，确保 16px 下仍可辨认。
- 制图网格底纹（v2.0）：`body::after` 固定覆盖全屏，24px 间隔（`--grid-step`）横竖各 1px 细线，颜色 `rgba(20, 24, 28, 0.04)`，`pointer-events: none`，`z-index: 9999`；取代 v1.x 的纸张噪点纹理；叠加后文字对比度仍须满足第 12 节要求。
- 图号、细线与图注为唯一装饰手段；不下载外部纹理或装饰图片。

## 10. 动效规范

| 动效 | 触发 | 时长 | 缓动 | 属性 | reduced-motion 下 |
|---|---|---|---|---|---|
| 微交互（链接、按钮 hover） | hover、focus | 160ms | ease-out | color、border-color、transform（2–4px） | 即时生效，无过渡 |
| 封面缩放 | 作品条目封面 hover、focus-visible | 480ms | cubic-bezier(0.22, 1, 0.36, 1) | 封面图片 `scale(1.02)`，容器裁切，不改变布局；仅 `prefers-reduced-motion: no-preference` 时生效 | 规则不生效，不缩放 |
| 滚动显隐 `v-reveal` | 进入视口（阈值 0.15，只触发一次） | 480ms | cubic-bezier(0.22, 1, 0.36, 1) | opacity 0 到 1、translateY(16px 到 0)；同类元素错峰 60ms | 不添加初始隐藏态，内容直接可见 |
| 路由切换 | 路由变化 | 离开 160ms，进入 240ms | ease-out | opacity、translateY(12px 到 0) | 无过渡，直接切换 |
| 折叠菜单展开 | 点击菜单按钮 | 200ms | ease-out | opacity、translateY(-4px 到 0) | 直接显示与隐藏 |
| 图表入场 | 图表挂载或数据更新 | 600ms（ECharts 默认） | 默认 | 柱或线生长 | `animation: false`，直接显示最终态 |

实现约束：

1. 滚动显隐的初始隐藏样式只在脚本成功初始化后通过类名（如 `.reveal-ready`）生效，确保脚本未加载或 `prefers-reduced-motion: reduce` 时内容始终可见。
2. 全局 `@media (prefers-reduced-motion: reduce)` 规则把所有过渡与动画时长压到 `0.01ms` 并关闭动画；`scrollBehavior` 在减少动效时使用 `auto`。
3. 禁止自动播放、循环跳动、闪烁与超过 600ms 的装饰性动画。

## 11. 图片规范

| 类型 | 建议尺寸 | 比例 | 格式 | 体积上限 | 说明 |
|---|---|---|---|---|---|
| 封面 `cover` | 1600×900 | 16:9 | webp 优先，jpg 可用 | 400KB | 首页作品条目与详情 Hero 共用 |
| 截图 `gallery` | 1600×900 或 1500×1000 | 16:9 或 3:2 | webp 优先，jpg 可用 | 每张 300KB | `ratio` 字段声明比例 |
| 占位图 | 不限 | 16:9 或 3:2 | SVG | 不限 | 仅开发与示例阶段使用，上线前替换 |
| 简历 | A4 | — | PDF | 2MB | 命名 `resume.pdf` 放于 `public/` |

规则：文件名小写 kebab-case（如 `cover.webp`、`shot-01.webp`）；截图须隐去真实密钥、手机号等隐私信息；每张图片必须有 `alt`，封面首屏可 `eager` 加载，其余 `loading="lazy"`；图片上不叠加 emoji 或水印文字。占位图（v2.0）：无文字、无「PLACEHOLDER」字样与黑色顶栏，采用新色板（图纸白 / 图版灰底，石墨黑与制图线勾线，制图蓝点缀不超过 5%）的极简线框界面示意。

## 12. 无障碍

- 对比度：正文与次级文字不低于 4.5:1；大号文字（24px 及以上，或 18.66px 及以上加粗）与图形对象不低于 3:1；本项目关键色对见第 3 节，`--color-accent` 在纸白上约 6.2:1，大小文字均可用。
- 语义结构：`header`、`nav`、`main`、`footer`、`section` 配合 `h1` 至 `h3` 层级（首页唯一 `h1` 为刊头中的姓名）；页面第一个可聚焦元素为「跳到主要内容」链接，指向 `#main`。
- 键盘：所有交互元素使用原生 `a` 或 `button`；Tab 顺序与视觉顺序一致；`focus-visible` 时显示 2px 制图蓝轮廓、偏移 2px，禁止无替代的 `outline: none`。
- 当前项：页头导航当前项除视觉高亮外，对路由类导航项（「关于」「技能」）设置 `aria-current="page"`；锚点类导航项以高亮样式与 `aria-current="location"` 标识。
- 非文本内容：装饰图标与分隔线 `aria-hidden="true"`；图表容器 `role="img"` 并带 `aria-label`；架构图使用 `figure` 与 `figcaption`。
- 动效与语言：尊重 `prefers-reduced-motion`；无自动播放与闪烁；`<html lang="zh-CN">`。

## 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-29 | Dev | 初稿：设计原则、反 AI 味清单、色彩与字体令牌、网格与断点、版式、组件状态、图标、动效、图片与无障碍 |
| v1.1 | 2026-12-29 | Dev | 首页改版与关于页：新增 `--fs-role`；新增全站页头、封面故事、全部作品网格、关于页、技能账本版式；组件状态表以页头导航项、封面故事封面、项目卡片替换原索引行；新增封面缩放动效；更新印章使用尺寸 |
| v1.2 | 2026-12-29 | Dev | 首页版式调整：删除 `--fs-role`；以「首页作品条目（纵向大图）」替换封面故事与全部作品网格；状态表以作品条目封面、作品条目行替换；封面缩放统一为 1.02 且仅在允许动效时生效 |
| v1.3 | 2026-12-29 | Dev | 首页作品条目「查看项目 →」链接放大：由等宽小字（`--fs-label`）改为 `--font-sans` 500、`--fs-lead`（与摘要同字号），箭头由 16px 改为 20px |
| v1.4 | 2026-12-29 | Dev | 页头导航字号由等宽 12px 放大为正文 17px / 500（当前项 700）；项目详情页区块顺序调整为 界面截图 → 背景与思路 → 技术架构 → 量化成果 → 复盘，编号按可见区块连续编号；详情页栏目标题去掉英文小字标签 |
| v1.5 | 2026-12-29 | Dev | 关于页技能区标题去掉 `/ SKILLS` 英文小字，只保留中文标题「技能」 |
| v2.0 | 2026-12-29 | Dev | 视觉体系由「杂志编辑风」整体更换为「工程图册」：色板改为图纸白 / 石墨黑 / 制图蓝，字族改为 Noto Sans SC + Archivo + IBM Plex Mono（删除 `--font-serif`），纸张噪点改为 24px 制图网格底纹；新增首页紧凑刊头；首页编号降为图号小字；关于页移除正文印章、技能条目改 3 / 2 / 1 列；详情页标题平衡折行与编号块样式；页脚联系去重；占位图重绘为无文字线框示意；按钮与标签改为无衬线。实现对齐：刊头上下内边距为 `clamp(24px, 2.5vw, 32px)`，详情页标题增加 `max-width: 9.5em` |
