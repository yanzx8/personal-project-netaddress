# 个人作品集网站

Vue 3 + Vite 纯静态站点（history 路由），杂志编辑风；内容数据驱动，部署目标 Cloudflare Pages。文档入口 `docs/README.md`。

## 常用命令

- 构建：`npm run build`
- 内容校验：`npm run check:content`；上线前 `npm run check:content -- --release`
- 本地预览：`npm run preview`（`http://127.0.0.1:4173`）
- 开发分支：`feat/portfolio-site`

## 角色与路径归属

| 路径 | Dev（/dev） | QA（/qa） |
|---|---|---|
| `src/`、`scripts/`、`public/`、`vite.config.js`、`index.html`、`package.json` | 写 | 只读 |
| `docs/specs/`、`docs/handover/`、`docs/CHANGELOG.md`、`docs/README.md` | 写 | 只读 |
| `docs/qa/reports/` | 不写 | 写 |
| `docs/qa/bugs/` | 只填「修复记录」并置 `fixed` | 写（`open` / `verified` / `reopened`） |

QA 做边界测试需要改数据时只在系统临时副本里改，不动仓库数据。文档版本与编号规则见 `docs/README.md`。

## 通用红线

- 不主动 `git push`；只 `git add` 本次相关文件
- 一个 commit 只做一件事：文档 `docs:`，业务代码 `feat:` / `fix:` / `refactor:`，工具配置 `chore:`；源码与 `docs/qa/` 不得同 commit；commit 后 `git show --stat HEAD` 自查
- Dev 不改 `docs/qa/reports/`；任何角色不擅自改 `docs/specs/` 已确认的验收标准（需求变化先与用户确认，走方案修订）
- 用户说「先做计划 / 先讨论」时只出方案，不改任何文件
- 站点不用 emoji；配色、字体、图标、版式以 `docs/handover/02-design-system.md` 为准；内容字段以 `docs/handover/04-content-guide.md` 为准
- 注释只用 `/** */` 或 `//`，不加装饰性分隔条；代码保持简洁，不过度设计
