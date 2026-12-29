# 测试验收清单

| 项目 | 内容 |
|---|---|
| 文档编号 | TAC-20261229-01 |
| 版本 | v1.3 |
| 状态 | 已确认 |
| 日期 | 2026-12-29 |
| 维护人 | Dev（执行与结果记录由 QA 角色负责） |
| 关联方案 | [个人作品集网站 技术方案](../specs/2026-12-29-portfolio-site.md)、[视觉改版（工程图册）与首页刊头 技术方案](../specs/2026-12-29-visual-refresh.md) |

## 1. 使用说明

- 本清单把技术方案第 10 节的验收标准 AC-01 至 AC-24 展开为 50 条可执行用例 TC-01 至 TC-50，编号与方案第 11 节一一对应。
- 执行角色：QA（独立测试角色，只读业务代码，不修改业务代码与验收标准）。
- 结果记录：每条用例的通过 / 失败 / 阻塞结论写入 QA 自己的测试报告（`docs/qa/reports/`），失败项在 `docs/qa/bugs/` 开缺陷单；本清单不填写结果，也不由 QA 直接修改。发现用例描述有误时反馈给 Dev 修订本清单。
- 需要临时修改数据的用例（TC-18、TC-21、TC-24、TC-25、TC-35 的第二步、TC-41、TC-43 的第二步、TC-46 的第二步、TC-48 的第二步与第三步），一律在仓库的临时副本或临时分支中操作，不提交改动、不影响 `main`。
- v1.1 变更说明：首页改版（封面故事 + 卡片网格）、关于与技能移至 `/about`、页头统一为仅印章 + 四项导航；受影响用例已改写（TC-03、04、10、11、12、13、28、29、30、33、34），新增 TC-36 至 TC-41。
- v1.2 变更说明：首页取消封面故事与「全部作品」分区，所有项目以同一版式的纵向大图条目按数组顺序从上到下排列；移除首页角色大字且不设标题行。受影响用例已改写（TC-03、04、10、11、12、13、30、32、40、41），TC-40 不再需要临时副本，TC-41 仍需临时副本。
- v1.3 变更说明：视觉体系改为「工程图册」（图纸白、石墨黑、制图蓝；Noto Sans SC + Archivo + IBM Plex Mono；制图网格底纹），首页新增紧凑刊头，首页编号改为图号小字，关于页移除正文印章与技能改 3 / 2 / 1 列，页脚联系去重，详情页标题平衡折行，占位 SVG 重绘。受影响的已有用例已改写（TC-03、11、30、31、36、39），新增 TC-42 至 TC-50。

## 2. 通用前置条件

| 代号 | 内容 |
|---|---|
| P1 | 已完成 `npm ci` 与 `npm run build`，并在仓库根目录运行 `npm run preview`，站点运行于 `http://localhost:4173`；数据为基线：2 个示例项目 `ai-knowledge-agent`、`flash-order-system`，每个项目 1 张封面、3 张截图、3 个指标、2 张图表 |
| P2 | Chrome 或 Edge 最近版本，已打开 DevTools（Console、Network、设备工具栏） |
| V1 | 视口 mobile：375×812 |
| V2 | 视口 tablet：768×1024 |
| V3 | 视口 desktop：1440×900 |
| DATA | 已阅读 `src/data/site.js` 与 `src/data/projects.js` 的当前内容，作为文本与数据比对的基准；已阅读[接口契约](01-interface-contract.md)第 2 节 |

## 3. 用例矩阵

