# 内容维护指南

| 项目 | 内容 |
|---|---|
| 文档编号 | CNT-20261229-01 |
| 版本 | v1.3 |
| 状态 | 已确认 |
| 日期 | 2026-12-29 |
| 维护人 | Dev（内容维护由 Dev 角色执行，真实素材由项目负责人提供） |
| 关联文档 | [接口契约](01-interface-contract.md)、[设计规范 第 11 节](02-design-system.md)、[部署运维手册](03-deployment-runbook.md)、[视觉改版（工程图册）与首页刊头 技术方案](../specs/2026-12-29-visual-refresh.md) |

## 1. 适用范围

本站内容全部来自两个数据文件与 `public/` 下的静态素材：`src/data/site.js`（站点与个人信息）、`src/data/projects.js`（项目列表）。页面组件不包含任何文案，新增或替换内容不需要改组件代码。本指南说明占位内容如何替换、新项目如何新增、图表数据如何填写、常见错误如何修正。

## 2. 占位内容替换清单

状态列由内容维护在替换完成后改为「已替换」，并注明日期。

| 编号 | 文件 | 字段 / 位置 | 当前占位 | 替换要求 | 状态 |
|---|---|---|---|---|---|
| P-01 | `src/data/site.js` | `name` | 你的名字 | 真实姓名或昵称，1–20 字符；显示在首页刊头主标题、关于页、页脚与页面标题中，并决定印章字标首字符（页头只显示印章；v2.0 起首页刊头展示姓名） | 待替换 |
| P-02 | `src/data/site.js` | `title` | Java 后端开发 / AI Agent 全栈 | 可保留，或按当前定位调整，1–40 字符；v2.0 起作为首页刊头姓名下方的定位行展示 | 待确认 |
| P-03 | `src/data/site.js` | `tagline` | 一句定位语（占位） | 一句话说明你在做什么、擅长什么，1–60 字符；v1.1 起只作为关于页导语展示，首页不显示 | 待替换 |
| P-04 | `src/data/site.js` | `issue.volume`、`issue.year` | `VOL.01`、2026 | 字段必须保留（校验脚本要求）；v2.0 起展示在首页刊头图签中，`year` 同时用于页脚版权年份 | 待确认 |
| P-05 | `src/data/site.js` | `bio[]` | 两段示例简介 | 1–4 段真实简介，每段 1–300 字符 | 待替换 |
| P-06 | `src/data/site.js` | `facts[]` | 方向、关注等示例小注 | 1–4 条，如方向、状态、所在地；`label` 1–8 字符，`value` 1–30 字符 | 待替换 |
| P-07 | `src/data/site.js` | `skills[]` | 后端、AI Agent、数据存储、工程与部署示例 | 1–6 组真实技能，每组 1–8 项；每项 `name` 必填、`note` 可选 | 待替换 |
| P-08 | `src/data/site.js` | `contacts[]` | `hello@example.com`、`github.com/your-name` 等 | 1–6 条真实联系方式；`href` 用 `mailto:` 或 `https://` 开头；`icon` 取图标枚举 | 待替换 |
| P-09 | `src/data/site.js`、`public/resume.pdf` | `resume.href`、`resume.available`、占位 PDF | `/resume.pdf` 占位文件 | 用真实简历覆盖 `public/resume.pdf`（A4、PDF、2MB 以内）；暂无简历时把 `available` 设为 `false` | 待替换 |
| P-10 | `src/data/site.js` | `seo.title`、`seo.description` | 占位标题与描述 | 首页标题 1–60 字符、描述 1–160 字符 | 待替换 |
| P-11 | `src/data/projects.js` | `projects[0]`（`ai-knowledge-agent`） | 「企业知识库 Agent 平台」示例项目，`sample: true` | 替换为真实项目 1 的全部字段，或按真实项目重写后把 `sample` 改为 `false`；**数组顺序就是首页从上到下的重要度排名**，请把最想展示的项目放在最前面（所有项目同等展示，每个项目的前 3 项指标都会出现在首页） | 待替换 |
| P-12 | `src/data/projects.js` | `projects[1]`（`flash-order-system`） | 「高并发订单系统」示例项目，`sample: true` | 替换为真实项目 2，在首页作品列表中排在第 1 条之后，版式与第 1 条相同；不需要第二个项目时删除该对象（数组至少保留 1 个项目） | 待替换 |
| P-13 | `public/images/projects/<slug>/` | `cover.src` 指向的封面文件 | `cover.svg` 占位图（无文字线框示意，v2.0） | 真实封面图，16:9、建议 1600×900、webp 优先、不超过 400KB | 待替换 |
| P-14 | `public/images/projects/<slug>/` | `gallery[].src` 指向的截图文件 | `shot-01.svg` 至 `shot-03.svg` 占位图（无文字线框示意，v2.0） | 真实截图，按实际数量增删 `gallery` 项与文件；每张不超过 300KB | 待替换 |
| P-15 | `src/data/projects.js` | `metrics[]`、`charts[]` | 示例指标与示例图表数据 | 真实数据，并在 `note` 写清口径与来源 | 待替换 |
| P-16 | `public/favicon.svg` | 印章首字 | 与 `name` 首字不一致时需调整 | 制图蓝底纸白字（v2.0），与 `site.name` 首字一致（可选，换名后建议同步） | 待确认 |

