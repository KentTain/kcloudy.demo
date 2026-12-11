<script setup lang="ts">
/**
 * demo 弹窗形态矩阵演示弹窗：宽高比例两档（4:3 标准 / 16:10 宽扁）×
 * 分栏（1/2/3 栅格），占位字段填充用于观察形态与滚动行为。
 * 仅服务 demo 模块。
 */
import { computed, reactive, watch } from "vue";

import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input, Select } from "@/components";

type Factor = "43-1" | "43-2" | "1610-3";

const props = withDefaults(defineProps<{ open: boolean; factor: Factor }>(), { open: false });
const emit = defineEmits<{ "update:open": [value: boolean] }>();

const FACTOR_META: Record<
  Factor,
  { title: string; desc: string; contentClass: string; gridClass: string }
> = {
  "43-1": {
    title: "标准表单 · 1 栏",
    desc: "4:3 观感（≤2xl + 80vh），单栏：≤4 字段或窄弹窗。",
    contentClass: "flex max-h-[80vh] flex-col sm:max-w-2xl",
    gridClass: "flex flex-col gap-4",
  },
  "43-2": {
    title: "标准表单 · 2 栏",
    desc: "4:3 观感（≤2xl + 80vh），双栏栅格：标准表单默认档。",
    contentClass: "flex max-h-[80vh] flex-col sm:max-w-2xl",
    gridClass: "grid grid-cols-1 gap-4 md:grid-cols-2",
  },
  "1610-3": {
    title: "宽扁内容 · 3 栏",
    desc: "16:10 观感（4xl + 70vh），三栏栅格：字段短且多的宽扁弹窗。",
    contentClass: "flex max-h-[70vh] flex-col sm:max-w-4xl",
    gridClass: "grid grid-cols-1 gap-4 md:grid-cols-3",
  },
};

const meta = computed(() => FACTOR_META[props.factor]);

const fields = reactive<Record<string, string>>({});

watch(
  () => props.open,
  (val) => {
    if (val) Object.keys(fields).forEach((key) => delete fields[key]);
  },
  { immediate: true }
);

function submit() {
  emit("submit");
}
</script>

<template>
  <Dialog :open="open" @update:open="$emit('update:open', $event)">
    <DialogContent :class="[meta.contentClass, 'gap-0 p-0']">
      <DialogHeader class="shrink-0 px-6 py-4">
        <DialogTitle>{{ meta.title }}弹窗形态</DialogTitle>
        <DialogDescription>{{ meta.desc }}</DialogDescription>
      </DialogHeader>
      <form class="flex min-h-0 flex-1 flex-col" @submit.prevent="submit">
        <div :class="[meta.gridClass, 'min-h-0 flex-1 overflow-y-auto px-6 py-4']">
          <template v-for="i in 9" :key="i">
            <div class="flex flex-col gap-1.5" :class="i === 9 && factor === '1610-3' ? 'col-span-full' : ''">
              <span class="text-sm font-medium">字段 {{ i }}</span>
              <Input v-model="fields['f' + i]" placeholder="占位输入" />
            </div>
            <div v-if="i % 3 === 0" class="col-span-full flex flex-col gap-1.5">
              <span class="text-sm font-medium">下拉框（行内自适应 trigger-class="w-full"）</span>
              <Select
                v-model="fields['s' + i]"
                :options="[
                  { value: 'enabled', label: '启用' },
                  { value: 'disabled', label: '禁用' },
                ]"
                placeholder="选择状态"
                trigger-class="w-full"
              />
            </div>
          </template>
        </div>
        <DialogFooter class="shrink-0 gap-2 border-t px-6 py-3">
          <Button type="button" variant="outline" @click="$emit('update:open', false)">取消</Button>
          <Button type="submit">确定</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
