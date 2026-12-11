<script setup lang="ts">
/**
 * 资源工作台「任务」子视图（demo 演示，数据为模块内 mock）。
 *
 * 形态：高度链表格（min-h-0 flex 内部滚动）。改结构请同步 .claude/skills/ui-resource-detail-layout/。
 */
import type { ColumnDef } from "@tanstack/vue-table";
import { computed, h } from "vue";
import { useRoute } from "vue-router";

import { Badge, DataTable, StatusBadge, useDataTable } from "@/components";
import { demoTasks } from "@/demo/mock/data";
import { mockPaginated } from "@/demo/mock/fetch";
import type { DemoTask } from "@/demo/mock/data";

const route = useRoute();
const projectId = computed(() => String(route.params.projectId || "demo-1"));

const TASK_STATUS_META: Record<string, { label: string; tone: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"; description: string }> = {
  running: { label: "运行中", tone: "warning", description: "执行中" },
  success: { label: "成功", tone: "success", description: "已完成" },
  failed: { label: "失败", tone: "destructive", description: "执行失败" },
  queued: { label: "排队中", tone: "secondary", description: "等待执行" },
};

/** 受限项目隐藏一条任务，演示子视图间数据差异 */
const rows = computed(() => (projectId.value === "demo-2" ? demoTasks.slice(0, 5) : demoTasks));

const columns = computed<ColumnDef<DemoTask>[]>(() => [
  { accessorKey: "name", header: "任务名称", size: 200, cell: ({ row }) => h("span", { class: "font-medium" }, row.original.name) },
  {
    accessorKey: "type",
    header: "类型",
    size: 110,
    cell: ({ row }) => h(Badge, { variant: "outline" }, () => ({ index: "索引", convert: "转换", extract: "抽取" }[row.original.type])),
  },
  {
    accessorKey: "status",
    header: "状态",
    size: 100,
    cell: ({ row }) => h(StatusBadge, TASK_STATUS_META[row.original.status]),
  },
  { accessorKey: "progress", header: "进度", size: 90, cell: ({ row }) => `${row.original.progress}%` },
  { accessorKey: "createdAt", header: "创建时间", size: 140, cell: ({ row }) => h("span", { class: "text-muted-foreground text-xs" }, row.original.createdAt) },
]);

const dataTable = useDataTable<DemoTask>({
  columns: columns.value,
  remoteFetchFn: (query) => mockPaginated(rows.value, { page: query.page, page_size: query.page_size }),
});
</script>

<template>
  <main class="flex h-full min-h-0 flex-col overflow-hidden">
    <div class="mx-auto flex min-h-0 w-full flex-1 flex-col gap-4 overflow-hidden p-4 pb-0">
      <div class="flex shrink-0 flex-col gap-2">
        <h1 class="text-2xl font-semibold tracking-normal">任务</h1>
        <p class="text-sm text-muted-foreground">高度链表格形态：页头固定，表格内部滚动（对照概览子视图的整页滚动）。</p>
      </div>
      <div class="flex min-h-0 flex-1 flex-col">
        <DataTable :data-table="dataTable" :fixed-layout="true" data-testid="demo-workspace-tasks" />
      </div>
    </div>
  </main>
</template>
