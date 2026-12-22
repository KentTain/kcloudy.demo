/// <reference types="vitest/config" />
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

/**
 * 主仓（kcloudy.ai-platform）源码定位：
 * 本地拓扑 kcloudy.demo/ 与 kcloudy.ai-platform/ 并排（D:/Project/kcloudy/）；
 * 容器构建保持同拓扑（WORKDIR /build/ 下两目录并排），故相对探测两环境一致。
 */
function resolveMainRepo(): string {
  // vite 会把 config 打包到 node_modules/.vite-temp 执行，import.meta.url 不可靠；
  // pnpm 从 web/ 运行（dev/build/preview 均以 web/ 为 CWD），以 process.cwd() 为基准
  for (const candidate of [
    resolve(process.cwd(), "../../kcloudy.ai-platform"),
    resolve(process.cwd(), "../../../kcloudy.ai-platform"),
    // 主仓树内 submodule 挂载场景（web/vue/src/modules/demo/web）：主仓根在挂载点上方 6 级
    resolve(process.cwd(), "../../../../../.."),
    "/build/kcloudy.ai-platform",
  ]) {
    if (existsSync(resolve(candidate, "web/vue/src/components"))) return candidate;
  }
  throw new Error("主仓 kcloudy.ai-platform 未找到：demo 构建需与主仓目录并排检出");
}

const MAIN = resolveMainRepo();
const MAIN_SRC = resolve(MAIN, "web/vue/src");

const mainAlias = (sub: string) => ({
  find: `@/${sub}`,
  replacement: resolve(MAIN_SRC, sub),
});

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@/components", replacement: resolve(MAIN_SRC, "components") },
      { find: "@/framework/utils", replacement: resolve(MAIN_SRC, "framework/utils") },
      { find: "@/framework/types", replacement: resolve(MAIN_SRC, "framework/types") },
      { find: "@/framework/composables", replacement: resolve(MAIN_SRC, "framework/composables") },
      {
        find: "@/framework/layouts/components",
        replacement: resolve(MAIN_SRC, "framework/layouts/components"),
      },
      { find: "@/framework/pages", replacement: resolve(MAIN_SRC, "framework/pages") },
      { find: "@/lib/utils", replacement: resolve(MAIN_SRC, "lib/utils") },
      {
        // 主平台数据面 API stub：独立站点无后端会话，组件内建取数/上传走空态/失败分支
        find: /@\/(?:document|ai)\/api\/.+|@\/framework\/api\/.+/,
        replacement: fileURLToPath(new URL("./src/stubs/platform-api.ts", import.meta.url)),
      },
      { find: "@/demo", replacement: fileURLToPath(new URL("./src/demo", import.meta.url)) },
    ],
  },
  server: { host: true },
  test: {
    environment: "jsdom",
    // codemirror-editor-vue3 的 ESM dist 顶层 import codemirror.css——外置时
    // node loader 不认 .css，故内联 dist（css 走 vite 管道）；对齐主仓 vitest 口径
    css: true,
    server: {
      deps: {
        inline: [/codemirror-editor-vue3/],
      },
    },
    include: ["src/demo/**/*.test.ts", "src/demo/**/*.spec.ts"],
  },
});
