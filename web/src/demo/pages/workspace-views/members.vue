<script setup lang="ts">
/**
 * 资源工作台「成员」子视图（demo 演示，数据为模块内 mock）。
 *
 * 形态：高度链表格（min-h-0 flex 内部滚动）；受限项目经布局守卫回退概览，本视图不渲染。
 */
import type { ColumnDef } from "@tanstack/vue-table";
import { h } from "vue";

import { DataTable, PeopleDisplay, StatusBadge, useDataTable } from "@/components";
import { mockPaginated } from "@/demo/mock/fetch";

interface DemoMember {
  id: string;
  name: string;
  role: "owner" | "editor" | "viewer";
  joinedAt: string;
}

const ROLE_LABELS: Record<DemoMember["role"], string> = {
  owner: "拥有者",
  editor: "可编辑",
  viewer: "只读",
};

const members: DemoMember[] = [
  { id: "m1", name: "张伟", role: "owner", joinedAt: "2026-10-01 09:00" },
  { id: "m2", name: "李静", role: "editor", joinedAt: "2026-10-15 14:20" },
  { id: "m3", name: "王浩然", role: "editor", joinedAt: "2026-11-02 10:10" },
  { id: "m4", name: "刘雨欣", role: "viewer", joinedAt: "2026-11-20 16:45" },
  { id: "m5", name: "陈志强", role: "viewer", joinedAt: "2026-12-01 11:30" },
];

const columns: ColumnDef<DemoMember>[] = [
  {
    accessorKey: "name",
    header: "成员",
    size: 200,
    cell: ({ row }) =>
      h(PeopleDisplay, {
        user: { id: row.original.id, username: row.original.name, nickname: row.original.name, status: "active" },
      }),
  },
  {
    accessorKey: "role",
    header: "角色",
    size: 120,
    cell: ({ row }) => h(StatusBadge, { label: ROLE_LABELS[row.original.role], tone: row.original.role === "owner" ? "warning" : row.original.role === "editor" ? "success" : "secondary", description: "成员角色" }),
  },
  {
    accessorKey: "joinedAt",
    header: "加入时间",
    size: 160,
    cell: ({ row }) => h("span", { class: "text-muted-foreground text-xs" }, row.original.joinedAt),
  },
];

const dataTable = useDataTable<DemoMember>({
  columns,
  remoteFetchFn: (query) => mockPaginated(members, { page: query.page, page_size: query.page_size }),
});
</script>

<template>
  <main class="flex h-full min-h-0 flex-col overflow-hidden">
    <div class="mx-auto flex min-h-0 w-full flex-1 flex-col gap-4 overflow-hidden p-4 pb-0">
      <div class="flex shrink-0 flex-col gap-2">
        <h1 class="text-2xl font-semibold tracking-normal">成员</h1>
        <p class="text-sm text-muted-foreground">高度链表格形态（对照概览子视图的整页滚动）。</p>
      </div>
      <div class="flex min-h-0 flex-1 flex-col">
        <DataTable :data-table="dataTable" :fixed-layout="true" data-testid="demo-workspace-members" />
      </div>
    </div>
  </main>
</template>
