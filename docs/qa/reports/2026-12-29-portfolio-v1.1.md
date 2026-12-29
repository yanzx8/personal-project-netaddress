# 测试报告 2026-12-29 作品集网站 v1.1 改版

| 项目 | 内容 |
|---|---|
| 方案文档 | [个人作品集网站 技术方案](../../specs/2026-12-29-portfolio-site.md)（SPEC-20261229-01 v1.1，AC-01 ~ AC-16） |
| 测试用例 | [测试验收清单](../../handover/05-test-acceptance-checklist.md)（TAC-20261229-01 v1.1，TC-01 ~ TC-41） |
| 接口契约 | [接口契约](../../handover/01-interface-contract.md)（v1.1） |
| 被测提交 | `d71fd88` feat: 首页改版为精选作品布局并新增关于页（分支 `feat/portfolio-site`） |
| 前置文档提交 | `e25a3b4`（方案与交接文档 v1.1）、`74b2579`（v1.1 自测记录） |
| 回归基线 | `docs/qa/reports/SPEC-20261229-01-r1.md`、`SPEC-20261229-01-r2.md` |
| 测试日期 | 2026-12-29 |
| 测试角色 | QA |
| 环境 | Windows 11；Node v24.22.1 / npm 11.19.1；Chrome 158（headless，CDP）；`npm run preview` @ `http://127.0.0.1:4173`；临时副本 `qa3-copy` 预览 @ `4174`（不入库） |
| 结论 | **不通过**（41 条用例 40 通过 1 失败；缺陷 BUG-002） |

> 说明：仓库内仍无 `docs/qa/reports/_TEMPLATE.md` 与 `docs/qa/bugs/_TEMPLATE.md`，沿用既有报告结构。需要改数据的用例（TC-18、21、24、25、35②、40、41）均在系统临时副本中执行，未修改仓库业务代码、数据、`docs/specs/` 与测试断言。

## 1. 改动范围审阅

- `git log --oneline -8`：`d71fd88`（feat v1.1）、`74b2579`（docs 自测记录）、`e25a3b4`（docs 方案与交接文档 v1.1）、`221fb7a`（r2 报告）、`46eab08`（BUG-001 修复）……
- `git show --stat HEAD`：13 个文件，+905/-410。与方案 §8.1「v1.1 改动点」逐项一致：
  - 新增 `src/views/AboutView.vue`、`src/components/ProjectFeature.vue`、`src/components/ProjectCard.vue`；
  - 删除 `src/components/ProjectRow.vue`；
  - 修改 `HomeView.vue`、`SiteHeader.vue`、`SiteFooter.vue`、`router/index.js`、`seo.js`、`vite.config.js`、`tokens.css`、`NotFoundView.vue`、`ProjectView.vue`（仅组件引用，去 `variant`）。
- 未改动 `src/data/*.js`、`scripts/check-content.mjs`、正文区块、ECharts 与架构图组件；与方案 §8.1「不改」一致。
- 文档提交 `e25a3b4`/`74b2579` 仅涉及 `docs/`（方案、契约、设计规范、内容指南、测试清单、变更记录），无越界。
- 工作区另有未跟踪 `.claude/`、`.idea/`，不在提交内，未计入验收。
- 未发现越界改动或遗漏。

## 2. 验收结果（AC-01 ~ AC-16 / TC-01 ~ TC-41）

