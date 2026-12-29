# 部署运维手册

| 项目 | 内容 |
|---|---|
| 文档编号 | OPS-20261229-01 |
| 版本 | v1.0 |
| 状态 | 已确认 |
| 日期 | 2026-12-29 |
| 维护人 | Dev（上线发布由 Dev 角色执行，项目负责人授权） |
| 关联方案 | [个人作品集网站 技术方案](../specs/2026-12-29-portfolio-site.md) |
| 关联文档 | [接口契约 第 5 节](01-interface-contract.md)、[上线检查单](06-go-live-checklist.md) |

## 1. 适用范围

本站是 Vue 3 + Vite 构建的纯静态单页应用，托管在 Cloudflare Pages。本手册覆盖本地命令、两种部署方式、自定义域名、发布流程、发布后冒烟、回滚、故障排查、账号权限与成本。除第 8、11 节的账号与域名类操作必须由项目负责人本人完成外，其余由 Dev 角色执行。

## 2. 环境要求

| 工具 | 版本 | 用途 | 检查命令 |
|---|---|---|---|
| Node.js | 22.x（本地 24.x 兼容；构建固定 22） | 本地开发、构建、校验 | `node -v` |
| npm | 10 及以上 | 依赖安装与脚本 | `npm -v` |
| git | 2.40 及以上 | 版本管理与方式 A 发布 | `git --version` |
| GitHub 账号 | — | 仓库托管（方式 A） | — |
| Cloudflare 账号 | 免费账号 | Pages 托管、域名与证书 | — |
| 浏览器 | Chrome 或 Edge 最近版本 | 预览与冒烟 | — |

## 3. 本地开发与构建命令

| 命令 | 作用 | 预期 |
|---|---|---|
| `npm ci` | 按锁文件安装依赖 | 退出码 0，生成 `node_modules/` |
| `npm run dev` | 启动开发服务器 | `http://localhost:5173` 可访问，热更新生效 |
| `npm run check:content` | 按接口契约校验内容数据 | 退出码 0，输出摘要行 |
| `npm run check:content -- --release` | 发布模式校验（示例项目必须为 0） | 退出码 0，输出「发布校验通过」 |
| `npm run build` | 生产构建 | 退出码 0，生成 `dist/` |
| `npm run preview` | 本地预览构建产物，支持 SPA 回退 | `http://localhost:4173` 可访问，详情页直达与刷新正常 |
| `npx wrangler login` | 登录 Cloudflare（方式 B） | 浏览器授权成功 |
| `npx wrangler pages deploy dist --project-name=<项目名>` | 上传构建产物（方式 B） | 输出部署 URL，状态成功 |

`dist/` 必须包含：`index.html`、`_redirects`、`assets/`（JS、CSS、woff2 字体）、`images/`、`favicon.svg`、`resume.pdf`。

## 4. 部署前一次性准备

1. 项目负责人在 GitHub 创建空仓库（名称建议与站点一致，如 `portfolio`，可见性自定；私有仓库需要在 Cloudflare 授权时允许访问该仓库）。
2. 本地关联远程并推送 `main`（由项目负责人执行或经其授权后执行）：

   ```bash
   git remote add origin <GitHub 仓库地址>
   git push -u origin main
   ```

3. 项目负责人注册并登录 Cloudflare，完成邮箱验证。
4. 记录仓库地址、Cloudflare 账号邮箱、Pages 项目名到[交接签收单](07-handover-signoff.md)的账号清单。

## 5. 部署方式 A：Git 集成（推荐）

绑定 GitHub 仓库后，推送到 `main` 即自动构建并发布生产版本；推送其他分支会生成预览地址，不影响生产。

1. 登录 Cloudflare Dashboard，进入 **Workers & Pages**，点击 **Create**，选择 **Pages** 标签页，点击 **Connect to Git**。
2. 授权 Cloudflare 访问 GitHub，选择第 4 节创建的仓库。
3. 填写构建设置：

   | 配置项 | 值 |
   |---|---|
   | Project name | 自定义，如 `my-portfolio`；决定默认地址 `https://<project>.pages.dev` |
   | Production branch | `main` |
   | Framework preset | `Vue`（仅作参考，以显式命令为准） |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

4. 在 **Environment variables** 中添加（Production 与 Preview 两个环境都加）：

   | 变量名 | 值 |
   |---|---|
   | `NODE_VERSION` | `22` |

5. 点击 **Save and Deploy**，等待首次构建完成，打开 `https://<project>.pages.dev` 按第 10 节做冒烟检查。
6. 后续发布：本地提交并推送到 `main`，等待 Cloudflare 部署完成并显示成功，再按第 10 节冒烟。

注意：

- 推送由项目负责人执行或经其明确授权后执行；任何自动化流程不得主动推送。
- 若 GitHub 仓库为私有，需在 Cloudflare 的 GitHub App 授权中授予该仓库访问权。
- 构建失败时在部署详情页查看构建日志；常见原因见第 12 节。

