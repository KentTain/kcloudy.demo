<script setup lang="ts">
/**
 * 页面级向导（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：「页面级向导」主范例（ui-step-form-modal 页面级变体）。
 * 改结构请同步 .claude/skills/ui-step-form-modal/ 与 docs/features/demo/。
 */
import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";
import { computed, ref } from "vue";
import * as z from "zod";

import { Button, Input, Label, Select, Steps, Textarea, useStepForm } from "@/components";
import { FormControl } from "@/components";
import { FormField, FormItem, FormLabel, FormMessage } from "@/components";
import { demoDepartmentOptions } from "@/demo/mock/data";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import { notifySuccess } from "@/framework/utils/feedback";

const wizardSchema = toTypedSchema(
  z.object({
    name: z.string().min(1, "名称不能为空"),
    department: z.string().min(1, "请选择部门"),
    description: z.string().max(200, "描述不能超过 200 字"),
    confirmText: z.string().min(1, "请输入确认语"),
  })
);

const { handleSubmit, resetForm, validateField } = useForm({
  validationSchema: wizardSchema,
  initialValues: { name: "", department: "", description: "", confirmText: "" },
});

const steps = [
  { title: "基本信息", fields: ["name", "department"] },
  { title: "补充描述", fields: ["description"] },
  { title: "确认提交", fields: ["confirmText"] },
];

const { current, stepOptions, next, prev, reset } = useStepForm({
  steps,
  validateFields: async (fields) => {
    const results = await Promise.all(fields.map((field) => validateField(field)));
    return results.every(Boolean);
  },
});

const submitted = ref(false);

const mainAction = computed(() => (current.value < steps.length ? "下一步" : "确定"));

async function handleMainAction() {
  if (current.value < steps.length) {
    next();
    return;
  }
  submitted.value = true;
  notifySuccess("向导已提交（mock）");
}

function resetWizard() {
  resetForm();
  reset();
  submitted.value = false;
}
</script>

<template>
  <AppPage description="三步向导：横向 Steps 居中 + 内容 mx-auto max-w-3xl 居中限宽 + 底栏三段式（对照 workflow 创建流程主范例）。" title="页面级向导">
    <div class="flex min-h-0 flex-1 flex-col">
      <!-- 步骤条区（居中） -->
      <div class="shrink-0 border-b pb-3">
        <Steps v-model="current" :steps="stepOptions" clickable class="flex-wrap justify-center" item-testid-prefix="demo-wizard-step" @select="next" />
      </div>

      <!-- 内容区（居中限宽） -->
      <div class="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col gap-5 py-6">
        <form v-show="current === 1" class="flex flex-col gap-5">
          <FormField v-slot="{ componentField }" name="name">
            <div class="flex flex-col gap-1.5">
              <Label>名称 *</Label>
              <Input v-bind="componentField" placeholder="请输入名称" data-testid="demo-wizard-name" />
              <FormMessage />
            </div>
          </FormField>
          <FormField v-slot="{ componentField }" name="department">
            <div class="flex flex-col gap-1.5">
              <Label>部门 *</Label>
              <Select
                :model-value="componentField.modelValue"
                :options="demoDepartmentOptions"
                placeholder="选择部门"
                trigger-class="w-full"
                @update:model-value="componentField['onUpdate:modelValue']"
              />
              <FormMessage />
            </div>
          </FormField>
        </form>
        <form v-show="current === 2" class="flex flex-col gap-5">
          <FormField v-slot="{ componentField }" name="description">
            <div class="flex flex-col gap-1.5">
              <Label>补充描述</Label>
              <Textarea v-bind="componentField" class="field-sizing-fixed" rows="4" placeholder="选填，最多 200 字" />
              <FormMessage />
            </div>
          </FormField>
        </form>
        <form v-show="current === 3" class="flex flex-col gap-5">
          <FormField v-slot="{ componentField }" name="confirmText">
            <div class="flex flex-col gap-1.5">
              <Label>确认语 *</Label>
              <Input v-bind="componentField" placeholder="输入任意内容确认提交" />
              <FormMessage />
            </div>
          </FormField>
          <div class="text-muted-foreground text-sm">
            点击「确定」为预览步主操作；步骤边界落库语义由消费方编排（demo 为 mock）。
          </div>
        </form>
        <p v-if="submitted" class="text-sm text-primary">已提交（mock）——点击「重置向导」重新演示。</p>
      </div>

      <!-- 底栏三段式：内层与内容区同宽居中，左右两翼各占一份剩余宽度保证中段真居中 -->
      <div class="flex shrink-0 items-center border-t bg-muted/20 pt-3 pb-1">
        <div class="mx-auto flex w-full max-w-3xl items-center gap-2">
          <div class="flex flex-1 justify-start">
            <Button variant="ghost" size="sm" @click="resetWizard">重置向导</Button>
          </div>
          <div class="text-muted-foreground flex flex-1 justify-center text-xs">
            第 {{ current }} / {{ steps.length }} 步 · {{ steps[current - 1]?.title }}
          </div>
          <div class="flex flex-1 justify-end gap-2">
            <Button v-if="current > 1" variant="outline" @click="prev">上一步</Button>
            <Button @click="handleMainAction">{{ mainAction }}</Button>
          </div>
        </div>
      </div>
    </div>
  </AppPage>
</template>
