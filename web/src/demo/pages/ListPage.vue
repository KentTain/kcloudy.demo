<script setup lang="ts">
/**
 * 查询列表页（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：「查询列表页」主范例（ui-list-page、ui-data-table）。
 * 改结构请同步 .claude/skills/ui-list-page/、ui-data-table/ 与 docs/features/demo/。
 */
import type { ColumnDef } from "@/components";
import { PlusIcon } from "@lucide/vue";
import { computed, h, ref } from "vue";
import { RouterLink } from "vue-router";

import {
  DataTable,
  Input,
  Pagination,
  PeopleDisplay,
  RowActions,
  Select,
  StatusBadge,
  useDataTable,
  type RowAction,
} from "@/components";
import { Button } from "@/components";
import { Card as UiCard } from "@/components/ui/card";
import DemoEmployeeFormDialog from "@/demo/components/DemoEmployeeFormDialog.vue";
import type { DemoEmployee } from "@/demo/mock/data";
import { demoEmployees } from "@/demo/mock/data";
import { mockPaginated } from "@/demo/mock/fetch";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import { confirmAction, getErrorMessage, notifyError, notifySuccess } from "@/framework/utils/feedback";
import { formatDateTime } from "@/framework/utils/format";

/** demo 状态元数据单表（ui-badge 口径） */
const DEMO_STATUS_META: Record<string, { label: string; tone: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"; description: string }> = {
  enabled: { label: "启用", tone: "success", description: "正常运行" },
  pending: { label: "待生效", tone: "warning", description: "等待确认" },
  disabled: { label: "禁用", tone: "destructive", description: "已停用" },
};

const keyword = ref("");
const statusFilter = ref("all");
const standalonePage = ref(1);
const statusOptions = [
  { value: "all", label: "全部状态" },
  { value: "enabled", label: "启用" },
  { value: "pending", label: "待生效" },
  { value: "disabled", label: "禁用" },
];

const dialogOpen = ref(false);
const dialogMode = ref<"create" | "edit">("create");
const activeEmployee = ref<DemoEmployee | null>(null);
const saving = ref(false);

/** mock 数据本地副本（演示增删改后 refresh） */
const rows = ref<DemoEmployee[]>([...demoEmployees]);

function handleResetFilters() {
  keyword.value = "";
  statusFilter.value = "all";
  dataTable.refresh(true);
}

function filteredRows(): DemoEmployee[] {
  const kw = keyword.value.trim();
  return rows.value.filter((row) => {
    const kwHit = !kw || row.name.includes(kw) || row.code.toLowerCase().includes(kw.toLowerCase());
    const statusHit = statusFilter.value === "all" || row.status === statusFilter.value;
    return kwHit && statusHit;
  });
}

const columns = computed<ColumnDef<DemoEmployee>[]>(() => [
  {
    accessorKey: "name",
    header: "名称",
    size: 220,
    cell: ({ row }) =>
      h(RouterLink, { class: "flex flex-col text-left", to: `/detail?employee=${row.original.id}` }, () => [
        h("span", { class: "font-medium hover:text-primary" }, row.original.name),
        h("span", { class: "text-muted-foreground text-xs font-mono" }, row.original.code),
      ]),
  },
  {
    accessorKey: "description",
    header: "描述",
    size: 200,
    cell: ({ row }) =>
      h("span", { class: "text-muted-foreground block truncate text-xs" }, row.original.description || "--"),
  },
  {
    accessorKey: "status",
    header: "状态",
    size: 100,
    cell: ({ row }) => h(StatusBadge, DEMO_STATUS_META[row.original.status]),
  },
  {
    accessorKey: "department",
    header: "部门",
    size: 120,
  },
  {
    accessorKey: "ownerName",
    header: "负责人 / 更新时间",
    size: 180,
    cell: ({ row }) =>
      h("div", { class: "flex flex-col gap-0.5 py-1" }, [
        h(PeopleDisplay, {
          user: {
            id: row.original.id,
            username: row.original.ownerName,
            nickname: row.original.ownerName,
            status: "active",
          },
        }),
        h("span", { class: "text-muted-foreground text-xs" }, formatDateTime(row.original.updatedAt)),
      ]),
  },
  {
    id: "actions",
    header: "操作",
    size: 140,
    cell: ({ row }) => {
      const employee = row.original;
      const actions: RowAction[] = [
        { key: "view", label: "查看", onClick: () => notifySuccess(`查看 ${employee.name}`) },
        { key: "edit", label: "编辑", onClick: () => openEdit(employee) },
        {
          key: "toggle",
          label: employee.status === "enabled" ? "禁用" : "启用",
          onClick: () => toggleStatus(employee),
        },
        {
          key: "remove",
          label: "删除",
          variant: "destructive",
          onClick: () => removeEmployee(employee),
        },
      ];
      return h(RowActions, { actions });
    },
  },
]);

