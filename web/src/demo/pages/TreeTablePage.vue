<script setup lang="ts">
/**
 * 左树右表（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：「左树右表」主范例（ui-left-tree-right-table-layout）。
 * 改结构请同步 .claude/skills/ui-left-tree-right-table-layout/ 与 docs/features/demo/。
 */
import type { ColumnDef } from "@tanstack/vue-table";
import { computed, h, ref } from "vue";

import { DataTable, StatusBadge, Tree, useDataTable } from "@/components";
import { Button } from "@/components";
import CheckboxTree from "@/components/common/data-display/tree/CheckboxTree.vue";
import ShadcnTree from "@/components/common/data-display/tree/shadcn-tree/ShadcnTree.vue";
import { Card as UiCard } from "@/components/ui/card";
import DemoSection from "@/demo/components/DemoSection.vue";
import type { DemoEmployee } from "@/demo/mock/data";
import { demoEmployees, demoDepartmentTree } from "@/demo/mock/data";
import { mockPaginated } from "@/demo/mock/fetch";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import type { TreeSelectNode } from "@/framework/types/tree";

/** demo 状态元数据单表（ui-badge 口径） */
const DEMO_STATUS_META: Record<string, { label: string; tone: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"; description: string }> = {
  enabled: { label: "启用", tone: "success", description: "正常运行" },
  pending: { label: "待生效", tone: "warning", description: "等待确认" },
  disabled: { label: "禁用", tone: "destructive", description: "已停用" },
};

/** mock 树：TreeSelectNode 形状（common Tree 契约） */
const treeData: TreeSelectNode[] = demoDepartmentTree.map((node) => ({
  id: node.key,
  name: node.label,
  children: node.children?.map((child) => ({ id: child.key, name: child.label })),
}));

const selectedNode = ref<TreeSelectNode | null>(null);
const checkedKeys = ref<(string | number)[]>([]);

/** 叶子节点（含自身）→ 匹配部门集合 */
function collectDeptKeys(node: TreeSelectNode | null): string[] {
  if (!selectedNode.value) return [];
  return collectLabels(node).map((label) => label);
}

function collectLabels(node: TreeSelectNode | null): string[] {
  if (!node) return [];
  const labels = [node.name];
  node.children?.forEach((child) => labels.push(...collectLabels(child)));
  return labels;
}

const filtered = computed(() => {
  if (!selectedNode.value) return demoEmployees;
  const labels = new Set(collectDeptKeys(selectedNode.value));
  return demoEmployees.filter((row) => labels.has(row.department));
});

const columns = computed<ColumnDef<DemoEmployee>[]>(() => [
  {
    accessorKey: "name",
    header: "名称",
    size: 180,
    cell: ({ row }) =>
      h("span", { class: "font-medium" }, row.original.name),
  },
  { accessorKey: "code", header: "编码", size: 110, cell: ({ row }) => h("span", { class: "text-muted-foreground text-xs font-mono" }, row.original.code) },
  { accessorKey: "department", header: "部门", size: 120 },
  {
    accessorKey: "status",
    header: "状态",
    size: 100,
    cell: ({ row }) => h(StatusBadge, DEMO_STATUS_META[row.original.status]),
  },
]);

const dataTable = useDataTable<DemoEmployee>({
  columns: columns.value,
  remoteFetchFn: (query) => mockPaginated(filtered.value, { page: query.page, page_size: query.page_size }),
});

function handleNodeClick({ node }: { node: TreeSelectNode; level: number }) {
  selectedNode.value = selectedNode.value?.id === node.id ? null : node;
  dataTable.refresh(true);
}
</script>

<template>
  <AppPage
    description="层级树节点驱动右侧表格（静态分栏默认形态）；左栏同时陈列 Tree/CheckboxTree/ShadcnTree 三形态。"
    title="左树右表">
    <div class="flex min-h-0 flex-1 gap-4">
      <UiCard class="hidden w-64 shrink-0 flex-col overflow-hidden py-0 lg:flex">
        <div class="shrink-0 border-b px-4 py-3 text-sm font-medium">组织架构（点击驱动右侧）</div>
        <div class="min-h-0 flex-1 overflow-y-auto p-3">
          <Tree
            :data="treeData"
            show-line
            default-expand-all
            @node-click="handleNodeClick"
          />
        </div>
      </UiCard>

      <div class="flex min-h-0 min-w-0 flex-1 flex-col gap-4">
        <UiCard class="flex min-h-0 flex-1 flex-col gap-0 overflow-hidden py-0 shadow-sm">
          <div class="flex shrink-0 items-center justify-between border-b px-5 py-3">
            <span class="text-sm font-medium">
              {{ selectedNode ? `「${selectedNode.name}」下的员工` : "全部员工" }}
            </span>
            <Button size="sm" variant="ghost" @click="selectedNode = null; dataTable.refresh(true)">清除筛选</Button>
          </div>
          <div class="flex min-h-0 flex-1 flex-col px-5 pt-4">
            <DataTable :data-table="dataTable" :fixed-layout="true" data-testid="demo-tree-table" />
          </div>
        </UiCard>

        <DemoSection
          description="CheckboxTree 复选级联与 ShadcnTree 连接线形态对照（勾选演示，不驱动右侧）。"
          spec="组件对照"
          title="树组件形态对照">
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div class="rounded-lg border">
              <div class="border-b px-4 py-2 text-xs text-muted-foreground">CheckboxTree（复选级联）</div>
              <div class="max-h-56 overflow-y-auto p-3">
                <CheckboxTree v-model="checkedKeys" :data="treeData" />
              </div>
            </div>
            <div class="rounded-lg border">
              <div class="border-b px-4 py-2 text-xs text-muted-foreground">ShadcnTree（连接线形态）</div>
              <div class="max-h-56 overflow-y-auto p-3">
                <ShadcnTree :data="treeData" show-line default-expand-all />
              </div>
            </div>
          </div>
        </DemoSection>
      </div>
    </div>
  </AppPage>
</template>
