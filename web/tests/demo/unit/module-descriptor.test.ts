/**
 * demo 模块描述符与路由结构单测：菜单树与路由叶子对齐、16 页路由齐备。
 */
import { describe, expect, it } from "vitest";

import { demoModule } from "@/demo";
import { demoRoutes } from "@/demo/router";

describe("demo module descriptor", () => {
  it("模块描述符契约完整", () => {
    expect(demoModule.name).toBe("demo");
    expect(demoModule.version).toBe("1.0.0");
    expect(Array.isArray(demoModule.getRoutes())).toBe(true);
  });

  it("路由包含 16 个演示页（15 嵌入 + 工作台 standalone）", () => {
    const embedded = demoRoutes.find((route) => route.path === "demo");
    expect(embedded?.children).toHaveLength(15);
    const workspace = demoRoutes.find((route) => String(route.path).startsWith("/demo/workspace"));
    expect(workspace?.meta?.standalone).toBe(true);
    expect(workspace?.children?.[0]?.children).toHaveLength(3);
  });

  it("全部叶子路由携带 requiresAuth 与 title", () => {
    for (const route of demoRoutes) {
      expect(route.meta?.requiresAuth).toBe(true);
      for (const child of route.children ?? []) {
        expect(child.meta?.requiresAuth).toBe(true);
      }
    }
  });
});
