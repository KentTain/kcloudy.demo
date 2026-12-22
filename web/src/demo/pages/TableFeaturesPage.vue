<script setup lang="ts">
/**
 * 表格增量能力演示（demo 演示页，数据为模块内 mock）。
 *
 * 集中对照 DataTable 的 opt-in 能力：排序/钉选、列宽拖拽、行选择+选中浮条、
 * 行展开详情、单元格选择+编辑。用法细则见 .claude/skills/ui-data-table
 * 「增量能力」节；改结构请同步该技能。
 */
import type { ColumnDef } from "@/components";
import {
  createSelectionColumn,
  DataTable,
  DataTableSelectionBar,
  useDataTable,
} from "@/components";
import { Button } from "@/components";
import { Card as UiCard } from "@/components/ui/card";
import { InlineNumberEditor } from "@/demo/components/InlineNumberEditor";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import { notifySuccess } from "@/framework/utils/feedback";
import { h } from "vue";

interface FeatureRow {
  id: string;
  name: string;
  owner: string;
  qty: number;
}

const ROWS: FeatureRow[] = [
  { id: "f1", name: "需求评审", owner: "张三", qty: 3 },
  { id: "f2", name: "接口联调", owner: "李四", qty: 5 },
  { id: "f3", name: "回归测试", owner: "王五", qty: 8 },
  { id: "f4", name: "部署演练", owner: "赵六", qty: 2 },
  { id: "f5", name: "文档补齐", owner: "钱七", qty: 6 },
];

function localTable(columns: ColumnDef<FeatureRow>[], options: Record<string, unknown> = {}) {
  return useDataTable<FeatureRow>({
    columns,
    remoteFetchFn: async () => ({ data: ROWS, total: ROWS.length }),
    ...options,
  });
}

/* ── 1. 排序 + 列钉选（本地排序演示；操作列右钉） ── */
const sortPinTable = localTable(
  [
    { accessorKey: "name", header: "任务", size: 180 },
    { accessorKey: "owner", header: "负责人", size: 120 },
    { accessorKey: "qty", header: "工时", size: 100, enableSorting: false },
    {
      id: "actions",
      header: "操作",
      size: 110,
      enablePinning: true,
      cell: () => h("span", { class: "text-xs text-muted-foreground" }, "钉住右端"),
    },
  ] as ColumnDef<FeatureRow>[],
  {
    enableSorting: true,
    enableLocalSorting: true,
    initialState: { columnPinning: { end: ["actions"] } },
  }
);

/* ── 2. 列宽拖拽 ── */
const resizeTable = localTable(
  [
    { accessorKey: "name", header: "任务（拖右缘调宽）", size: 260 },
    { accessorKey: "owner", header: "负责人", size: 120 },
    { accessorKey: "qty", header: "工时", size: 90 },
  ] as ColumnDef<FeatureRow>[],
  { enableColumnResizing: true }
);

/* ── 3. 行选择 + 选中浮条 ── */
const selectionTable = localTable(
  [
    createSelectionColumn<FeatureRow>(),
    { accessorKey: "name", header: "任务", size: 180 },
    { accessorKey: "owner", header: "负责人", size: 120 },
  ] as ColumnDef<FeatureRow>[],
  { enableRowSelection: true }
);

function batchSettle() {
  // demo 语义：仅提示批量操作完成（真实页面在此调接口后 refresh+清选）
  notifySuccess("批量操作完成（demo 演示）");
}

/* ── 4. 行展开详情 ── */
const expandTable = localTable(
  [
    {
      accessorKey: "name",
      header: "任务",
      size: 200,
      meta: {
        expandedContent: (row: FeatureRow) =>
          h(
            "div",
            { class: "text-sm text-muted-foreground" },
            `${row.name} 的详情：负责人 ${row.owner}，工时 ${row.qty} 天。`
          ),
      },
    },
    { accessorKey: "owner", header: "负责人", size: 120 },
  ] as ColumnDef<FeatureRow>[]
);