## 6. 部署方式 B：Wrangler 直传（备选）

适用于尚未接入 GitHub 或需要临时发布某一本地构建的场景。直传不会更新 GitHub 仓库，发布后须确认仓库 `main` 与线上内容一致。

```bash
npx wrangler login
npm ci
npm run check:content -- --release
npm run build
npx wrangler pages project create <项目名> --production-branch=main   # 仅首次
npx wrangler pages deploy dist --project-name=<项目名>
npx wrangler pages deployment list --project-name=<项目名>
```

- 首次执行 `wrangler login` 会在浏览器打开授权页，授权账号必须是项目负责人账号。
- `pages deploy` 成功后会输出本次部署的地址与部署 ID，记入第 14 节运维记录。
- 查看部署列表确认最新部署状态；回滚仍按第 11 节在 Dashboard 操作。

## 7. 环境变量与构建配置

| 配置 | 值 | 位置 | 说明 |
|---|---|---|---|
| `NODE_VERSION` | `22` | Cloudflare Pages 环境变量（Production 与 Preview） | 固定构建 Node 主版本 |
| Node 版本文件 | `22` | 仓库根目录 `.node-version` | 与上一条双保险 |
| 构建基路径 | `/` | `vite.config.js` 的 `base` | 只支持根域名部署 |
| SPA 重写 | `/* /index.html 200` | `public/_redirects` | 构建后复制为 `dist/_redirects` |
| 运行时环境变量 | 无 | — | 站点代码不读取任何环境变量 |
| 密钥 | 无 | — | 仓库中不得出现任何密钥、token、`.env` 文件 |

`.gitignore` 必须包含 `node_modules/`、`dist/`、`.env*`、`.dev.vars`、`.wrangler/`。

## 8. 自定义域名与 HTTPS（可选）

默认的 `https://<project>.pages.dev` 即可对外访问。需要更正式的地址时：

1. 域名托管在 Cloudflare DNS：进入 Pages 项目 → **Custom domains** → **Set up a domain** → 输入根域名或 `www` 子域名 → Cloudflare 自动添加 DNS 记录并签发证书。
2. 域名不在 Cloudflare：在域名注册商处添加 CNAME 记录指向 `<project>.pages.dev`（根域名需使用注册商支持的 CNAME 展平或 ALIAS 能力）；随后在 Pages 项目 Custom domains 中添加该域名并等待证书签发。
3. 验证：`https://<自定义域名>/` 与 `https://<自定义域名>/projects/<slug>` 均返回 200，浏览器显示有效 HTTPS 证书，详情页刷新不 404。
4. 说明：`*.pages.dev` 与自定义域名在国内通常可访问，但速度与稳定性因地区和运营商而异，绑定域名不保证显著改善；如长期无法接受，需另行评估迁移到国内对象存储或服务器（需完成 ICP 备案，超出首版范围）。

## 9. 发布流程

1. 变更已在本地提交到正确分支（`main`；功能开发在功能分支完成并合并）。
2. `npm ci` 安装依赖。
3. `npm run check:content -- --release` 通过（退出码 0，示例项目 0 个）。
4. `npm run build` 成功，`npm run preview` 抽查首页、详情页、切换与 404。
5. 按[上线检查单](06-go-live-checklist.md)确认全部适用项已勾选。
6. 推送 `main`（方式 A）或执行 `wrangler pages deploy`（方式 B）。
7. 在 Cloudflare Dashboard 确认最新部署来自预期的提交且状态为成功。
8. 按第 10 节执行线上冒烟检查，全部通过后记录到第 14 节。
9. 在[变更记录](../CHANGELOG.md)登记本次发布内容与日期，并记录回滚点（当前部署 ID）。

## 10. 发布后冒烟检查（线上）

| 编号 | 检查项 | 操作 | 预期 |
|---|---|---|---|
| SM-01 | 首页可访问 | `curl -sI https://<域名>/` 并用浏览器打开 | 状态码 200；可见刊头与项目索引 |
| SM-02 | 详情页直达与刷新 | `curl -sI https://<域名>/projects/<slug>`；浏览器打开后按 F5 | 状态码 200；刷新后不出现 404 |
| SM-03 | 项目切换 | 详情页点击上一个 / 下一个，再按键盘左右方向键 | 正常切换并循环回绕，无报错 |
| SM-04 | 联系与简历 | 点击联系链接与简历按钮 | 链接可打开；简历下载得到 PDF 文件 |
| SM-05 | 控制台与网络 | 打开 DevTools 的 Console 与 Network 面板刷新页面 | 无 Error；请求全部为同源，无外域字体或 CDN |
| SM-06 | 404 页 | 访问 `https://<域名>/projects/not-exist` | 显示 404 页与返回首页链接 |
| SM-07 | 移动端 | 手机或 DevTools 375px 宽度打开首页与详情页 | 无横向滚动条，导航可展开与跳转 |