| 编号 | 对应 AC | 前置条件 | 操作步骤 | 预期结果 | 边界 / 备注 |
|---|---|---|---|---|---|
| TC-01 | AC-01 | 仓库干净副本；P1 之前执行 | 1) 删除 `node_modules/` 与 `dist/`；2) 执行 `npm ci`（无锁文件时 `npm install`）；3) 执行 `npm run build`；4) 不清理再次执行 `npm run build` | 安装与两次构建退出码均为 0；终端无 Error | 不清理直接重建也应成功 |
| TC-02 | AC-01 | TC-01 通过 | 1) 列出 `dist/` 内容；2) 查看 `dist/_redirects`；3) 查看 `dist/assets/` | `dist/` 含 `index.html`、`_redirects`、`assets/`、`images/`、`favicon.svg`、`resume.pdf`；`_redirects` 内容匹配 `^/\*\s+/index\.html\s+200$`；`assets/` 含 `.js`、`.css`、`.woff2` 文件 | — |
| TC-03 | AC-02 | P1、P2、V3、DATA | 1) 打开 `http://localhost:4173/`；2) 确认页面含页头（左侧仅印章、右侧四项导航）、紧凑刊头（`.masthead`）、`#projects` 作品列表与 `#contact` 联系区；3) 核对刊头可见 `site.name`（`h1`）、定位行 `site.title` 原文、`VOL.01` 与 `2026`，且首页文本不含 `site.tagline` 原文、「关于」「技能栈」以及版块标题（如「作品」「全部作品」）；4) 确认 `#projects` 内第一个元素即第一个作品条目、其上方没有版块标题行，且刊头之后紧接第一个作品条目；5) 在页头点击「项目」「联系」；6) 控制台执行 `document.documentElement.lang` | 首页返回 200；区域与文本均符合；刊头位于页头下方；点击「项目」「联系」后 hash 分别变为 `#projects`、`#contact` 并滚动到对应区块；输出 `zh-CN` | 「项目」定位到第一个作品条目且不被页头遮挡；页头可见文本中无 `site.name` 全称（姓名只出现在刊头） |
| TC-04 | AC-02 | P1、P2 | 1) 新标签页打开 `http://localhost:4173/#projects`；2) 新标签页打开 `http://localhost:4173/#skills` 并查看页面与 Console | 1) 加载后定位到作品列表，第一个作品条目标题在页头下方完整可见；2) 不报错、Console 无 Error（该页无此元素，允许回到顶部） | — |
| TC-05 | AC-03 | P1、P2 | 1) 打开 `/projects/ai-knowledge-agent` 并按 F5；2) 打开 `/projects/flash-order-system` 并按 F5 | 两个地址均返回 200 并渲染对应项目标题与内容；刷新后仍正常显示，不出现 404 页 | 两个项目都要执行 |
| TC-06 | AC-03 | P1、P2 | 打开 `/projects/ai-knowledge-agent/`（带尾斜杠） | 正常渲染同一项目详情，不出现 404 页 | — |
| TC-07 | AC-04 | P1、P2；当前在项目 01 详情页 | 1) 点击下一个；2) 在项目 02 详情页点击上一个 | 1) 进入 `/projects/flash-order-system`，标题、编号、内容变为项目 02；2) 回到项目 01 | 按钮方向与图标一致 |
| TC-08 | AC-04 | P1、P2 | 1) 在最后一个项目 02 点击下一个；2) 在第一个项目 01 点击上一个 | 1) 回到项目 01；2) 进入项目 02；均正常渲染无报错 | 首尾循环回绕 |
| TC-09 | AC-04 | P1、P2 | 1) 详情页按 `ArrowRight`；2) 按 `ArrowLeft`；3) 回到首页按两个方向键；4) 打开 404 页按两个方向键 | 1) 进入下一项目；2) 回到上一项目；3) URL 不变、无报错；4) URL 不变、无报错 | 首页方向键仍可正常滚动页面 |
| TC-10 | AC-04 | P1、P2、V3、DATA | 1) 在项目 01 详情页滚动到页面底部；2) 点击下一个；3) 对照首页作品列表中对应条目的编号与标题 | 切换后 `window.scrollY` 为 0 或接近 0；Hero 编号与标题为新项目且与首页对应作品条目一致 | 仅 1 个项目时切换区不渲染：代码审查确认，条件允许时用单项目副本验证 |
| TC-11 | AC-05 | P1、P2、V3、DATA | 1) 打开首页查看 `#projects`；2) 核对条目数量与从上到下的顺序；3) 逐条核对字段 | 条目共 2 条，从上到下依次为 `01` `ai-knowledge-agent`、`02` `flash-order-system`；每条含 16:9 封面、元信息行（图号为等宽小字，与分类、年份同行，三项以 1px 竖线分隔；不再出现大号装饰编号）、标题、摘要、全部标签、前 3 项指标（与各自 `metrics` 前 3 条一致）与「查看项目」入口 | 指标按数据顺序；两条字段均完整 |
| TC-12 | AC-05 | P1、P2、DATA | 1) 点击第一条（`ai-knowledge-agent`）封面；2) 返回后点击第一条标题；3) 返回后用键盘聚焦第一条「查看项目」并按 Enter；4) 对第二条（`flash-order-system`）重复第 1 步 | 均进入对应 `/projects/<slug>` 且内容匹配 | 三个入口都可聚焦并有焦点轮廓 |
| TC-13 | AC-05 | P1、P2、V3、DATA | 1) 检查 `#projects` 内只有一个作品列表，条目数为 2；2) 查找是否存在「封面故事」「全部作品」等分区标题或第二组项目区域；3) 核对相邻条目之间的分隔线与两条的版式 | 只有一个作品列表，无任何分区标题或第二组项目区域；相邻条目之间有 1px 细线分隔；两条的封面位置与尺寸、信息栏字号和元素顺序完全一致，第二条没有卡片网格、错落偏移或不同尺寸 | — |
| TC-14 | AC-06 | P1、P2 | 打开 `/projects/not-exist`，查看页面、`document.title` 与 `location.pathname` | 显示 404 页与返回首页链接；title 含 `404`；pathname 保持 `/projects/not-exist`；Console 无未捕获异常 | — |
| TC-15 | AC-06 | P1、P2 | 1) 打开 `/foo/bar`；2) 点击 404 页的返回首页链接 | 1) 显示 404 页；2) 回到首页并正常渲染 | — |
| TC-16 | AC-07 | P1、P2、DATA | 1) 打开详情页滚动到架构图；2) 逐层核对层标签、节点标题与 note；3) 查看 emphasis 节点样式 | 全部层标签、节点标题、note 文本可见且顺序与数据一致；emphasis 节点与普通节点样式明显不同 | 两个项目都检查 |
| TC-17 | AC-07 | P1、P2、V3、V1 | 1) V3 下查看架构图；2) V1 下查看架构图并执行 `document.documentElement.scrollWidth <= window.innerWidth` | 1) 各层自上而下，同层节点横向排列，层间有向下箭头；2) 节点纵向堆叠，表达式为 true，无横向溢出 | — |
| TC-18 | AC-07 | 临时副本 | 1) 在副本中依次把某项目的 `architecture.layers` 改为 6 层、改为某层 7 个节点、改为某层 2 个 `emphasis: true`；2) 每种情况运行 `npm run check:content`；3) 用超限数据构建并预览该详情页 | 三种情况脚本均退出码 1 并指出 `architecture.layers`；页面不白屏，Console 无未捕获异常 | 边界用例，仅在副本中操作 |
| TC-19 | AC-08 | P1、P2、DATA | 1) 打开任一含 2 张图表的项目详情页；2) 核对 canvas 数量、标题与 note；3) 检查系列颜色（目视或读取 canvas 像素），对照设计规范色板 | canvas 数量等于该项目 `charts` 条数（2）；标题与 note 可见；系列颜色为 `#C63D22`、`#16130F` 等主题色，不出现 `#5470c6` | 多系列时图例可见 |
| TC-20 | AC-08 | P1、P2、V3、V1 | 1) V3 下打开详情页滚动到图表，记录 canvas 显示宽度与容器宽度；2) 调整窗口到 V1 再回到 V3，每次比较 canvas 与容器宽度 | 每次 canvas 宽度等于容器宽度（误差不超过 1px），图表不被裁切，无横向溢出 | 滚动回图表区确认 resize 已生效 |
| TC-21 | AC-08 | 临时副本 | 1) 把某图表 `series` 改为 `[]`，另一图表 `x` 改为 `[]`；2) 预览详情页并查看 Console 与该图表位置 | 页面不抛错，Console 无 Error；两处均显示「暂无图表数据」 | 边界用例，仅在副本中操作 |
| TC-22 | AC-08 | P1、P2 | 1) 在 DevTools 渲染面板模拟 `prefers-reduced-motion: reduce`（或系统开启减少动态效果）；2) 刷新详情页查看图表；3) 确认动画已关闭（ECharts 实例 option 的 `animation` 为 false，或目视无生长动画） | 图表直接显示最终状态，无柱或线生长动画 | 可与 TC-32 在同一环境连续执行 |
| TC-23 | AC-09 | P1 | 1) 执行 `npm run check:content`；2) 执行 `npm run check:content -- --release`；记录退出码与输出 | 1) 退出码 0，摘要为「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」；2) 退出码 1，并列出两个示例项目 slug 与 `sample` 提示 | 基线为 2 个示例项目 |
| TC-24 | AC-09 | 临时副本 | 在副本中每次只引入一个错误并运行 `npm run check:content`：1) 两个项目 slug 相同；2) 某图表 `x` 与 `data` 长度不一致；3) 删除某项目 `summary`；4) `cover.src` 指向不存在的文件；5) 文案中加入一个 emoji 字符；6) `links.repo` 改为 `ftp://example.com` | 六种情况退出码均为 1；错误信息包含项目下标或 slug 与字段路径（如 `projects[0](ai-knowledge-agent).charts[1].series[0].data`） | 每次只引入一个错误 |
| TC-25 | AC-10 | 临时副本 | 1) 把项目 02 的 `gallery`、`metrics`、`charts` 改为 `[]`，`links` 改为 `{}`，预览其详情页；2) 另把 `links` 改为只缺 `demo`，再预览 | 1) 界面截图、量化成果、演示与仓库按钮均不渲染且无空白占位；Hero、背景、思路、架构图、复盘、切换区正常；Console 无 Error；2) 仓库按钮仍显示 | 边界用例，仅在副本中操作 |
| TC-26 | AC-11 | 仓库与已构建产物 | 1) 对 `src/`、`index.html` 等文本源文件执行 emoji 扫描（正则 `\p{Extended_Pictographic}`）；2) 对 `dist/` 的 js、css、html 执行同一扫描；3) 运行 `npm run check:content` | 三次均无匹配；校验退出码 0 | — |
| TC-27 | AC-11 | P1、P2 与 `dist/` | 1) 执行 `grep -rE "fonts\.googleapis\|fonts\.gstatic\|cdn\.jsdelivr\|unpkg\.com\|cdnjs" dist/`；2) preload 层面在 Network 勾选 Disable cache 后刷新首页与详情页，按域名过滤；3) 查看 `src/components/icons/index.js` 头部注释 | 1) 无匹配；2) 请求全部为 `localhost:4173` 同源；3) 含 Iconoir（MIT）与 Simple Icons（CC0）来源及许可注释，图标以内联 svg 渲染 | 命令中的管道符在表格内已转义，执行时去掉反斜杠 |
| TC-28 | AC-12 | P1、P2、V1、V2、V3 | 分别在三个视口下打开首页、`/about`、项目 01 详情页、项目 02 详情页，每次执行 `document.documentElement.scrollWidth <= window.innerWidth` | 12 次均为 true | 另测 320px 宽度下首页、`/about` 与一个详情页同样为 true |
| TC-29 | AC-12 | P1、P2、V1 | 1) 打开首页，点击菜单按钮并依次点击四个导航项；2) 在 `/about` 展开菜单并点击「技能」；3) 在详情页展开菜单并点击「关于」；4) 在 404 页展开菜单并点击「项目」 | 每次菜单均能展开（`aria-expanded="true"`）并跳转到对应目标，跳转后菜单收起；展开的菜单不遮挡目标内容 | 四项导航覆盖 项目、关于、技能、联系 |
| TC-30 | AC-13 | P1、P2 | 1) 在首页、`/about` 与详情页执行 `Array.from(document.images).every(i => i.alt.trim().length > 0)`；2) 从首页顶部连续按 Tab，记录经过的元素与焦点样式；3) 在详情页与 404 页抽查 Tab 顺序 | 1) 全部输出 true；2) 依次经过跳转主内容链接、印章字标、四项导航（刊头不含可聚焦元素），然后第一条的封面、标题、「查看项目」，再第二条的封面、标题、「查看项目」，最后联系链接与简历按钮，每个焦点元素都有可见轮廓（2px 制图蓝 `#1E4BD8`）；3) 字标、导航项、切换按钮、联系链接与简历按钮均可达且有焦点轮廓 | 详情页与 404 页同样检查 |
| TC-31 | AC-13 | P1、P2 | 用对比度工具或 DevTools 取色检查：`--color-ink-2` 对 `--color-paper`、`--color-ink` 对 `--color-paper`、`--color-paper` 对 `--color-ink`、`--color-muted-on-dark` 对 `--color-ink`、`--color-accent-on-dark` 对 `--color-ink`、`--color-accent-ink` 对 `--color-paper`、`--color-accent` 对 `--color-paper` | 七组均不低于 4.5:1（设计规范 v2.0 参考值分别约 6.4、16.0、16.0、8.3、7.9、9.1、6.2:1） | 可与设计规范 v2.0 第 3 节参考值对照 |
| TC-32 | AC-13 | P1、P2 | 1) 开启 `prefers-reduced-motion: reduce` 后刷新首页；2) 不滚动与逐段滚动，检查 `v-reveal` 区块是否可见；3) 进入 `/about` 与详情页并滚动到底部；4) 在首页 hover 第一条与第二条作品条目的封面并读取图片 `transform`；5) 关闭 reduce（`no-preference`）后刷新首页，再次 hover 作品条目封面并读取 `transform` | 1) 无淡入与位移动画；2) 所有区块直接可见，没有内容因初始透明而消失；3) 页面全部内容可见，图表为最终态；4) `transform` 为 `none`，封面不缩放；5) `transform` 为 `matrix(1.02, 0, 0, 1.02, 0, 0)`（scale 1.02） | 可与 TC-22 在同一环境连续执行；步骤 5 为 BUG-002 反向回归 |
| TC-33 | AC-14 | P1、P2、DATA | 1) 读取首页 `document.title` 与 `meta[name=description]`；2) 进入项目 01 再切到项目 02，每次都读取两者；3) 进入 `/about` 读取两者；4) 进入 404 页读取 title | 1) title 等于 `site.seo.title`，description 等于 `site.seo.description`；2) 依次为「项目 01 标题 — 姓名」「项目 02 标题 — 姓名」，description 等于对应 `summary`；3) title 为「关于 — 姓名」，description 为「关于 姓名：角色标题。个人简介与技能栈。」；4) title 含 `404` | 与数据文件及接口契约第 4 节逐字对照；同时确认 `og:title` 与 `og:description` 同步更新 |
| TC-34 | AC-14 | P1、P2 与源码 `index.html` | 1) 查看 `index.html` 的 `html lang`、favicon link、`og:title`、`og:description`、`og:type`；2) 新标签页直接打开 `/projects/flash-order-system` 与 `/about`，首屏即查看 title | 1) 上述元信息全部存在，`lang="zh-CN"`；2) 首屏 title 分别为「高并发订单系统 — 姓名」与「关于 — 姓名」，均不先显示首页标题 | 可用无头浏览器的首帧 title 记录方式验证 |
| TC-35 | AC-14 | P1、P2；临时副本 | 1) 点击简历按钮并查看下载结果；2) 在副本中把 `site.resume.available` 改为 `false` 并预览首页与详情页页脚 | 1) 得到 `/resume.pdf`，状态 200 且为有效 PDF；2) 首页与页脚均不出现简历按钮，无指向 `/resume.pdf` 的链接 | P-09 未替换前，占位 PDF 可下载也算通过 |
| TC-36 | AC-15 | P1、P2、DATA | 1) 直达 `/about` 并刷新；2) 核对 `#about` 区内容；3) 核对 `#skills` 区内容与顺序 | 1) 返回 200 并正常渲染，不出现 404；2) `#about` 区含无衬线 `h1`（文本为 `site.name`，字号约 40px）、`site.tagline` 原文、全部 `bio` 段落原文、全部 `facts` 的 label 与 value；`#about` 区内没有 `.seal-mark`（页头 40px 印章仍在页头）；3) `#skills` 区按 `skills` 顺序渲染全部 4 组，每组显示两位序号（01–04）、组名、全部条目的名称与 note | 另测 `/about/`（尾斜杠）正常渲染；Console 无 Error |
| TC-37 | AC-15 | P1、P2 | 1) 打开 `/about`，点击页头「关于」；2) 点击页头「技能」；3) 新标签页直接打开 `/about#skills`；4) 在 `/about` 页尾点击「查看项目」 | 1) hash 为 `#about` 并滚动到简介区；2) hash 为 `#skills` 并滚动到技能区；3) 加载后定位到技能区；4) 回到首页 `/` 并定位到 `#projects` 精选作品区 | — |
| TC-38 | AC-16 | P1、P2、V3、DATA | 分别在首页、`/about`、项目 01 详情页、404 页检查页头：1) 左侧字标内容；2) 右侧导航文本与顺序；3) 依次点击「项目」「关于」「技能」；4) 点击「联系」 | 1) 左侧仅有印章字标（无 `site.name` 文字），字标链接到 `/`；2) 导航依次为 项目、关于、技能、联系；3) 各页点击后分别到达 `/#projects`（首页内为 `#projects`）、`/about#about`（pathname 为 `/about`）、`/about#skills`；4) 滚动到页脚 `#contact` | 四个页面都要检查 |
| TC-39 | AC-16 | P1、P2 | 1) 首页查看导航高亮；2) 打开项目详情页查看高亮；3) 打开 `/about` 查看高亮；4) 打开 `/about#skills`（或点击「技能」）查看高亮；5) 在任意页点击「联系」后查看高亮 | 1) 高亮「项目」；2) 高亮「项目」；3) 高亮「关于」；4) 高亮「技能」；5) 高亮「联系」；每次仅一项高亮，高亮项加粗且文字下方有制图蓝短线（`#1E4BD8`），「关于」「技能」带 `aria-current="page"` | 在首页滚动到 `#contact` 后「联系」也应高亮 |
| TC-40 | AC-05 | P1、P2、V3、V2、V1 | 1) V3 下测量第一条目的封面框宽度与信息栏宽度之比，并确认二者左右并排；2) V2 下重复测量；3) V1 下确认封面在上、信息在下；4) V3 且 `no-preference` 下 hover 第一条封面，读取图片 `transform` 并比较 hover 前后条目位置与尺寸 | 1) 宽度比约为 7:5（0.7，允许 ±0.07）；2) 约为 6:6（1.0，允许 ±0.10）；3) 纵向堆叠；4) `transform` 为 `matrix(1.02, 0, 0, 1.02, 0, 0)`，条目位置与尺寸不变，无横向溢出 | 无需临时副本；第二条同样测量以便对照 |
| TC-41 | AC-05 | 临时副本 | 1) 在副本中只保留项目 01，预览首页；2) 再把项目 01 的 `metrics` 改为 `[]`，重新预览首页；3) 把 `metrics` 改为 2 项，重新预览 | 1) 首页仅有 1 条作品条目，正常展示，无空白、无分区标题；2) 该条目不渲染指标行，布局正常，Console 无 Error；3) 指标行只显示 2 项 | 边界用例，仅在副本中操作 |
| TC-42 | AC-17 | P1、P2、V3、DATA | 1) 打开首页，确认 `.masthead` 位于页头下方、`#projects` 上方；2) 读取 `.masthead` 高度、底部边框与 `h1` 文本；3) 统计页面 `h1` 数量；4) 核对刊头内文本与 `site.title`、`site.issue.volume`、`site.issue.year`；5) 核对 `#projects` 第一个子元素 | `.masthead` 高度在 120–160px；底部边框为 1px `#14181C`；`h1` 文本为 `site.name` 且全页 `h1` 数量为 1；刊头含 `site.title` 原文、`VOL.01`、`2026`，不含 `site.tagline` 原文；`#projects` 第一个子元素为第一个作品条目；刊头内无 `a`、`button` | 仅 1 个项目（临时副本）时刊头与列表正常展示 |
| TC-43 | AC-17 | P1、P2、V1、V3；临时副本 | 1) V1 下打开首页，检查刊头内姓名、定位行与图签的排列及 `scrollWidth <= innerWidth`；2) 在副本中把 `site.name` 改为 20 字符、`site.title` 改为 40 字符，分别在 V1 与 V3 打开首页检查溢出 | 1) 刊头纵向堆叠（姓名 → 定位行 → 图签），页面无横向溢出；2) 两个视口均无横向溢出，刊头文字完整可见 | 边界用例，仅在副本中操作 |
| TC-44 | AC-18 | P1、P2、仓库与 `dist/` | 1) 核对 `src/styles/tokens.css` 与设计规范 v2.0 第 3–4 节色值与字体栈；2) 首页执行 `getComputedStyle(document.body)` 读取 `backgroundColor`、`fontFamily`，读取 `getComputedStyle(document.body, '::after').backgroundImage`；3) 查看 `package.json` 字体依赖；4) 检索 `src/`、`dist/` 中 `Fraunces`、`Noto Serif`、`feTurbulence`；5) 核对 `dist/` 无外链字体 | 1) 色值、字体栈逐项一致，`--font-serif` 已移除；2) 背景为 `rgb(242, 243, 239)`，`font-family` 以 `"Noto Sans SC"` 开头，`::after` 为线性渐变网格；3) 不含 `@fontsource/noto-serif-sc`、`@fontsource-variable/fraunces`，含 `@fontsource-variable/archivo`；4) 均无匹配；5) 无外链字体 | Network 请求均为同源 |
| TC-45 | AC-19 | P1、P2、DATA | 1) 详情页读取 `.meta-row dt`、`.btn-outline`、`.tags li`、`.metric-label`、`.arch-label`、`.arch-node-note` 的计算 `font-family` 与字号；2) 首页读取 `.entry-meta` 内图号与分类、年份的计算样式；3) 检查详情页图表 canvas 的坐标与图例文字字体 | 1) 上述中文标签与按钮均为无衬线栈、不含 `IBM Plex Mono`，按钮字号 15px；2) 图号为 `IBM Plex Mono`，分类与年份为无衬线；3) 图表文字为无衬线栈 | `body`、`h1`–`h3` 不含衬线字体；纯数字拉丁元素仍为等宽 |
| TC-46 | AC-20 | P1、P2、V3、V1；临时副本 | 1) V3 下打开 `/projects/ai-knowledge-agent`，读取 `h1` 的计算 `text-wrap`、字号、折行（用 `Range` 或逐行矩形判断）；测量 `.hero-grid` 两列宽度比；读取 `.hero-index` 的背景色与底边；2) 对 `/projects/flash-order-system` 重复折行检查；3) V1 下检查两个详情页无横向溢出；4) 在副本中把项目 01 标题改为 30 字符，在 V3 与 V1 检查折行 | 1) `text-wrap` 为 `balance`；`h1` 字号不超过 64px；标题折为两行且末行不少于 2 个字符；两列宽度比约 1.6:1（允许 ±0.15）；编号块底色 `#E1E5E0`、底边 4px `#1E4BD8`；2) 正常折行无孤字；3) 无横向溢出；4) 无横向溢出且末行不少于 2 个字符 | 边界用例仅在副本中操作 |
| TC-47 | AC-21 | P1、P2、V3、V2、V1、DATA | 1) V3 打开 `/about`，检查 `#about` 内 `.seal-mark` 数量与 `h1` 文本、字号；2) 检查 `.skills-head` 上下边线与 `.skill-row` 的 `padding-top` / `padding-bottom`；3) 检查 `.skill-items` 在 V3、V2、V1 下的列数；4) 检查页尾「查看项目」链接的字体、字号与箭头尺寸 | 1) `#about` 内 `.seal-mark` 数量为 0，`h1` 文本为 `site.name`、字号约 40px；2) `.skills-head` 上边线 1px `#14181C`、下边线 1px `#C4CAC4`，`.skill-row` 上下内边距各 24px；3) 列数依次为 3、2、1；4) 无衬线、`--fs-lead` 字号、箭头 20px | `/about#skills` 直达定位仍正常；某组 1 项或 8 项时正常换行不溢出 |
| TC-48 | AC-22 | P1、P2、V3；临时副本 | 1) 打开首页，核对页脚大号邮箱文本与联系列表条目数、文本；2) 副本中把 `contacts` 改为仅 1 个 `mailto:` 项，预览首页页脚；3) 副本中把 `contacts` 改为无 `mailto:` 项（第一项为 https 链接），预览首页页脚 | 1) 主邮箱为 `hello@example.com`；列表条目数为 2（`contacts.length − 1`），不含主邮箱项，其余联系项可点击；2) 主邮箱正常显示、不渲染列表容器、简历按钮仍显示；3) 主邮箱为第一项、列表不含该项、条目数为 `contacts.length − 1` | 边界用例仅在副本中操作 |
| TC-49 | AC-23 | P1、仓库与 `dist/` | 1) 检查 `public/images/projects/` 下 8 个 SVG 的内容；2) 检查每个 SVG 的 `viewBox` 宽高比；3) 预览首页与详情页，检查图片请求状态与 `alt`；4) 执行 `npm run check:content` | 1) 均不含 `<text`、`PLACEHOLDER` 与旧色值 `#16130F`、`#C63D22`、`#F3EEE5`；2) 封面为 16:9，截图为 16:9 或 3:2；3) 图片均返回 200 且 `alt` 非空；4) 退出码 0，输出「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」 | 封面渲染后仍为 16:9 且无横向溢出 |
| TC-50 | AC-24 | P1、P2、V1、V2、V3；320 宽 | 1) 在四个视口宽度下打开 `/`、`/about`、两个详情页与 404 页，执行 `document.documentElement.scrollWidth <= window.innerWidth` 并查看 Console；2) 详情页检查图表系列颜色（读取 ECharts 实例或 canvas 像素）并检索旧色值；3) `prefers-reduced-motion: reduce` 下刷新首页检查内容可见与封面 hover 的 `transform`；4) V3 下 Tab 到任一链接检查焦点轮廓颜色 | 1) 全部为 true，Console 无 Error；2) 系列颜色取自 `#1E4BD8`、`#14181C`、`#B87A0E`、`#0F7A68`，不出现 `#5470C6` 与 `#C63D22`；3) 内容直接可见、封面 `transform` 为 `none`；4) 轮廓为制图蓝 `#1E4BD8` | 可与 TC-32 在同一环境连续执行；`npm run build` 退出码 0、无 Error |

