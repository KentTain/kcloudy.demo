# AGENTS.md

本文件为 Claude Code 在 demo 子仓（kcloudy.demo）中工作时提供指导。

## 仓库定位

组件示例独立站点子仓（demo.kcloudy.com，纯前端 Vue SPA）：UI 范式与通用组件的可运行样板间，16 个演示页覆盖 12 份 ui-* 范式技能与 common 组件，页面数据全部来自前端内存 mock（组件内建取数走 stub 空态/失败分支）。通过 submodule 挂载于主仓 `web/vue/src/modules/demo`，主仓保留一个 symlink 将页面源码映射回原路径供查阅：

| 主仓路径 | 类型 | 指向（相对链接目录） |
|----------|------|---------------|
| `web/vue/src/demo` | symlink | `modules\demo\web\src\demo` |

> 历史 symlink `server/python/src/demo`（独立部署后主平台不挂 demo 后端，20261216 交付审核补删）与 `web/vue/tests/demo`（单测迁 `web/src/demo/tests` 后悬空，20261216 删）均已移除。主平台侧完全清理：`ENABLED_MODULES` 无 demo、`main.ts` 无装配、守卫与 vitest 排除 `src/modules/**`。

## 构建与运行拓扑（关键）

构建/dev/测试链以「子仓与主仓同级检出」为拓扑前提：`vite.config.ts` 按候选相对探测 `../../kcloudy.ai-platform`、`src/styles/demo.css` 以四级相对路径导入主仓主题令牌与组件扫描、Dockerfile 在容器内构造 `/build/kcloudy.demo` 与 `/build/kcloudy.ai-platform` 并排同构。

| 现场 | 路径 | 可用操作 |
|------|------|----------|
| 编辑现场（改动真源） | 主仓挂载点 `web/vue/src/modules/demo` | 仅编辑；`pnpm dev/build/test` 跑不了（主仓探测候选不命中挂载点拓扑） |
| 独立检出（同步载体） | 与主仓同级的 kcloudy.demo 检出（先 pull 快进同步） | `pnpm dev` / `pnpm build` / `pnpm test` 全链 |
| CI 容器 | 主仓 `deploy-demo.yml`（构建上下文=主仓根） | 镜像构建与部署 |

## 关键纪律

| 纪律 | 说明 |
|------|------|
| 指针同步 | 改本仓必须「先 push 本仓（origin + github 双远端）、再 bump 主仓 gitlink」，禁止只做其一；gitlink 落 main 即触发主仓 `.github/workflows/deploy-demo.yml`（构建推 ACR → production 环境人工审批 → SSH 滚动 master），**bump 即发布动作** |
| 依赖管理 | 后端依赖统一主仓 `server/python/pyproject.toml`；前端依赖**自建** `web/package.json` + `pnpm-workspace.yaml`（独立部署对「不自建依赖」纪律开豁口，website 先例同款） |
| 范式纪律 | 演示页改动须同步主仓 `.claude/skills/ui-*/` 对应技能与 `docs/features/demo/` 功能文档；页面文件头保留范式标注 |

## 关键实现契约

| 事项 | 说明 |
|------|------|
| 布局与菜单 | `web/src/layout/DemoLayout.vue` 前端固定五分组菜单（GROUPS 数组，16 页），不消费后端菜单；`App.vue` 裸 RouterView，布局责任归路由单点 |
| 路由 | `web/src/router/index.ts` 二级路由嵌套 DemoLayout；`/workspace/:projectId?` 为 standalone 全屏形态（自带图标侧栏，不嵌布局）；内容区滚动由布局按路由切换重置 |
| 源码别名消费 | vite alias 指主仓 `web/vue/src/{components,framework,lib}` 源码（不包化，构建上下文=主仓根使源码可达）；`@/demo` 指子仓自身；数据面 API（`@/document/api/*`、`@/ai/api/*` 与 `@/framework/api/*`）正则别名指向 `src/stubs/platform-api.ts`（返回空信封，UI 走空态/失败分支） |
| 组件边界 | 页面禁用 framework 深层能力（Pinia store/路由守卫/权限体系）——保持零后端定位；组件经 `@/components` 统一入口导入，低频保持 `@/components/ui/*` 原路径 |
| 后端资产 | `server/src/demo/module.py` 保留为子仓资产但不挂主平台（独立部署无后端）；主平台历史 22 条菜单已随重启自动清库 |
| mock 层 | `web/src/demo/mock/`：静态数据集 + `mockPaginated`（模拟延迟 + 分页切片，返回接口信封形状供 remoteFetchFn 直接消费） |
| 单测 | `web/src/demo/tests/`（mock-fetch + pages-smoke），子仓内 `pnpm test` 自查；codemirror css 需 `css:true` + `server.deps.inline`（对齐主仓 vitest 口径） |
| 宽度规范 | P2/P10 内嵌 `WidthContrast` 正反对照（行内 Select `trigger-class="w-full"`、并排 Input `flex-1`）；输入控件族 focus ring 已全局 inset |
| Docker 镜像 | `ai-frontend-demo`，构建上下文=主仓根、dockerfile 指子仓 `web/Dockerfile`；运行时 nginx SPA 回退 + `/health`；vditor 懒加载资源由运行时 stage 补拷主仓 node_modules `vditor/dist` |

设计基线：主仓 `docs/features/demo/`（总揽 + 01-05 功能文档）与需求/设计归档文档。