| 用例 | AC | 结果 | 证据摘要 |
|---|---|---|---|
| TC-01 | AC-01 | 通过 | 删除 `node_modules/`、`dist/` 后 `npm ci` 退出码 0；`npm run build` 连续两次退出码 0，日志无 Error（仅 chunk 体积 Warning） |
| TC-02 | AC-01 | 通过 | `dist/` 含 `index.html`、`_redirects`、`assets/`（js/css/402 个 woff2）、`images/`、`favicon.svg`、`resume.pdf`；`dist/_redirects` = `/* /index.html 200`，匹配 `^/\*\s+/index\.html\s+200$` |
| TC-03 | AC-02 | 通过 | `/` 200；`#projects`（含 `.feature-title` 与 `.project-card`）、`#contact` 存在，`#about`/`#skills` 不存在；`main` 文本不含 `VOL.`、`site.tagline` 原文、「关于」「技能栈」；页脚 colophon 不含 `VOL.`；`lang="zh-CN"`；点击「项目」→ hash `#projects` 定位（`top=65`），「联系」→ hash `#contact` 滚动至页脚（`top=408`，底部最大滚动位置） |
| TC-04 | AC-02 | 通过 | 直达 `/#projects`：`projectsTop=0`、`scrollY=65`；直达 `/#skills`（无此元素）：`scrollY=0`，控制台无 Error |
| TC-05 | AC-03 | 通过 | 两详情页直达并 `Page.reload` 后均正常渲染对应 H1 与标题，不出现 404 |
| TC-06 | AC-03 | 通过 | `/projects/ai-knowledge-agent/` 正常渲染同一项目，title 正确 |
| TC-07 | AC-04 | 通过 | 项目 01 点「下一个」→ `/projects/flash-order-system`（标题/编号同步）；项目 02 点「上一个」→ 项目 01 |
| TC-08 | AC-04 | 通过 | 项目 02 下一个→项目 01；项目 01 上一个→项目 02，首尾循环 |
| TC-09 | AC-04 | 通过 | 详情页 `ArrowRight`/`ArrowLeft` 切换正确；首页与 404 页方向键 URL 不变、无报错 |
| TC-10 | AC-04 | 通过 | 切换后 URL/标题/编号同步更新且 `scrollY=0`；从底部（instant 滚到 7099+）切换后 2.5s 内平滑回 0；Hero 编号/标题与首页封面故事、卡片一致；单项目副本切换区不渲染 |
| TC-11 | AC-05 | 通过 | 封面故事含 16:9 封面（660×371，ratio 1.778）、编号 `01`、分类 `AI Agent`、年份 `2026`、标题「企业知识库 Agent 平台」、摘要、4 个标签、「检索命中率 91% / 首字响应 <2s / 查资料效率 3.4倍」前 3 项指标与「查看项目」入口 |
| TC-12 | AC-05 | 通过 | 点击封面故事封面→ `/projects/ai-knowledge-agent`；Tab 聚焦标题链接（及封面链接）按 Enter 同一详情页，均有 2px 焦点轮廓 |
| TC-13 | AC-05 | 通过 | 「全部作品」仅 1 张卡片（`flash-order-system`），含封面、编号 `02`、分类 `后端系统`、年份 `2025`、标题、摘要、4 个标签与箭头 SVG；整卡点击与 Enter 进入 `/projects/flash-order-system`；顺序为封面故事 01 → 全部作品 02 |
| TC-14 | AC-06 | 通过 | `/projects/not-exist` 显示 404 页、返回首页链接 `/`，title 含 404，pathname 保持，控制台无异常 |
| TC-15 | AC-06 | 通过 | `/foo/bar` 显示 404 页；点击返回首页回到 `/` 并渲染封面故事 |
| TC-16 | AC-07 | 通过 | 两项目架构图 3 层/8 节点与 3 层/8 节点文本、顺序与数据一致，emphasis 节点样式区分（r1/r2 已验证，本轮复核层/节点数正常） |
| TC-17 | AC-07 | 通过 | 1440px：层 y 2367/2493/2620 自上而下、同层节点同 y 横向排列、2 个向下箭头；375px：节点 x=20、y 递增纵向堆叠，`scrollWidth(375)<=innerWidth(375)` |
| TC-18 | AC-07 | 通过 | 临时副本：6 层 / 每层 7 节点 / 同层 2 个 emphasis 均 `check:content` 退出码 1 并指出 `architecture.layers`（/`[0].nodes`/`[1].nodes`）；6 层数据构建预览详情页正常渲染 6 层 11 节点，无白屏、无控制台异常 |
| TC-19 | AC-08 | 通过 | 详情页 2 个 canvas、标题与 note 可见；像素采样 `#c63d22` 1519/12979、`#16130f` 1420，`#5470c6` 0 像素 |
| TC-20 | AC-08 | 通过 | 1440px canvas=容器=1224px；375px 335=335；回 1440px 1224=1224，误差 0 |
| TC-21 | AC-08 | 通过 | 临时副本 `series: []` / `x: []`：无报错、无 Error，2 处均显示「暂无图表数据」，canvas 数 0 |
| TC-22 | AC-08 | 通过 | 代码 `animation: !reducedMotion.value`；模拟 reduce 刷新详情页图表直接渲染、无报错（r1/r2 已连续采样稳定） |
| TC-23 | AC-09 | 通过 | `check:content` 退出码 0「项目 2 个，图表 4 张，示例项目 2 个」；`-- --release` 退出码 1 列出两示例项目 |
| TC-24 | AC-09 | 通过 | 临时副本 6 类错误均退出码 1 并定位下标/slug 与字段路径：重复 slug、x/data 长度不一致、缺 summary、cover 不存在、emoji、links.repo 非 https |
| TC-25 | AC-10 | 通过 | 临时副本项目 02 可选区块全空 + `links:{}`：截图/量化区块与演示/仓库按钮均不渲染，背景/架构/复盘/切换区正常、无 Error；项目 01 不受影响正常渲染 |
| TC-26 | AC-11 | 通过 | 全仓文本文件扫描（含 `src/`、`dist/`、`public/`、`docs/` 等 78 个文件，`\p{Extended_Pictographic}`）0 命中；`check:content` 退出码 0 |
| TC-27 | AC-11 | 通过 | `dist/` 无外部字体/CDN 字符串；首页 30、关于页 32、详情页 39 个请求全部为 `127.0.0.1:4173` 同源；`icons/index.js` 头部含 Iconoir（MIT）与 Simple Icons（CC0）注释，图标内联 SVG |
| TC-28 | AC-12 | 通过 | 375/768/1440 × `/`、`/about`、两详情页共 12 次 `scrollWidth<=innerWidth` 全 true；320px × 4 页同样全 true（实测 320/320、375/375、753/768、1425/1440） |
| TC-29 | AC-12 | 通过 | 375px：首页 4 项导航、`/about` 技能、详情页 关于、404 页 项目 共 7 组：菜单均可展开（`aria-expanded=true`、导航 visible/opacity 1），点击后跳转目标、hash 正确、菜单收起（`aria-expanded=false`、hidden），目标区可见不遮挡内容；详情页 关于 → `/about#about` 技能 → `/about#skills` |
| TC-30 | AC-13 | 通过 | 首页/关于/详情/404 所有 `img` alt 非空；Tab 顺序：跳转主内容→印章字标→四项导航→封面故事标题→查看项目→封面故事封面→项目卡片→联系链接→简历按钮，详情/关于/404 可达字标、导航、切换/CTA、联系、简历；焦点轮廓均 `solid 2px`（浅底 `rgb(198,61,34)`、深底 `rgb(226,96,63)`） |
| TC-31 | AC-13 | 通过 | 对比度：ink-2/paper 6.17、ink/paper 16.02、paper/ink 16.02、muted-on-dark/ink 8.45、accent-on-dark/ink 5.27、accent-ink/paper 7.24（≥4.5）；accent/paper 4.44（≥3，仅用于大号文字/装饰） |
| TC-32 | AC-13 | **失败** | reduce 下：`reveal-ready` 未添加、`.reveal` 0、`scroll-behavior:auto`、过渡时长 `1e-05s`，首页/关于/详情内容均直接可见、图表渲染正常；但「4) 在首页 hover 封面故事与项目卡片封面 → 封面不缩放」不满足：hover 时封面故事图片 `transform: matrix(1.02,0,0,1.02,0,0)`、项目卡片图片 `matrix(1.03,0,0,1.03,0,0)`（见 BUG-002） |
| TC-33 | AC-14 | 通过 | `/` title/description = `site.seo`；两详情页为「项目标题 — 你的名字」+ 对应 summary；`/about` 为「关于 — 你的名字」+「关于 你的名字：Java 后端开发 / AI Agent 全栈。个人简介与技能栈。」；404 title 含 404；各路由 `og:title`/`og:description` 同步 |
| TC-34 | AC-14 | 通过 | `index.html` 含 `lang="zh-CN"`、favicon、`og:title`/`og:description`/`og:type`；1ms 采样 + first-paint 对照：`/projects/flash-order-system` fp=24ms、`/projects/ai-knowledge-agent` fp=28ms、`/about` fp=32ms、`/about/` fp=28ms 时 title/description/og 均已是目标页面内容（内联脚本在解析期 7–12ms 已更新，早于首屏绘制；静态 HTML 源码层已知边界除外） |
| TC-35 | AC-14 | 通过 | `/resume.pdf` 200、`application/pdf`、634 字节、`%PDF-1.4`；临时副本 `available:false` 后 `/`、`/about`、详情页页脚均无 `.resume-link`、无 `resume.pdf` 链接，无 Error |
| TC-36 | AC-15 | 通过 | `/about` 直达与刷新均正常、无 404；72px×72px 印章、`site.name`「你的名字」、tagline 原文、2 段 bio 原文、3 条 facts；`#skills` 4 组（序号 01–04）与 12 个条目名称/note 顺序与 `site.js` 一致；`/about/` 正常渲染；无 Error |
| TC-37 | AC-15 | 通过 | `/about` 点「关于」→ hash `#about`、`aboutTop=65`；点「技能」→ hash `#skills`、`skillsTop=72` 且高亮「技能」；直达 `/about#skills` → `skillsTop=72`；点「查看项目」→ `/` hash `#projects`、`projectsTop=60` |
| TC-38 | AC-16 | 通过 | 首页/关于/详情/404（两 404 路径）页头一致：`.site-header` 1 个，左侧仅 `.seal-mark`（无「你的名字」文字，href `/`），导航顺序 项目/关于/技能/联系；链接目标：项目 `/#projects`、关于 `/about#about`、技能 `/about#skills`、联系 当前路径 `#contact`；四页点击「项目」「关于」「技能」均到达目标，点击「联系」滚动到 `#contact` |
| TC-39 | AC-16 | 通过 | 首页高亮「项目」（aria-current=location）、详情页「项目」、`/about`「关于」（aria-current=page）、`/about#skills`「技能」（aria-current=page）、点击「联系」后高亮「联系」；每次仅 1 项 `.is-active`；高亮字重 600（普通 500）、`::after` 朱红 `rgb(198,61,34)` 2px 短线；404 页无高亮（已知边界） |
| TC-40 | AC-05 | 通过 | 临时副本 3 个项目：V3 1440px 两列、第 2 张卡片 y 987 vs 第 1 张 923（下沉 64px，margin-top 64px）；V2 768px 两列同 y 861（不错落）；V1 375px 单列（x=20，y 1018/1470）；hover 与 focus 封面 `scale(1.03)`，卡片尺寸 590.4×610.1 不变，`scrollWidth<=innerWidth` 无溢出；封面故事 hover 1.02 |
| TC-41 | AC-05 | 通过 | 临时副本仅 1 项目：封面故事正常、「全部作品」区块不渲染（无空白，main 高 692→571 随指标变化）；`metrics: []` 时不渲染 `.feature-metrics`、无 Error；`metrics` 2 项时只显示「检索命中率 91% / 首字响应 <2s」；单项目详情页切换区不渲染 |

