<script setup lang="ts">
/**
 * demo 分区演示容器：标题 + 说明 + 可选技能条款标注；内容统一包卡片面板
 * （每个示例独立 panel 区分）。仅服务 demo 模块（单模块使用，不上提 common）。
 */
import { Badge, Card } from "@/components";

defineProps<{
  title: string;
  description?: string;
  spec?: string;
}>();
</script>

<template>
  <section class="flex flex-col gap-2">
    <div class="flex shrink-0 flex-col gap-1 px-1">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-semibold">{{ title }}</h2>
        <Badge v-if="spec" variant="outline" class="text-muted-foreground text-xs">{{ spec }}</Badge>
      </div>
      <p v-if="description" class="text-muted-foreground text-sm">{{ description }}</p>
    </div>
    <Card class="rounded-lg">
      <slot />
    </Card>
  </section>
</template>
