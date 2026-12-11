<script setup lang="ts">
/**
 * 左列表右表（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：「左列表右表」主范例（ui-left-list-right-table-layout）。
 * 改结构请同步 .claude/skills/ui-left-list-right-table-layout/ 与 docs/features/demo/。
 */
import { computed, ref } from "vue";

import { DescriptionList, Tabs, TabsContent, TabsList, TabsTrigger, TreeList } from "@/components";
import { Card as UiCard } from "@/components/ui/card";
import DemoSection from "@/demo/components/DemoSection.vue";
import { demoFlatItems, demoDepartmentTree } from "@/demo/mock/data";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import Table from "@/components/ui/table/Table.vue";
import TableBody from "@/components/ui/table/TableBody.vue";
import TableCell from "@/components/ui/table/TableCell.vue";
import TableHead from "@/components/ui/table/TableHead.vue";
import TableHeader from "@/components/ui/table/TableHeader.vue";
import TableRow from "@/components/ui/table/TableRow.vue";

const activeId = ref(demoFlatItems[0]?.id ?? "");
const activeItem = computed(() => demoFlatItems.find((item) => item.id === activeId.value));

const treeListData = demoDepartmentTree.map((node) => ({
  key: node.key,
  label: node.label,
  children: node.children?.map((child) => ({ key: child.key, label: child.label })),
}));

const detailItems = computed(() => [
  { label: "名称", value: activeItem.value?.name ?? "--" },
  { label: "术语数", value: activeItem.value ? `${activeItem.value.termCount} 条` : "--" },
  { label: "更新时间", value: activeItem.value?.updatedAt ?? "--" },
  { label: "状态", value: "已启用" },
]);
</script>

<template>
  <AppPage
    description="扁平单选列表驱动右侧内容；右侧以页签演示「表格视图」（ui 组装 Table 对照）与「详情视图」（DescriptionList + TreeList）。"
    title="左列表右表">
    <div class="flex min-h-0 flex-1 gap-4">
      <UiCard class="hidden w-72 shrink-0 flex-col overflow-hidden py-0 lg:flex">
        <div class="shrink-0 border-b px-4 py-3 text-sm font-medium">术语库（单选驱动右侧）</div>
        <div class="min-h-0 flex-1 overflow-y-auto p-2">
          <button
            v-for="item in demoFlatItems"
            :key="item.id"
            type="button"
            class="mb-1 flex w-full flex-col items-start gap-0.5 rounded-md px-3 py-2 text-left transition-colors hover:bg-accent"
            :class="item.id === activeId ? 'bg-accent' : ''"
            @click="activeId = item.id">
            <span class="text-sm font-medium">{{ item.name }}</span>
            <span class="text-muted-foreground text-xs">{{ item.termCount }} 条术语 · {{ item.updatedAt }}</span>
          </button>
        </div>
      </UiCard>

      <div class="flex min-h-0 min-w-0 flex-1 flex-col">
        <Tabs default-value="table" class="flex min-h-0 flex-1 flex-col gap-3">
          <TabsList class="shrink-0 self-start">
            <TabsTrigger value="table">表格视图（ui Table 组装对照）</TabsTrigger>
            <TabsTrigger value="detail">详情视图（DescriptionList + TreeList）</TabsTrigger>
          </TabsList>

          <TabsContent value="table" class="min-h-0">
            <UiCard class="min-h-0 overflow-hidden py-0">
              <div class="border-b px-5 py-3 text-sm font-medium">{{ activeItem?.name ?? "--" }} · 术语抽样</div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>术语</TableHead>
                    <TableHead>释义</TableHead>
                    <TableHead class="w-32">状态</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow v-for="i in 5" :key="i">
                    <TableCell class="font-medium">术语样例 {{ i }}</TableCell>
                    <TableCell class="text-muted-foreground text-xs">{{ activeItem?.name }}的示例释义条目 {{ i }}</TableCell>
                    <TableCell>已启用</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </UiCard>
          </TabsContent>

          <TabsContent value="detail" class="min-h-0">
            <div class="flex flex-col gap-4">
              <DescriptionList :items="detailItems" :columns="2" bordered />
              <DemoSection description="TreeList：带操作按钮的树形列表形态对照。" title="TreeList 对照">
                <UiCard class="max-w-md p-3 py-0">
                  <TreeList :data="treeListData" :default-expand-level="1" />
                </UiCard>
              </DemoSection>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  </AppPage>
</template>