## 3. 非功能与自测记录抽检

- 体积（NFR-01，非硬性）：首页 JS+CSS gzip 273.4KB（≤300KB），`AboutView` 异步块 gzip 1.9KB；Dev 自测记录约 280KB / 2KB，量级一致。
- 同源：见 TC-27，三页请求全部同源。
- 自测记录抽检：v1.1 三视口无横向溢出、`/about` 与 `/about/`、首屏标题、页头高亮与锚点位置（60–72px）、Tab 顺序均与本次独立复测一致。自测未覆盖 TC-32 步骤 4「reduce 下 hover 封面不缩放」，本次发现与预期不符（BUG-002）。
- 观察备注（不判缺陷）：跨路由带 hash 跳转时因路由进场 `translateY(12px)` 过渡，锚点最终 top 为 60px（单页内切换为 72px），略小于 72px 预留值，但目标标题/正文仍在粘性页头下方完整可见。

## 4. 缺陷汇总

| 缺陷 | 关联 | 严重程度 | 状态 | 摘要 |
|---|---|---|---|---|
| [BUG-002](../bugs/BUG-002.md) | AC-13 / TC-32 | 一般 | open | `prefers-reduced-motion: reduce` 下 hover/聚焦封面故事与项目卡片封面仍会缩放（1.02 / 1.03），未满足 TC-32 步骤 4「封面不缩放」 |

## 5. 结论

本轮 v1.1 验收 **不通过**：TC-32（AC-13）步骤 4 在 `prefers-reduced-motion: reduce` 下封面仍缩放，已开 BUG-002；其余 40 条用例（含新增 TC-36 ~ TC-41 与全部改写用例）均通过，无其他回归问题。待 BUG-002 修复后复测 AC-13 / TC-32 并回归。