## 4. 追溯关系

| AC | 对应用例 |
|---|---|
| AC-01 | TC-01、TC-02 |
| AC-02 | TC-03、TC-04 |
| AC-03 | TC-05、TC-06 |
| AC-04 | TC-07、TC-08、TC-09、TC-10 |
| AC-05 | TC-11、TC-12、TC-13、TC-40、TC-41 |
| AC-06 | TC-14、TC-15 |
| AC-07 | TC-16、TC-17、TC-18 |
| AC-08 | TC-19、TC-20、TC-21、TC-22 |
| AC-09 | TC-23、TC-24 |
| AC-10 | TC-25 |
| AC-11 | TC-26、TC-27 |
| AC-12 | TC-28、TC-29 |
| AC-13 | TC-30、TC-31、TC-32 |
| AC-14 | TC-33、TC-34、TC-35 |
| AC-15 | TC-36、TC-37 |
| AC-16 | TC-38、TC-39 |
| AC-17 | TC-42、TC-43 |
| AC-18 | TC-44 |
| AC-19 | TC-45 |
| AC-20 | TC-46 |
| AC-21 | TC-47 |
| AC-22 | TC-48 |
| AC-23 | TC-49 |
| AC-24 | TC-50 |

## 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-29 | Dev | 初稿：通用前置条件、35 条用例、追溯关系 |
| v1.1 | 2026-12-29 | Dev | 对应技术方案 v1.1：改写 TC-03、04、10、11、12、13、28、29、30、33、34；新增 TC-36 至 TC-41（关于页、统一页头与当前项高亮、卡片网格响应式、单项目与空指标边界）；追溯关系更新至 AC-16 |
| v1.2 | 2026-12-29 | Dev | 对应技术方案 v1.2：改写 TC-03、04、10、11、12、13、30、32、40、41（作品条目纵向均匀排列、无标题行与角色大字、三档分栏、BUG-002 双向回归）；TC-40 不再需要临时副本；追溯关系不变 |
| v1.3 | 2026-12-29 | Dev | 对应技术方案 v1.3 与 SPEC-20261229-02：视觉体系改为工程图册、首页新增紧凑刊头；改写 TC-03、11、30、31、36、39；新增 TC-42 至 TC-50（刊头、令牌与字体、标签字体、标题断行、关于页、页脚去重、占位图、全站回归）；追溯关系更新至 AC-24 |
