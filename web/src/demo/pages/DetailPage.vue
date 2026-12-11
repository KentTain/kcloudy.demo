<script setup lang="ts">
/**
 * 详情页与侧滑（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：「详情页/详情侧滑」主范例（ui-detail-page）。
 * 改结构请同步 .claude/skills/ui-detail-page/ 与 docs/features/demo/。
 */
import { ref } from "vue";

import { Button, DescriptionList, StatusBadge } from "@/components";
import DemoSection from "@/demo/components/DemoSection.vue";
import { demoEmployees } from "@/demo/mock/data";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import Sheet from "@/components/ui/sheet/Sheet.vue";
import SheetContent from "@/components/ui/sheet/SheetContent.vue";
import SheetDescription from "@/components/ui/sheet/SheetDescription.vue";
import SheetFooter from "@/components/ui/sheet/SheetFooter.vue";
import SheetHeader from "@/components/ui/sheet/SheetHeader.vue";
import SheetTitle from "@/components/ui/sheet/SheetTitle.vue";

const detailEmployee = demoEmployees[0];
const sheetOpen = ref<null | "sm" | "md" | "lg" | "xl">(null);

const SHEET_WIDTHS = [
  { size: "sm", label: "sm 档（轻表单/窄详情）", width: "data-[side=right]:sm:max-w-xl" },
  { size: "md", label: "md 档（审计/任务/常规详情，默认档）", width: "data-[side=right]:sm:max-w-2xl" },
  { size: "lg", label: "lg 档（宽表格/多列详情）", width: "data-[side=right]:sm:max-w-4xl" },
  { size: "xl", label: "xl 档（超宽表格/复杂多列详情）", width: "data-[side=right]:sm:max-w-5xl" },
] as const;

const descriptionItems = [
  { label: "员工编码", value: detailEmployee.code },
  { label: "部门", value: detailEmployee.department },
  { label: "负责人", value: detailEmployee.ownerName },
  { label: "状态", value: "启用", badgeVariant: "success" as const },
  { label: "更新时间", value: detailEmployee.updatedAt },
  { label: "备注", value: null as string | null },
];
</script>

<template>
      <AppPage
    description="同一实体的两种承载对照：路由详情页（可深链）与 Sheet 侧滑（列表上下文快查）；Sheet 三档宽度陈列。"
    title="详情页与侧滑">
    <DemoSection
      description="信息头（名称 + 状态徽标 + 操作）+ DescriptionList 只读信息 + 语义分区；空值显示 --。"
      spec="ui-detail-page · AppPage 详情页"
      title="详情页分区结构">
      <template #default>
        <div class="flex min-w-0 flex-col gap-3">
          <div class="flex flex-wrap items-center gap-3">
            <h2 class="text-lg font-semibold">{{ detailEmployee.name }}</h2>
            <StatusBadge label="启用" tone="success" description="正常运行" />
            <div class="ml-auto flex gap-2">
              <Button size="sm" variant="outline">返回</Button>
              <Button size="sm">编辑</Button>
            </div>
          </div>
          <DescriptionList :items="descriptionItems" :columns="2" bordered />
          <section class="flex flex-col gap-2">
            <h3 class="text-sm font-medium">分区一：基本信息</h3>
            <div class="text-muted-foreground rounded-md border p-4 text-sm">分区内容样例（描述该分区承载的信息）。</div>
          </section>
          <section class="flex flex-col gap-2">
            <h3 class="text-sm font-medium">分区二：关联数据</h3>
            <div class="text-muted-foreground rounded-md border p-4 text-sm">分区内容样例。</div>
          </section>
        </div>
      </template>
    </DemoSection>

    <DemoSection
      description="SheetContent 宽度覆盖必须写 data-[side=right]:sm:max-w-*（基类带 sm 断点）；三档按内容形态选。"
      spec="ui-detail-page · 详情侧滑三档"
      title="Sheet 三档宽度对照">
      <div class="flex flex-wrap gap-2">
        <Button v-for="item in SHEET_WIDTHS" :key="item.size" variant="outline" @click="sheetOpen = item.size">
          打开 {{ item.label }}
        </Button>
      </div>
      <Sheet :open="sheetOpen !== null" @update:open="sheetOpen = $event ? sheetOpen : null">
        <SheetContent
          class="flex flex-col gap-0 p-4"
          :class="SHEET_WIDTHS.find((item) => item.size === sheetOpen)?.width ?? ''">
          <SheetHeader>
            <SheetTitle>侧滑详情：{{ detailEmployee.name }}</SheetTitle>
            <SheetDescription>头部固定 + 信息卡 + 中间滚动长内容 + 底部操作。</SheetDescription>
          </SheetHeader>
          <DescriptionList :items="descriptionItems" :columns="1" bordered />
          <div class="min-h-0 flex-1 overflow-y-auto text-muted-foreground text-sm">
            <p v-for="i in 12" :key="i" class="mb-2">
              长内容样例段落 {{ i }}：侧滑中间滚动区演示，超出部分在内容区内滚动，头部与底部保持固定。
            </p>
          </div>
          <SheetFooter class="gap-2">
            <Button variant="outline" @click="sheetOpen = null">关闭</Button>
            <Button>保存</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </DemoSection>
  </AppPage>
  </DemoScroll>
</template>
