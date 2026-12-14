# 组件示例独立站点镜像（Vue SPA，nginx 托管 + SPA 回退）
# 构建上下文=主仓根（demo 以源码别名消费主仓组件库，需 web/vue/src/{components,
# framework,lib} 可达；.dockerignore 已放行 web/vue/**）。用法：
#   docker build -f web/vue/src/modules/demo/web/Dockerfile -t ai-frontend-demo:<tag> .
#
# 说明：
#   - 构建拓扑与本地一致：/build/kcloudy.demo（子仓）与 /build/kcloudy.ai-platform
#     （主仓组件源码）并排，vite.config 的主仓探测候选命中 /build
#   - 运行时 nginx 托管静态产物：SPA 回退 try_files → index.html、/health、gzip
#   - 运行时 nginx 托管静态产物：镜像不含任何运行时服务

ARG NODE_VERSION=22
FROM registry.cn-zhangjiakou.aliyuncs.com/kcloudy-mirror/node:${NODE_VERSION}-bookworm-slim AS builder

WORKDIR /build/kcloudy.demo/web

ENV COREPACK_NPM_REGISTRY=https://registry.npmmirror.com
ENV CI=true

RUN corepack enable && corepack prepare pnpm@11.7.0 --activate && \
    pnpm config set registry https://registry.npmmirror.com

# 依赖清单先行拷贝（利用层缓存；子仓挂载点路径相对主仓根上下文）
COPY web/vue/src/modules/demo/web/package.json web/vue/src/modules/demo/web/pnpm-lock.yaml web/vue/src/modules/demo/web/pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# 子仓源码（精确拷贝，避免带入主仓 web 树）
COPY web/vue/src/modules/demo/web/index.html web/vue/src/modules/demo/web/vite.config.ts ./
COPY web/vue/src/modules/demo/web/src ./src
COPY web/vue/src/modules/demo/web/nginx.conf /build/kcloudy.demo/web/nginx.conf

# 主仓组件库源码（源码别名消费，不包化）
COPY web/vue/src/components /build/kcloudy.ai-platform/web/vue/src/components
COPY web/vue/src/framework /build/kcloudy.ai-platform/web/vue/src/framework
COPY web/vue/src/lib /build/kcloudy.ai-platform/web/vue/src/lib

# 主仓 tsconfig（compiler-sfc 类型解析沿导入文件所在树上溯取 paths 映射 @/*，
# 本地由主仓树自带 tsconfig 兜底，容器须显式携带）
COPY web/vue/tsconfig*.json /build/kcloudy.ai-platform/web/vue/

# 主仓组件树依赖安装（主仓组件的裸导入 date-fns/cva/reka-ui 等经本 node_modules
# 上溯解析）——复刻本地拓扑：本地由主仓 web/vue/node_modules 兜底
COPY web/vue/package.json web/vue/pnpm-lock.yaml web/vue/pnpm-workspace.yaml /build/kcloudy.ai-platform/web/vue/
RUN cd /build/kcloudy.ai-platform/web/vue && pnpm install --frozen-lockfile

RUN pnpm build

# ---- 运行时：nginx 托管静态产物（SPA 回退）----
FROM registry.cn-zhangjiakou.aliyuncs.com/kcloudy-mirror/nginx:alpine

COPY web/vue/src/modules/demo/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /build/kcloudy.demo/web/dist /usr/share/nginx/html
# vditor 运行时懒加载资源（i18n/lute 等）按站点根 /vditor/dist 伺服——
# 对齐主仓形态（主仓构建期 cp node_modules/vditor/dist → public/vditor/dist）
COPY --from=builder /build/kcloudy.ai-platform/web/vue/node_modules/vditor/dist /usr/share/nginx/html/vditor/dist

EXPOSE 80
