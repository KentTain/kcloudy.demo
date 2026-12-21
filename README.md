# kcloudy.demo

组件示例独立站点（demo.kcloudy.com）：组件范式演示 + 纯前端 mock（零后端）。

## 仓库定位

独立子仓，双域体例：`server/`（demo 后端模块示例，不部署）+ `web/`（前端示例站点，部署主体）。通过 git submodule 中性挂载于主仓 `web/vue/src/modules/demo`，主仓经 symlink 映射回 `web/vue/src/demo`、`web/vue/tests/demo`、`server/python/src/demo` 原路径。

构建拓扑特殊：demo 以源码别名消费主仓组件库（`web/vue/src/{components,framework,lib}`），镜像构建上下文=主仓根（`web/vue/src/modules/demo/web/Dockerfile`，与本地「子仓/主仓并排」拓扑同构）。主平台侧边栏已移除 demo，入口为独立域名与官网导航。

## 远程仓库

- Gitee：`https://gitee.com/kenttian/kcloudy.demo.git`（origin）
- GitHub：`https://github.com/KentTain/kcloudy.demo.git`（github）

## 发布方式

子仓 GitHub 侧 main push 触发发布流水线（`.github/workflows/release.yml`）：

1. 拉 Gitee 主仓（`--branch main`，GITEE_TOKEN insteadOf 走 https）
2. 子仓内容 tar 装配主仓挂载点 `web/vue/src/modules/demo`（子仓 HEAD 锁版本）
3. 构建 `ai-frontend-demo`（上下文=主仓根，推 ACR，tag `vue-YYYYMMDD.运行号` + latest）
4. `deploy-master` 环境审批（Required reviewers 闸门）
5. SSH master：publish git pull → `.env.demo` 的 `VERSION_DEMO` bump → `docker-compose.demo.yml up -d`
6. 健康检查 `https://demo.kcloudy.com/health` → GitHub Release（中文说明）

**前置配置（一次性）**：GitHub 仓库 Secrets 五件（`GITEE_TOKEN` / `ALIYUN_REGISTRY_USER` / `ALIYUN_REGISTRY_PASS` / `SSH_PRIVATE_KEY` / `SSH_USER`）+ Settings → Environments 建 `production` 并配 Required reviewers。

> **主仓 `deploy-demo.yml` 退役挂账**：主仓旧流水线（gitlink bump 触发）与本流水线并存期会双跑（同内容不同 run_number，幂等不冲突）；本流水线稳定后主仓侧退役（删除须推主仓 main，随合并批次执行）。

## 本地开发

- 独立检出全链可跑：`cd web && pnpm dev / build / test`
- 主仓挂载点内仅编辑（主仓探测候选不命中挂载点拓扑，dev/build 须回独立检出）
