# 个人作品集网站

Java 后端开发（AI Agent 全栈）的个人作品集：Vue 3 + Vite 构建的纯静态站点，杂志编辑风视觉，索引页加独立详情页展示与切换项目，构建产物可直接部署到 Cloudflare Pages。

## 本地运行

环境要求：Node 22（兼容 20.19+ / 24），npm 10+。

```bash
npm ci                # 安装依赖
npm run dev           # 本地开发，http://localhost:5173
npm run check:content # 按接口契约校验内容数据
npm run build         # 生产构建，输出 dist/
npm run preview       # 本地预览构建产物，http://localhost:4173
```

上线前运行严格校验：

```bash
npm run check:content -- --release
```

## 目录说明

```text
.
  index.html              页面入口与基础元信息
  vite.config.js          Vite 配置（base 固定为 /）
  public/                 静态资源：_redirects、favicon.svg、resume.pdf、images/projects/<slug>/
  scripts/
    check-content.mjs     内容校验脚本（site.js、projects.js）
  src/
    main.js               应用入口、字体与全局样式引入
    App.vue               站点外壳：跳转主内容链接、路由过渡、页脚
    router/index.js       路由、标题与描述、滚动行为
    charts/theme.js       图表色板与主题常量
    styles/               设计令牌（tokens.css）与基础样式（base.css）
    data/                 内容数据：site.js（站点配置）、projects.js（项目列表）
    composables/          v-reveal 滚动显隐指令
    components/           页头、页脚、印章字标、项目行、指标卡片、图库、架构图、图表、图标
    views/                HomeView、ProjectView、NotFoundView
  docs/                   项目文档入口，见 docs/README.md
```

## 内容维护

站点文案与项目数据全部来自 `src/data/site.js` 与 `src/data/projects.js`，新增或替换项目不需要修改组件代码。占位内容替换清单、新增项目 SOP、图片与图表数据规范见 [docs/handover/04-content-guide.md](docs/handover/04-content-guide.md)。

## 文档入口

- [docs/README.md](docs/README.md)：文档索引与变更流程
- [docs/specs/2026-12-29-portfolio-site.md](docs/specs/2026-12-29-portfolio-site.md)：技术方案与验收标准
- [docs/handover/01-interface-contract.md](docs/handover/01-interface-contract.md)：接口契约
- [docs/handover/02-design-system.md](docs/handover/02-design-system.md)：设计规范
- [docs/handover/03-deployment-runbook.md](docs/handover/03-deployment-runbook.md)：部署运维手册