替换完成标准：`npm run check:content -- --release` 退出码 0，输出「示例项目 0 个」；全站不再出现「示例内容 · 待替换」角标；上表状态列无「待替换」。

## 3. 新增项目 SOP

### 3.1 第一步：确定 slug 并准备图片

- `slug` 只能包含小写字母、数字和连字符，例如 `flash-order-system`；全站唯一，长度不超过 40；上线后不建议修改（修改等于更换详情页地址，旧地址会 404）。
- 新建目录 `public/images/projects/<slug>/`，放入封面与截图，命名规则：`cover.webp`、`shot-01.webp`、`shot-02.webp` 依次递增。图片规格见第 4 节。

### 3.2 第二步：在 `src/data/projects.js` 追加项目对象

默认追加到数组末尾，`index` 顺延（当前有 2 个项目时为 `03`）。把下面模板复制到数组末尾并按真实内容修改；字段含义与约束见[接口契约 2.2–2.4](01-interface-contract.md)：

```js
{
  slug: 'new-project',
  index: '03',
  title: '新项目标题',
  subtitle: '一句话说明项目做了什么',
  category: '后端系统', // 可选：AI Agent、后端系统、全栈应用、其他
  year: 2026,
  role: '后端开发',
  duration: '2026.01 – 2026.03',
  summary: '用一到两句话说明背景、做法与结果，控制在 120 字以内，会显示在首页作品展示区与页面描述里。',
  tags: ['Java', 'Spring Boot', 'Redis'],
  sample: false,
  cover: { src: '/images/projects/new-project/cover.webp', alt: '新项目首页界面截图' },
  links: { demo: 'https://example.com', repo: 'https://github.com/your-name/new-project' },
  background: ['第一段：项目起因与要解决的问题。', '第二段：目标与约束。'],
  approach: [
    { title: '要点一', text: '说明你的解决思路与关键取舍。' },
    { title: '要点二', text: '说明实现方式与为什么这样做。' },
  ],
  architecture: {
    caption: '系统整体分层结构',
    layers: [
      { label: '接入层', nodes: [{ title: 'Web 前端', note: 'Vue 3' }, { title: 'API 网关', note: '鉴权与限流' }] },
      { label: '应用层', nodes: [{ title: '核心服务', note: 'Spring Boot', emphasis: true }] },
      { label: '数据层', nodes: [{ title: 'MySQL', note: '业务数据' }, { title: 'Redis', note: '缓存与计数' }] },
    ],
  },
  gallery: [
    { src: '/images/projects/new-project/shot-01.webp', alt: '主界面截图', caption: '主界面：一句话说明画面内容', ratio: '16/9' },
  ],
  metrics: [
    { value: '3.2', unit: '倍', label: '吞吐提升', note: '对比优化前压测结果' },
  ],
  charts: [
    {
      id: 'latency-by-concurrency',
      title: '不同并发下的 P95 响应时间',
      note: '数据来源：本地压测',
      type: 'line',
      x: ['50', '100', '200', '400'],
      series: [
        { name: '优化前', data: [120, 260, 610, 1450] },
        { name: '优化后', data: [85, 150, 280, 520] },
      ],
      yUnit: 'ms',
    },
  ],
  takeaways: ['一条复盘：最有价值的收获或教训。'],
},
```

没有在线演示或仓库时，`links` 写成 `{}` 或只保留存在的那个字段；没有截图、指标或图表时对应数组写成 `[]`，页面会自动隐藏该区块。

### 3.3 第三步：校验、预览、提交

