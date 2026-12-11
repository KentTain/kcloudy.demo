import { describe, expect, it } from "vitest";

import { mockPaginated } from "@/demo/mock/fetch";
import { demoEmployees } from "@/demo/mock/data";

describe("demo mockPaginated", () => {
  it("返回接口信封形状（data/total/page/page_size）", async () => {
    const result = await mockPaginated(demoEmployees, { page: 1, page_size: 10 }, 0);
    expect(result.page).toBe(1);
    expect(result.page_size).toBe(10);
    expect(result.total).toBe(demoEmployees.length);
    expect(result.data).toHaveLength(10);
  });

  it("按页切片：第 2 页与末页不满一页", async () => {
    const second = await mockPaginated(demoEmployees, { page: 2, page_size: 10 }, 0);
    expect(second.data[0]?.id).toBe(demoEmployees[10]?.id);
    const last = await mockPaginated(demoEmployees, { page: 3, page_size: 10 }, 0);
    expect(last.data).toHaveLength(3);
  });

  it("超界页返回空 data 且 total 不变", async () => {
    const result = await mockPaginated(demoEmployees, { page: 99, page_size: 10 }, 0);
    expect(result.data).toHaveLength(0);
    expect(result.total).toBe(demoEmployees.length);
  });

  it("非法分页参数兜底为第 1 页", async () => {
    const result = await mockPaginated(demoEmployees, { page: 0, page_size: 0 }, 0);
    expect(result.page).toBe(1);
    expect(result.page_size).toBe(1);
    expect(result.data).toHaveLength(1);
  });
});
