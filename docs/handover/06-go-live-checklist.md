# 上线检查单

| 项目 | 内容 |
|---|---|
| 文档编号 | GLC-20261229-01 |
| 版本 | v1.0 |
| 状态 | 已确认 |
| 日期 | 2026-12-29 |
| 维护人 | Dev |
| 适用范围 | 首次上线，以及每次内容大改或功能变更后的生产发布 |
| 关联文档 | [部署运维手册](03-deployment-runbook.md)、[测试验收清单](05-test-acceptance-checklist.md)、[交接签收单](07-handover-signoff.md) |

## 填写说明

- 上线执行人（Dev）逐项勾选并签名；标注「负责人」的项需项目负责人确认；标注「QA」的项以 QA 测试报告为准。
- 不适用项不要勾选，填入第 9 节「不适用项记录表」并注明原因。
- 第 1 至 6 节为发布前检查，全部适用项勾选后方可执行发布；第 7、8 节为发布后检查与收尾。
- 首次上线、或内容替换完成后再次发布时，重新复制本清单逐项勾选；勾选记录可保存到运维记录或测试报告中。

## 1. 内容就绪

- [ ] GL-01 示例项目清零：`npm run check:content -- --release` 退出码 0，输出示例项目 0 个；全站不出现「示例内容 · 待替换」角标（Dev）
- [ ] GL-02 个人信息已替换：`site.js` 中 `name`、`tagline`、`bio`、`facts`、`skills`、`contacts`、`seo` 为真实内容；[内容维护指南](04-content-guide.md)第 2 节 P-01 至 P-16 无「待替换」项（负责人提供素材，Dev 替换）
- [ ] GL-03 简历可用：`public/resume.pdf` 为真实简历、不超过 2MB 且可下载；暂无简历时 `resume.available` 为 `false`（Dev）
- [ ] GL-04 项目内容真实：每个项目的文案、指标、图表数据均为真实数据，图表 `note` 写明口径与来源，无编造数据（负责人）
- [ ] GL-05 图片达标：封面与截图为真实图片，尺寸、比例、体积符合[设计规范](02-design-system.md)第 11 节；截图无隐私信息与密钥；`alt`、`caption` 已填写（Dev）

## 2. 构建与质量

- [ ] GL-06 干净构建通过：`npm ci` 与 `npm run build` 退出码均为 0（Dev）
- [ ] GL-07 发布校验通过：`npm run check:content -- --release` 退出码 0（Dev）
- [ ] GL-08 QA 验收通过：QA 测试报告结论为通过，无未关闭的阻断或严重缺陷单（QA）
- [ ] GL-09 产物完整：`dist/` 含 `index.html`、`_redirects`（内容 `/* /index.html 200`）、`assets/`、`images/`、`favicon.svg`、`resume.pdf`（Dev）

## 3. 部署配置

- [ ] GL-10 Cloudflare Pages 项目已创建；构建命令 `npm run build`、输出目录 `dist`、环境变量 `NODE_VERSION=22` 均已配置（Dev）
- [ ] GL-11 生产分支为 `main`，最近一次生产部署来自预期提交且状态为成功（Dev）
- [ ] GL-12 仓库安全：无密钥、token、`.env` 文件被提交；`.gitignore` 包含 `node_modules/`、`dist/`、`.env*`、`.dev.vars`、`.wrangler/`（Dev）

## 4. 域名、可访问性与性能

- [ ] GL-13 正式地址可访问：`https://<域名>/` 返回 200，HTTPS 证书有效（Dev）
- [ ] GL-14 自定义域名（如有绑定）：DNS 记录生效，`https://<自定义域名>/` 与详情页直达均返回 200（负责人、Dev）
- [ ] GL-15 无外部依赖：线上页面 DevTools Network 请求全部同源，Console 无 Error（Dev）
- [ ] GL-16 体积记录：记录首页与详情页首屏 JS 加 CSS（gzip）体积，对照 NFR-01 目标（首页不超过 300KB、详情页不超过 500KB）；超出时记录原因与后续优化项（Dev）
- [ ] GL-17 页面元信息：首页、详情页、404 页的 title、description、OG 标签与 favicon 抽查正确（Dev）
- [ ] GL-18 多视口抽查：375px、768px、1440px 宽度下首页与详情页无横向滚动（Dev）

## 5. 无障碍

- [ ] GL-19 键盘可达：Tab 可到达导航、项目行、切换按钮、联系链接与简历按钮，焦点轮廓可见（Dev）
- [ ] GL-20 减少动效：`prefers-reduced-motion: reduce` 下首页与详情页内容直接可见，图表直接显示最终态（Dev）

## 6. 回滚预案

- [ ] GL-21 回滚点已记录：当前稳定部署 ID 与提交哈希写入[部署运维手册](03-deployment-runbook.md)第 14 节运维记录（Dev）
- [ ] GL-22 上线执行人已知晓回滚路径（Cloudflare Dashboard 进入 Deployments，对上一个稳定部署执行 Rollback to this deployment）及回滚后的验证步骤（Dev）

## 7. 上线后冒烟（发布完成后执行）

- [ ] GL-23 首页 `https://<域名>/` 返回 200 且渲染正常（Dev）
- [ ] GL-24 每个项目的 `/projects/<slug>` 直达与刷新均正常、不出现 404（Dev）
- [ ] GL-25 上一个 / 下一个切换与键盘方向键正常，首尾循环回绕（Dev）
- [ ] GL-26 联系链接可打开，简历下载得到有效 PDF（Dev）
- [ ] GL-27 访问 `/projects/not-exist` 显示 404 页并可返回首页（Dev）

## 8. 上线记录与收尾

- [ ] GL-28 [变更记录](../CHANGELOG.md)已登记本次上线的版本、日期与主要内容；运维记录已填写部署 ID（Dev）
- [ ] GL-29 本检查单签核完成；首次上线时，[交接签收单](07-handover-signoff.md)已签署（Dev、负责人）

## 9. 签核

| 角色 | 姓名 | 结论（通过 / 有条件通过 / 不通过） | 日期 | 备注 |
|---|---|---|---|---|
| 上线执行人（Dev） | | | | |
| QA | | | | |
| 项目负责人 | | | | |

不适用项记录表：

| 编号 | 不适用原因 | 确认人 | 日期 |
|---|---|---|---|
| — | — | — | — |

## 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-29 | Dev | 初稿：GL-01 至 GL-29 检查项、签核表、不适用项记录表 |
