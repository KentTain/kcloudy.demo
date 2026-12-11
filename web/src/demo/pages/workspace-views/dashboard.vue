<script setup lang="ts">
/**
 * 资源工作台「概览」子视图（demo 演示，数据为模块内 mock）。
 *
 * 形态：整页滚动（h-full overflow-auto）。改结构请同步 .claude/skills/ui-resource-detail-layout/。
 */
import { computed } from "vue";
import { useRoute } from "vue-router";

import { Badge, StatCard, StatusBadge } from "@/components";
import { Card as UiCard } from "@/components/ui/card";

import { demoStatSeries } from "@/demo/mock/data";

const route = useRoute();
const projectId = computed(() => String(route.params.projectId || "demo-1"));
const series = computed(() => demoStatSeries[periodByProject.value] ?? []);
const periodByProject = computed(() => (projectId.value === "demo-2" ? "quarter" : "7d"));

const totals = computed(() => ({
  hits: series.value.reduce((sum, row) => sum + row.hits, 0),
  documents: series.value.reduce((sum, row) => sum + row.documents, 0),
}));
</script>

<template>
  <main class="h-full overflow-auto">
    <div class="w-full p-4">
      <div class="grid grid-cols-12 gap-4">
        <section class="col-span-12">
          <div class="flex min-w-0 flex-col gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="text-lg font-semibold">{{ projectId === "demo-2" ? "受限项目 Beta" : "示例项目 Alpha" }}</h1>
              <Badge variant="outline">{{ projectId === "demo-2" ? "受限" : "标准" }}</Badge>
              <StatusBadge label="启用" tone="success" description="正常运行" />
            </div>
            <p class="text-muted-foreground max-w-3xl text-sm">
              资源工作台概览子视图：整页滚动形态（对照任务/成员子视图的高度链形态）。
            </p>
          </div>
        </section>

        <section class="col-span-12">
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard label="累计命中" :value="totals.hits" unit="次" description="全部周期合计" accent="primary" />
            <StatCard label="命中文档" :value="totals.documents" unit="个" description="去重文档数" accent="success" />
            <StatCard label="任务成功率" value="92" unit="%" description="近 30 天" accent="warning" />
            <StatCard label="成员数" value="12" unit="人" description="含只读成员" accent="secondary" />
          </div>
        </section>

        <UiCard class="col-span-12">
          <div class="border-b p-4">
            <h2 class="font-semibold">项目动态</h2>
            <p class="text-muted-foreground text-sm">概览内容分区样例（整页滚动随内容增长）。</p>
          </div>
          <div class="p-4">
            <div v-for="row in series" :key="row.label" class="text-muted-foreground flex items-center justify-between border-b py-2 text-sm last:border-b-0">
              <span>{{ row.label }}</span>
              <span>命中 {{ row.hits }} 次 · 文档 {{ row.documents }} 个</span>
            </div>
          </div>
        </UiCard>
      </div>
    </div>
  </main>
</template>
