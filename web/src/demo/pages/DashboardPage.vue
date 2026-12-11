<script setup lang="ts">
/**
 * 仪表盘（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：「仪表盘」主范例（ui-dashboard-page）——落地后回填页面范式目录形态 14 主范例占位。
 * 改结构请同步 .claude/skills/ui-dashboard-page/ 与 docs/features/demo/。
 */
import { computed, ref } from "vue";

import { Select, StatCard } from "@/components";
import { Card as UiCard } from "@/components/ui/card";
import DemoSection from "@/demo/components/DemoSection.vue";
import { demoPeriodOptions, demoStatSeries } from "@/demo/mock/data";
import AppPage from "@/framework/layouts/components/AppPage.vue";

const period = ref("7d");
const series = computed(() => demoStatSeries[period.value] ?? []);
const totals = computed(() => {
  const rows = series.value;
  const hits = rows.reduce((sum, row) => sum + row.hits, 0);
  const documents = rows.reduce((sum, row) => sum + row.documents, 0);
  const users = Math.max(...rows.map((row) => row.users), 0);
  const last = rows[rows.length - 1];
  const prev = rows[rows.length - 2] ?? last;
  const delta = prev?.hits ? Math.round(((last.hits - prev.hits) / prev.hits) * 100) : 0;
  return { hits, documents, users, delta, empty: rows.length === 0 };
});

/** 趋势折线点位（viewBox 0 0 100 40，非等比缩放） */
function toPoints(key: "hits" | "documents"): string {
  const rows = series.value;
  if (rows.length === 0) return "";
  const max = Math.max(...rows.map((row) => row[key]), 1);
  return rows
    .map((row, i) => {
      const x = (i / (rows.length - 1 || 1)) * 96 + 2;
      const y = 36 - (row[key] / max) * 30;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

const topDocuments = computed(() =>
  [...series.value].sort((a, b) => b.documents - a.documents).slice(0, 5)
);
const maxDocCount = computed(() => Math.max(...topDocuments.value.map((row) => row.documents), 1));
const changeText = computed(() => `${totals.value.delta >= 0 ? "+" : ""}${totals.value.delta}%`);
</script>

<template>
    <div class="h-full min-h-0 overflow-y-auto">
  <AppPage description="AppPage + StatCard 指标行 + 图表区 + 周期筛选；无数据周期展示空态卡不隐藏模块。" title="仪表盘">
    <template #actions>
      <Select v-model="period" :options="demoPeriodOptions" trigger-class="w-32" data-testid="demo-period-select" />
    </template>

    <DemoSection description="指标随周期切换联动；环比文案展示增减幅。" spec="ui-dashboard-page" title="核心指标区">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="问答命中"
          :value="totals.hits"
          unit="次"
          description="周期内命中总数"
          :change="changeText"
          :change-type="totals.delta >= 0 ? 'up' : 'down'"
          accent="primary"
        />
        <StatCard label="命中文档" :value="totals.documents" unit="个" description="去重命中文档数" accent="success" />
        <StatCard label="活跃用户" :value="totals.users" unit="人" description="峰值并发用户" accent="warning" />
        <StatCard label="平均响应" value="0.8" unit="秒" description="检索平均耗时" accent="secondary" />
      </div>
    </DemoSection>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <UiCard class="lg:col-span-2">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <div>
            <h2 class="font-semibold">命中趋势</h2>
            <p class="text-muted-foreground text-sm">命中次数与命中文档数随时间变化</p>
          </div>
          <span class="text-muted-foreground text-sm">{{ series.length }} 个数据点</span>
        </div>
        <div class="p-4">
          <template v-if="!totals.empty">
            <svg
              aria-label="命中趋势折线图"
              class="h-48 w-full rounded-md border bg-muted/20"
              preserveAspectRatio="none"
              role="img"
              viewBox="0 0 100 40">
              <line class="stroke-border" stroke-width="0.25" vector-effect="non-scaling-stroke" x1="2" x2="98" v-for="tick in 4" :key="tick" :y1="6 + tick * 8" :y2="6 + tick * 8" />
              <polyline
                fill="none"
                stroke="var(--primary, #2563eb)"
                stroke-width="1.5"
                vector-effect="non-scaling-stroke"
                :points="toPoints('hits')" />
              <polyline
                fill="none"
                stroke="var(--chart-2, #16a34a)"
                stroke-width="1.5"
                vector-effect="non-scaling-stroke"
                :points="toPoints('documents')" />
            </svg>
            <div class="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
              <span class="inline-flex items-center gap-1.5"><i class="bg-primary size-2 rounded-full" />命中次数</span>
              <span class="inline-flex items-center gap-1.5"><i class="size-2 rounded-full bg-green-600" />命中文档数</span>
            </div>
            <div class="mt-1 grid gap-1 px-1 text-xs text-muted-foreground" :style="{ gridTemplateColumns: `repeat(${series.length}, minmax(0, 1fr))` }">
              <span v-for="row in series" :key="row.label" class="truncate text-center">{{ row.label }}</span>
            </div>
          </template>
          <div v-else class="text-muted-foreground flex h-48 items-center justify-center rounded-md border text-sm">
            当前周期没有命中数据（空态卡，不隐藏模块）
          </div>
        </div>
      </UiCard>

      <UiCard>
        <div class="border-b p-4">
          <h2 class="font-semibold">高命中文档 Top5</h2>
          <p class="text-muted-foreground text-sm">按命中文档数排序</p>
        </div>
        <div class="flex flex-col gap-3 p-4">
          <div v-for="row in topDocuments" :key="row.label" class="flex items-center gap-2">
            <span class="text-muted-foreground w-12 shrink-0 text-xs">{{ row.label }}</span>
            <div class="bg-muted h-2 flex-1 overflow-hidden rounded-full">
              <div class="bg-primary h-full rounded-full" :style="{ width: `${(row.documents / maxDocCount) * 100}%` }" />
            </div>
            <span class="text-muted-foreground w-8 shrink-0 text-right text-xs">{{ row.documents }}</span>
          </div>
          <p v-if="topDocuments.length === 0" class="text-muted-foreground text-sm">暂无数据。</p>
        </div>
      </UiCard>
    </div>
  </AppPage>
  </div>
</template>