const dataTable = useDataTable<DemoEmployee>({
  columns: columns.value,
  initialState: { columnPinning: { start: [], end: ["actions"] } },
  remoteFetchFn: (query) =>
    mockPaginated(filteredRows(), { page: query.page, page_size: query.page_size }),
});

function openCreate() {
  dialogMode.value = "create";
  activeEmployee.value = null;
  dialogOpen.value = true;
}

function openEdit(employee: DemoEmployee) {
  dialogMode.value = "edit";
  activeEmployee.value = employee;
  dialogOpen.value = true;
}

async function handleSubmit(data: { name: string; code: string; department: string; ownerName: string }) {
  saving.value = true;
  try {
    if (dialogMode.value === "create") {
      rows.value.unshift({
        id: `emp-new-${Date.now()}`,
        description: "",
        status: "enabled",
        updatedAt: formatDateTime(new Date().toISOString()),
        ...data,
      });
      notifySuccess("员工已创建");
    } else if (activeEmployee.value) {
      Object.assign(activeEmployee.value, data);
      notifySuccess("员工已更新");
    }
    dialogOpen.value = false;
    dataTable.refresh(true);
  } catch (error) {
    notifyError(getErrorMessage(error, "保存失败"));
  } finally {
    saving.value = false;
  }
}

async function toggleStatus(employee: DemoEmployee) {
  const enabling = employee.status !== "enabled";
  if (!(await confirmAction(`确定${enabling ? "启用" : "禁用"}「${employee.name}」？`))) return;
  employee.status = enabling ? "enabled" : "disabled";
  notifySuccess(enabling ? "已启用" : "已禁用");
  dataTable.refresh();
}

async function removeEmployee(employee: DemoEmployee) {
  if (!(await confirmAction(`确定删除「${employee.name}」？删除后不可恢复。`))) return;
  rows.value = rows.value.filter((row) => row.id !== employee.id);
  notifySuccess("已删除");
  dataTable.refresh();
}
</script>

<template>
  <AppPage
    description="AppPage + 筛选区 + 远程分页表格 + 行操作聚合 + 内挂标准弹窗，业务列表页照此页写。"
    title="查询列表页">
    <template #actions>
      <Button data-testid="demo-list-create" @click="openCreate">
        <PlusIcon class="size-4" />
        新建员工
      </Button>
    </template>

    <UiCard class="flex min-h-0 flex-1 flex-col gap-0 overflow-hidden py-0 shadow-sm">
      <div class="flex shrink-0 flex-wrap items-center gap-2 border-b px-5 py-3">
        <Input
          v-model="keyword"
          class="w-52"
          placeholder="搜索名称、编码…"
          data-testid="demo-list-keyword"
          @keyup.enter="dataTable.refresh(true)"
        />
        <Select v-model="statusFilter" :options="statusOptions" trigger-class="w-32" />
        <Button size="sm" variant="outline" @click="dataTable.refresh(true)">搜索</Button>
        <Button size="sm" variant="ghost" @click="handleResetFilters">重置</Button>
      </div>
      <div class="flex min-h-0 flex-1 flex-col px-5 pt-4">
        <DataTable :data-table="dataTable" :fixed-layout="true" data-testid="demo-list-table" />
        <div class="text-muted-foreground flex shrink-0 items-center justify-between px-1 py-2 text-xs">
          <span>表格内建分页（DataTablePagination）之外，独立 Pagination 形态对照：</span>
          <Pagination v-model:page="standalonePage" :total="rows.length" :page-size="5" />
        </div>
      </div>
    </UiCard>

    <DemoEmployeeFormDialog
      v-model:open="dialogOpen"
      :mode="dialogMode"
      :employee="activeEmployee"
      :saving="saving"
      @submit="handleSubmit"
    />
  </AppPage>
</template>
