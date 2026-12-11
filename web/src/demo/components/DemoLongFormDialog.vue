<script setup lang="ts">
/**
 * demo 长表单弹窗（独立组件）：固定头尾 + 中间滚动区；p-0 时 footer 补 m-0。
 *
 * 页面范例：ui-modal-form「长表单滚动布局」。改结构请同步 .claude/skills/ui-modal-form/。
 */
import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";
import { watch } from "vue";
import * as z from "zod";

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Select,
  Textarea,
} from "@/components";

import { demoDepartmentOptions } from "@/demo/mock/data";

const props = withDefaults(defineProps<{ open: boolean; saving?: boolean }>(), {
  open: false,
  saving: false,
});

const emit = defineEmits<{ "update:open": [value: boolean]; submit: [payload: Record<string, unknown>] }>();

const schema = toTypedSchema(
  z.object({
    field1: z.string().min(1, "第 1 项不能为空"),
    field2: z.string(),
    field3: z.string(),
    field4: z.string(),
    field5: z.string(),
    field6: z.string(),
    field7: z.string(),
    field8: z.string(),
    field9: z.string(),
    field10: z.string(),
    field11: z.string(),
    field12: z.string(),
  })
);

const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: {
    field1: "",
    field2: "",
    field3: "",
    field4: "",
    field5: "",
    field6: "",
    field7: "",
    field8: "",
    field9: "",
    field10: "",
    field11: "",
    field12: "",
  },
});

const onSubmit = handleSubmit((values) => emit("submit", values as Record<string, unknown>));

watch(
  () => props.open,
  (val) => {
    if (val) resetForm();
  },
  { immediate: true }
);

const fieldLabels = [
  "字段一 *", "字段二", "字段三", "字段四", "字段五", "字段六",
  "字段七", "字段八", "字段九", "字段十", "字段十一", "字段十二",
];
</script>

<template>
  <Dialog :open="open" @update:open="$emit('update:open', $event)">
    <DialogContent class="flex max-h-[90vh] flex-col gap-0 p-0 sm:max-w-[640px]">
      <DialogHeader class="shrink-0 px-6 py-4">
        <DialogTitle>长表单滚动布局</DialogTitle>
        <DialogDescription>标题与底部按钮始终可见，仅中间区滚动；p-0 时 DialogFooter 补 m-0。</DialogDescription>
      </DialogHeader>
      <form class="flex min-h-0 flex-1 flex-col" @submit="onSubmit">
        <div class="min-h-0 flex-1 overflow-y-auto px-6 py-4">
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField v-slot="{ componentField }" name="field1">
              <FormItem>
                <FormLabel>字段一 *</FormLabel>
                <FormControl><Input v-bind="componentField" placeholder="必填" data-testid="demo-long-field1" /></FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
            <FormField v-slot="{ componentField }" name="field2">
              <FormItem>
                <FormLabel>字段二（Select）</FormLabel>
                <FormControl>
                  <Select
                    :model-value="componentField.modelValue"
                    :options="demoDepartmentOptions"
                    placeholder="选择部门"
                    trigger-class="w-full"
                    @update:model-value="componentField['onUpdate:modelValue']"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
            <FormField v-for="(label, i) in fieldLabels.slice(2)" :key="label" v-slot="{ componentField }" :name="`field${i + 3}`">
              <FormItem>
                <FormLabel>{{ label }}</FormLabel>
                <FormControl><Input v-bind="componentField" /></FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
            <FormField v-slot="{ componentField }" name="field12">
              <FormItem class="md:col-span-2">
                <FormLabel>补充说明（Textarea）</FormLabel>
                <FormControl><Textarea v-bind="componentField" class="field-sizing-fixed" rows="2" /></FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
          </div>
        </div>
        <DialogFooter class="m-0 shrink-0 border-t px-6 py-4">
          <Button type="button" variant="outline" @click="$emit('update:open', false)">取消</Button>
          <Button type="submit" :disabled="saving">{{ saving ? "提交中..." : "确定" }}</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
