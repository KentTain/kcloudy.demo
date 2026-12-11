# AGENTS.md

本文件为 Claude Code 在 demo 子仓（kcloudy.demo）中工作时提供指导。

## 仓库定位

组件示例模块独立子仓，目录体例与主仓（kcloudy.ai-platform）一致：`server/` 后端 + `web/` 前端。通过 submodule 挂载于主仓 `web/vue/src/modules/demo`（demo 重前端，挂载点物理路径须在 web 工作区内保裸包解析可达），主仓经三个 symlink 将内容映射回原路径：

| 主仓路径 | 类型 | 指向（相对链接目录） |
|----------|------|---------------|
| `server/python/src/demo` | symlink | `..\..\..\web\vue\src\modules\demo\server\src\demo` |
| `web/vue/src/demo` | symlink | `modules\demo\web\src\demo` |
| `web/vue/tests/demo` | symlink | `..\modules\demo\web\tests\demo` |

## 模块定位

UI 范式与通用组件的可运行样板间（纯前端 mock）：16 个演示页覆盖 12 份 ui-* 范式技能与 common 组件。后端仅 `module.py` 声明（三级菜单树 22 条，零业务表、零端点、零权限码）；页面数据全部来自前端内存 mock，文档选择器/人员选择器等组件内建取数保持真实接口。

设计基线：主仓 `docs/features/demo/`（总揽 + 01-05 功能文档）与需求/设计归档文档。

## 关键纪律

| 纪律 | 说明 |
|------|------|
| 指针同步 | 改本仓必须「先 push 本仓（origin + github 双远端）、再 bump 主仓 gitlink」，禁止只做其一 |
| 依赖管理 | 不自建 pyproject/依赖清单——后端依赖统一主仓 `server/python/pyproject.toml`；前端依赖统一主仓 `web/vue/package.json` |
| 开发现场 | 日常开发在主仓挂载点内进行（import/HMR/测试全链零跳转）；本仓独立检出用于脱离主仓的验证与历史留痕 |
| 范式纪律 | 演示页改动须同步主仓 `.claude/skills/ui-*/` 对应技能与 `docs/features/demo/` 功能文档；页面文件头保留范式标注 |

## 关键实现契约

| 事项 | 说明 |
|------|------|
| 菜单 | 后端 `module.py` MenuDef 22 条（1 一级 + 5 分组 + 16 叶）经 `framework/module/sync_service` 启动同步；分组节点 path 指向组内首页 |
| 前端登记 | 主仓 `web/vue/src/config/modules.ts`（构建期生成）与守卫 `page-patterns.test.ts` MODULES 数组须含 `demo` |
| mock 层 | `web/src/demo/mock/`：静态数据集 + `mockPaginated`（模拟延迟 + 分页切片，返回接口信封形状供 remoteFetchFn 直接消费） |
| 宽度规范 | P2/P10 内嵌 `WidthContrast` 正反对照（行内 Select `trigger-class="w-full"`、并排 Input `flex-1`）；输入控件族 focus ring 已全局 inset |
| 无权限码 | demo 菜单零权限码（登录即可见）；授权树中 demo 菜单节点无权限叶子、点击无反应属正确行为 |
