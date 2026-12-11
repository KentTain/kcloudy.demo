<script setup lang="ts">
/**
 * demo 宽度规范正反对照容器：错误示范与正确示范并排，标注技能条款出处。
 * 仅服务 demo 模块。
 */
defineProps<{
  spec: string;
}>();
</script>

<template>
  <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
    <div class="flex flex-col gap-2 rounded-md border border-destructive/40 bg-destructive/5 p-4">
      <div class="flex items-center gap-2 text-sm font-medium text-destructive">
        <span>❌ 错误示范</span>
        <span class="text-muted-foreground text-xs">{{ spec }}</span>
      </div>
      <slot name="wrong" />
    </div>
    <div class="flex flex-col gap-2 rounded-md border border-primary/40 bg-primary/5 p-4">
      <div class="flex items-center gap-2 text-sm font-medium text-primary">
        <span>✅ 正确示范</span>
        <span class="text-muted-foreground text-xs">{{ spec }}</span>
      </div>
      <slot name="right" />
    </div>
  </div>
</template>