1. 运行 `npm run check:content`，按报错提示修正，直到退出码为 0；真实项目确认 `sample: false`。
2. 运行 `npm run dev` 并逐项检查：新项目按数组顺序出现在首页作品列表中（所有项目同版式）且编号正确；进入详情页各区块完整；上一个 / 下一个能在新项目与旧项目间循环切换；375px 宽度下无横向滚动。
3. 提交本次相关文件：

   ```bash
   git add src/data/projects.js public/images/projects/<slug>/
   git commit -m "feat: 新增项目 <项目标题>"
   ```

4. 推送并在[部署运维手册](03-deployment-runbook.md)第 9 节流程下发布后，线上抽查首页作品展示、详情页与切换，在[变更记录](../CHANGELOG.md)记一行。

### 3.4 排序、置顶与下线

- 展示顺序与切换顺序都等于 `projects` 数组顺序；`index` 必须按数组位置依次为 `01`、`02`、`03` 等且全站唯一。
- 所有项目在首页以同一版式纵向排列、同等展示，数组顺序即从上到下的重要度排名；调整顺序即可调整排名。
- 置顶项目：把对象移到数组最前面，并重排全部项目的 `index`。
- 下线项目：从数组删除该对象，删除 `public/images/projects/<slug>/` 目录，重排剩余项目的 `index`，再运行校验。上一个 / 下一个会自动按新数组计算。

## 4. 图片与截图规范

| 类型 | 建议尺寸 | 比例 | 格式 | 体积上限 | 命名示例 |
|---|---|---|---|---|---|
| 封面 `cover` | 1600×900 | 16:9 | webp 优先，jpg 可用 | 400KB | `cover.webp` |
| 截图 `gallery` | 1600×900 或 1500×1000 | 16:9 或 3:2 | webp 优先，jpg 可用 | 每张 300KB | `shot-01.webp`、`shot-02.webp` |
| 占位图 | 不限 | 16:9 或 3:2 | SVG | 不限 | `cover.svg`、`shot-01.svg`（仅示例阶段） |
| 简历 | A4 | — | PDF | 2MB | `resume.pdf`，放于 `public/` |

填写要求：

- `alt` 描述画面本身，例如「订单列表页，显示分页与状态筛选」；`caption` 说明这张图想让读者看什么，例如「订单列表：支持按状态筛选与导出」，不超过 40 字符。
- 截图使用测试或脱敏数据，隐去真实密钥、手机号、身份证号、客户名称。
- 压缩建议：使用 Squoosh 等工具转 webp（质量 80 左右），确认体积达标后放入目录。
- 图片放在 `public/images/projects/<slug>/`，不要放进 `src/assets/`；`src` 必须以 `/images/projects/<slug>/` 开头并与实际文件名大小写一致。

## 5. 指标与图表数据填写

### 5.1 量化指标 `metrics`

- 一个指标只表达一个数字：`value` 写成字符串以保留格式（如 `"99.9"`、`"<200"`、`"3.2"`），`unit` 写单位（如 `%`、`ms`、`QPS`、`倍`），`label` 写指标名，`note` 写口径或对比基准。每个项目在首页展示前 3 项指标，请按重要程度排序。
- 最多 4 项，优先放最有说服力的 2–4 个；没有可靠数据时宁可不放，不要编造。

### 5.2 图表 `charts`

- 对比类（优化前后、方案之间）用 `bar`；趋势类（随并发、随时间变化）用 `line`。
- 系列颜色按顺序固定：第 1 条制图蓝、第 2 条石墨黑、第 3 条赭黄、第 4 条松石绿（v2.0）；把最重要的系列放在第一位。
- `x` 最多 12 项且每项不超过 12 字符；每个 `series[].data` 必须与 `x` 等长，元素只能是数字。
- `title` 写清对象与口径，例如「不同并发下的 P95 响应时间」；`note` 写数据来源与口径，例如「数据来源：本地压测，4 核 8G」；`yUnit` 写数值单位。
- 柱状对比示例：

  ```js
  {
    id: 'p95-compare',
    title: '优化前后 P95 响应时间对比',
    note: '数据来源：本地压测，并发 200',
    type: 'bar',
    x: ['优化前', '优化后'],
    series: [{ name: 'P95', data: [610, 280] }],
    yUnit: 'ms',
  }
  ```

- 暂无数据：保留对象并把 `series` 或 `x` 写成 `[]`，页面显示「暂无图表数据」；也可以直接删除该图表项或把 `charts` 写成 `[]` 隐藏整个图表部分。
- 示例数据必须保留 `sample: true` 直到替换为真实数据，替换后改为 `false`。