## 11. 回滚

Cloudflare Pages 保留历史部署，回滚不需要改代码：

1. Cloudflare Dashboard → **Workers & Pages** → 选择站点项目 → **Deployments**。
2. 在 Production 部署列表中找到上一个已验证稳定的部署，打开右侧菜单，选择 **Rollback to this deployment** 并确认。
3. 等待状态变为生效，按第 10 节的 SM-01、SM-02、SM-03 复验。
4. 若是内容或代码错误且需要继续开发：在本地 `git revert <提交>` 生成反向提交并正常发布，禁止对 `main` 强制推送。
5. 回滚完成后在第 14 节记录回滚原因、目标部署 ID 与复验结果。

## 12. 故障排查

| 现象 | 可能原因 | 处理 |
|---|---|---|
| 刷新详情页或直接打开详情页显示 404 | `dist/_redirects` 缺失、内容错误或未触发重新部署 | 确认 `public/_redirects` 内容为 `/* /index.html 200`；本地构建后检查 `dist/_redirects`；重新发布 |
| 构建失败并提示 Node 版本不满足 | 未设置 `NODE_VERSION` 且 `.node-version` 未生效 | 在 Pages 项目环境变量中设置 `NODE_VERSION=22`，重新部署 |
| 页面没有样式或资源 404 | `vite.config.js` 的 `base` 被改为非 `/`，或部署在子路径 | 恢复 `base: '/'`；部署在域名根路径 |
| 字体显示为系统默认字体或请求 404 | 字体的 import 被删除，或 `dist/assets/` 中没有 woff2 文件 | 检查 `src/main.js` 的字体引入；查看构建产物 `assets/` |
| 详情页图表区域空白 | 图表数据未通过校验导致渲染异常，或 ECharts 模块注册缺失 | 本地运行 `npm run check:content`；查看 Console 报错定位到对应组件 |
| 架构图在手机上撑破页面 | 数据超出层数或节点数上限，或断点样式被改动 | 运行 `npm run check:content`；检查 768px 以下堆叠样式与 `overflow-wrap` |
| 部署成功但页面仍是旧内容 | 查看了非生产部署、浏览器缓存或部署尚未完成 | 强制刷新；在 Deployments 确认 Production 指向最新提交且状态成功 |
| 国内部分网络访问慢或打不开 | Cloudflare 节点路由波动 | 更换网络复测并记录时间、地区与运营商；考虑绑定自定义域名；如长期不可接受按第 8 节评估迁移 |
| `wrangler login` 或部署提示无权限 | 登录了错误账号或授权过期 | `npx wrangler logout` 后重新 `npx wrangler login`，确认使用项目负责人账号 |
| 详情页方向键切换不生效 | 页面存在未关闭的浮层，或脚本运行时报错 | 查看 Console；确认无浮层遮挡；在首页按方向键无副作用属正常设计 |
| 内容校验失败（`--release` 模式） | 仍存在 `sample: true` 的示例项目 | 按[内容维护指南](04-content-guide.md)替换真实内容并把 `sample` 改为 `false` |

## 13. 账号、权限与成本

| 资源 | 归属 | 使用规则 | 备注 |
|---|---|---|---|
| GitHub 仓库 | 项目负责人 | Dev 仅在授权后推送；不主动 push | 记录仓库地址到交接签收单 |
| Cloudflare 账号 | 项目负责人 | Dev 在其本机登录后被授权操作；不将 token 写入仓库或文档 | 开启两步验证 |
| 自定义域名（如有） | 项目负责人 | 由负责人管理 DNS 与续费 | — |
| wrangler 登录凭证 | 本机用户目录 | 不入库 | 换机后重新登录 |
| 构建产物 `dist/` | 由仓库构建生成 | 不入库 | `.gitignore` 忽略 |

成本：Cloudflare Pages 免费套餐可满足静态站点托管（静态资源请求与带宽不限，每月构建次数有额度限制），以 Cloudflare 官网当期免费说明为准；域名费用由注册商收取；GitHub 公共仓库免费，私有仓库按 GitHub 当期规则。

安全：仓库不得包含任何密钥、token、`.env` 文件；示例联系方式使用 `example.com` 占位，真实邮箱是否公开展示由项目负责人决定；上线前检查项目截图中不含真实密钥与个人隐私。

## 14. 运维记录

每次发布、回滚、域名变更后填写一行。

| 日期 | 操作（发布 / 回滚 / 域名） | 部署 ID 或域名 | 操作人 | 结果 | 备注 |
|---|---|---|---|---|---|
| — | — | — | — | — | 待首次上线时填写 |

## 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-29 | Dev | 初稿：环境要求、本地命令、两种部署方式、域名、发布流程、冒烟、回滚、故障排查、账号与成本 |