/* ── 5. 单元格选择 + 编辑 ── */
const editRows = ref<FeatureRow[]>([...ROWS]);
const editTable = useDataTable<FeatureRow>({
  columns: [
    { accessorKey: "name", header: "任务（只读）", size: 180 },
    {
      accessorKey: "qty",
      header: "工时（双击编辑）",
      size: 160,
      meta: {
        editCell: {
          component: InlineNumberEditor,
          parse: (raw: unknown) => Number(raw),
        },
      },
    },
    { accessorKey: "owner", header: "负责人", size: 120 },
  ] as ColumnDef<FeatureRow>[],
  enableCellSelection: true,
  onCellEdit: ({ value }) => {
    notifySuccess(`单元格已更新为 ${value}（demo 本地写回）`);
  },
  remoteFetchFn: async () => ({ data: editRows.value, total: editRows.value.length }),
});
</script>

<template>
  <AppPage
    title="表格增量能力"
    description="DataTable 的 opt-in 能力对照演示：排序/钉选/拖宽/选中浮条/行展开/单元格编辑。全部默认关闭，显式开关才启用。"
  >
    <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
      <UiCard class="flex flex-col gap-3 p-4 shadow-sm">
        <div class="text-sm font-medium">排序 + 列钉选（本地排序，操作列右钉）</div>
        <p class="text-xs text-muted-foreground">
          enableSorting + enableLocalSorting + initialState.columnPinning（v9 逻辑语义 start/end）
        </p>
        <DataTable :data-table="sortPinTable" :fixed-layout="true" data-testid="demo-sort-pin-table" />
      </UiCard>

      <UiCard class="flex flex-col gap-3 p-4 shadow-sm">
        <div class="text-sm font-medium">列宽拖拽（onEnd 提交，Esc 取消）</div>
        <p class="text-xs text-muted-foreground">
          enableColumnResizing：拖动列头右缘手柄调整宽度，拖拽中锁表宽防失真
        </p>
        <DataTable :data-table="resizeTable" :fixed-layout="true" data-testid="demo-resize-table" />
      </UiCard>

      <UiCard class="flex flex-col gap-3 p-4 shadow-sm">
        <div class="text-sm font-medium">行选择 + 选中浮条</div>
        <p class="text-xs text-muted-foreground">
          enableRowSelection + createSelectionColumn + DataTableSelectionBar（无选中不渲染）
        </p>
        <DataTable :data-table="selectionTable" :fixed-layout="true" data-testid="demo-selection-table" />
        <DataTableSelectionBar :data-table="selectionTable">
          <Button size="sm" variant="destructive" data-testid="demo-batch-action" @click="batchSettle">
            批量操作
          </Button>
        </DataTableSelectionBar>
      </UiCard>

      <UiCard class="flex flex-col gap-3 p-4 shadow-sm">
        <div class="text-sm font-medium">行展开详情（meta.expandedContent）</div>
        <p class="text-xs text-muted-foreground">
          任一列声明 expandedContent 即自动启用首列前 chevron 列；展开态按 rowId 记忆刷新保留
        </p>
        <DataTable :data-table="expandTable" :fixed-layout="true" data-testid="demo-expand-table" />
      </UiCard>

      <UiCard class="flex flex-col gap-3 p-4 shadow-sm">
        <div class="text-sm font-medium">单元格选择 + 编辑（meta.editCell）</div>
        <p class="text-xs text-muted-foreground">
          enableCellSelection：点击选/Shift 扩展/方向键导航；「工时」列双击或 Enter 进入编辑，
          Enter 提交本地写回并回调，Esc 取消
        </p>
        <DataTable :data-table="editTable" :fixed-layout="true" data-testid="demo-cell-edit-table" />
      </UiCard>
    </div>
  </AppPage>
</template>