## 6. 文案风格

- 第一人称、具体、先结论后细节；写清「问题是什么、我怎么做、结果如何」。
- 技术名词保留英文（Java、Spring Boot、Redis、RAG、Agent），中英文与数字之间加空格，例如「基于 Redis 的缓存」。
- 不使用 emoji 与颜文字；不堆砌感叹号；避免「赋能、抓手、闭环、颠覆、一站式、极致」等空泛用词。
- 长度参考：项目标题不超过 30 字符；摘要 10–120 字；背景每段不超过 400 字；要点标题不超过 20 字符、说明不超过 200 字；复盘每条不超过 120 字。

## 7. 常见错误与排查

| 错误现象 | 对应校验规则 | 修正方法 |
|---|---|---|
| slug 重复，或包含大写、中文、空格 | R-03 | 改为小写 kebab-case 且全站唯一 |
| index 重复或不是两位数字 | R-04 | 按数组顺序重排为 `01`、`02`、`03` |
| 图表 `x` 与 `data` 长度不一致 | R-11 | 补齐或删除多余项，使两者等长 |
| `data` 中出现 `null`、字符串或 `NaN` | R-11 | 只填有限数字；没有数据时把 `series` 写成 `[]` |
| 图片路径未以 `/images/projects/<slug>/` 开头，或文件不存在 | R-08 | 把图片移到 `public/images/projects/<slug>/` 并修正 `src` |
| 图片放进了 `src/assets/` 导致校验报文件不存在 | R-08 | 移到 `public/images/projects/<slug>/` |
| 示例项目忘记把 `sample` 改为 `false` | R-14 | 替换真实内容后改为 `false`，重新运行 `--release` 校验 |
| 文案或 `alt` 中出现 emoji | R-13 | 删除 emoji，改用文字或图标表达 |
| `links.repo` 漏写 `https://` 或写成其他协议 | R-09 | 补全为 `https://` 开头的完整地址 |
| 架构图同一层有多个 `emphasis: true` | R-10 | 每层最多保留一个 `true` |
| 架构图超过 5 层或某层超过 6 个节点 | R-10 | 合并或拆分节点，控制在限制内 |
| `contacts[].icon` 或图表 `type` 写错 | R-06 | 改为枚举内的值（见图标表与接口契约 2.3） |
| `resume.available` 为 `true` 但文件不存在 | R-12 | 放入 `public/resume.pdf`，或暂时设为 `false` |
| 字段超出长度上限 | R-07 | 按报错位置精简文案 |

## 8. 内容变更发布流程

1. 本地修改 `src/data/*.js` 或 `public/` 下的图片与简历。
2. 运行 `npm run check:content`；上线内容加 `--release`。
3. `npm run dev` 预览，或 `npm run build && npm run preview` 检查构建结果。
4. 提交相关文件：新增项目用 `feat: 新增项目 <标题>`，修改文案或图片用 `docs: 更新项目内容 <标题>`，修正内容错误用 `fix: 修正 <标题> <问题>`。
5. 经授权推送 `main`，等待 Cloudflare 自动部署完成。
6. 线上抽查并在[变更记录](../CHANGELOG.md)记录一行；内容以 Git 仓库为准，不在 Cloudflare 上直接改文件。

## 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-29 | Dev | 初稿：占位替换清单、新增项目 SOP、图片规范、指标与图表填写、文案风格、常见错误、发布流程 |
| v1.1 | 2026-12-29 | Dev | 首页改版与关于页：P-01 姓名展示位置、P-03 `tagline` 改为关于页导语、P-04 刊号不再展示、P-11/P-12 首个项目为首页封面故事、3.4 排序说明、5.1 指标前 3 项展示说明 |
| v1.2 | 2026-12-29 | Dev | 首页版式调整：取消封面故事与「全部作品」分区，P-11/P-12、3.3、3.4、5.1 改为「所有项目同版式，数组顺序即从上到下的重要度排名，每个项目展示前 3 项指标」 |
| v1.3 | 2026-12-29 | Dev | 视觉改版（工程图册）与首页刊头：P-01 姓名展示位置增加首页刊头主标题；P-02 `title` 作为刊头定位行；P-04 刊号与年份在刊头图签展示；P-13/P-14 占位图改为无文字线框示意；P-16 favicon 改为制图蓝底；5.2 图表系列颜色名称更新 |
