<script setup lang="ts">
/**
 * 设置页与动态表单（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：设置页骨架（指南「页面骨架」：通栏二级导航，不套 AppPage）+ dynamic-form。
 * 改结构请同步 docs/components/ 与 docs/features/demo/。
 */
import { computed, ref } from "vue";

import { Button, JRModelSelector, Label, Switch } from "@/components";
import JsonRender from "@/components/json-render/JsonRender.vue";
import { buildSettingFormSpec } from "@/components/common/dynamic-form/settingFormSpec";
import type { DynamicFormField } from "@/components/common/dynamic-form/types";
import { notifySuccess } from "@/framework/utils/feedback";
import { getErrorMessage } from "@/framework/utils/feedback";

const activeSection = ref("basic");
const sections = [
  { key: "basic", label: "基础设置" },
  { key: "model", label: "模型配置" },
  { key: "notice", label: "通知" },
];

const basicName = ref("演示工作区");
const noticeEnabled = ref(true);
const noticeDigest = ref(false);

/** mock 属性树 → JsonRender spec（dynamic-form 装配链演示） */
const modelFields: DynamicFormField[] = [
  {
    name: "main_model",
    display_name: "主模型",
    description: "用于推理与生成",
    data_type: "string",
    value: null,
    can_edit: true,
    is_require: true,
    index: 1,
    ext_data: { component: "model-selector", model_type: "llm", keep_completion_params: false },
  },
  {
    name: "temperature",
    display_name: "温度",
    description: "采样温度 0-2",
    data_type: "decimal",
    value: "0.7",
    can_edit: true,
    index: 2,
    ext_data: { min: 0, max: 2, placeholder: "0.7" },
  },
  {
    name: "max_tokens",
    display_name: "最大 Token",
    data_type: "integer",
    value: "4096",
    can_edit: true,
    index: 3,
    ext_data: { min: 256, max: 32768, unit: "tokens" },
  },
];

const modelSpec = computed(() => buildSettingFormSpec(modelFields).spec);
const jrRef = ref<{ validate: () => boolean; getValues: () => Record<string, unknown> } | null>(null);

function saveBasic() {
  notifySuccess("基础设置已保存（mock）");
}

function saveModel() {
  try {
    const ok = jrRef.value?.validate() ?? false;
    if (!ok) return;
    const values = jrRef.value?.getValues() ?? {};
    notifySuccess(`模型配置已保存（mock）：${Object.keys(values).join("、")}`);
  } catch (error) {
    notifySuccess(`保存失败：${getErrorMessage(error, "校验未通过")}`);
  }
}

function saveNotice() {
  notifySuccess("通知设置已保存（mock）");
}
</script>

<template>
  <!-- 设置页骨架：通栏二级导航不套 AppPage（对照 iam PlatformSettingsPage 口径） -->
  <div class="flex h-full min-h-0 flex-col overflow-hidden">
    <nav class="flex shrink-0 items-center gap-1 border-b px-6 py-2">
      <Button
        v-for="section in sections"
        :key="section.key"
        size="sm"
        :variant="activeSection === section.key ? 'secondary' : 'ghost'"
        @click="activeSection = section.key">
        {{ section.label }}
      </Button>
    </nav>

    <div class="min-h-0 flex-1 overflow-y-auto p-6">
      <!-- 基础设置：常规表单字段组 -->
      <section v-show="activeSection === 'basic'" class="flex max-w-2xl flex-col gap-4">
        <h1 class="text-lg font-semibold">基础设置</h1>
        <div class="flex flex-col gap-1.5">
          <Label>工作区名称</Label>
          <input v-model="basicName" class="rounded-md border px-3 py-2 text-sm outline-none focus-within:ring-2" />
        </div>
        <div class="flex justify-end"><Button @click="saveBasic">保存</Button></div>
      </section>

      <!-- 模型配置：JsonRender 动态表单 + JRModelSelector（薄适配） -->
      <section v-show="activeSection === 'model'" class="flex max-w-2xl flex-col gap-4">
        <h1 class="text-lg font-semibold">模型配置（JsonRender 动态表单）</h1>
        <p class="text-muted-foreground text-sm">
          spec 由 buildSettingFormSpec 从 mock 属性树确定性转换（object/明细/标量数组与三类控件装配链）。
        </p>
        <JsonRender ref="jrRef" :spec="modelSpec" />
        <div class="flex justify-end"><Button @click="saveModel">保存</Button></div>
      </section>

      <!-- 通知：开关组 -->
      <section v-show="activeSection === 'notice'" class="flex max-w-2xl flex-col gap-4">
        <h1 class="text-lg font-semibold">通知</h1>
        <div class="flex items-center gap-3">
          <Switch id="notice-enabled" v-model="noticeEnabled" />
          <Label for="notice-enabled">启用站内通知</Label>
        </div>
        <div class="flex items-center gap-3">
          <Switch id="notice-digest" v-model="noticeDigest" />
          <Label for="notice-digest">每日摘要汇总</Label>
        </div>
        <div class="flex justify-end"><Button @click="saveNotice">保存</Button></div>
      </section>
    </div>
  </div>
</template>
