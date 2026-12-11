import type { ModuleDescriptor } from "@/framework/module/types";

import { demoRoutes } from "./router";

/**
 * demo 组件示例模块描述符
 *
 * 纯前端演示模块（UI 范式与通用组件样板间）：页面数据走模块内 mock 层，
 * 菜单由后端 demo/module.py 的 MenuDef 声明下发，前端不注册菜单项。
 */
export const demoModule: ModuleDescriptor = {
  name: "demo",
  version: "1.0.0",
  getRoutes: () => demoRoutes,
  icon: "layout-grid",
};
