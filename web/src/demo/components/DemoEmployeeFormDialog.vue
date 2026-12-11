<script setup lang="ts">
/**
 * demo 标准弹窗表单（独立组件契约样例）：open/mode/实体 prop/saving + submit 事件。
 *
 * 页面范例：ui-modal-form 标准形态。改结构请同步 .claude/skills/ui-modal-form/。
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
} from "@/components";

import { demoDepartmentOptions, demoOwnerOptions } from "@/demo/mock/data";
import type { DemoEmployee } from "@/demo/mock/data";

const props = withDefaults(
  defineProps<{
    open: boolean;
    mode: "create" | "edit";
    employee?: DemoEmployee | null;
    saving?: boolean;
  }>(),
  { open: false, mode: "create", employee: null, saving: false }
);

const emit = defineEmits<{
  "update:open": [value: boolean];
  submit: [data: { name: string; code: string; department: string; ownerName: string }];
}>();

const schema = toTypedSchema(
  z.object({
    name: z.string().min(1, "名称不能为空").max(50, "名称不能超过 50 个字符"),
    code: z.string().max(30, "编码不能超过 30 个字符"),
    department: z.string().min(1, "请选择部门"),
    ownerName: z.string().min(1, "请选择负责人"),
  })
);

const { handleSubmit, resetForm, setValues } = useForm({
  validationSchema: schema,
  initialValues: { name: "", code: "", department: "", ownerName: "" },
});

const onSubmit = handleSubmit((values) =>
  emit("submit", {
    name: values.name,
    code: values.code,
    department: values.department,
    ownerName: values.ownerName,
  })
);

watch(
  () => props.open,
  (val) => {
    if (!val) return;
    resetForm();
    if (props.mode === "edit" && props.employee) {
      setValues({
        name: props.employee.name,
        code: props.employee.code,
        department: props.employee.department,
        ownerName: props.employee.ownerName,
      });
    }
  },
  { immediate: true }
);
</script>

<template>
  <Dialog :open="open" @update:open="$emit('update:open', $event)">
    <DialogContent class="sm:max-w-[520px]">
      <DialogHeader>
        <DialogTitle>{{ mode === "edit" ? "编辑员工" : "新建员工" }}</DialogTitle>
        <DialogDescription>标准弹窗表单契约样例：v-model:open + mode + submit 事件。</DialogDescription>
      </DialogHeader>
      <form class="flex flex-col gap-4" @submit="onSubmit">
        <FormField v-slot="{ componentField }" name="name">
          <FormItem>
            <FormLabel>名称 *</FormLabel>
            <FormControl>
              <Input v-bind="componentField" placeholder="请输入名称" data-testid="demo-employee-name" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="code">
          <FormItem>
            <FormLabel>编码</FormLabel>
            <FormControl>
              <Input v-bind="componentField" placeholder="如 EMP-001（可选）" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="department">
          <FormItem>
            <FormLabel>部门 *</FormLabel>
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
        <FormField v-slot="{ componentField }" name="ownerName">
          <FormItem>
            <FormLabel>负责人 *</FormLabel>
            <FormControl>
              <Select
                :model-value="componentField.modelValue"
                :options="demoOwnerOptions"
                placeholder="选择负责人"
                trigger-class="w-full"
                @update:model-value="componentField['onUpdate:modelValue']"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <DialogFooter>
          <Button type="button" variant="outline" @click="$emit('update:open', false)">取消</Button>
          <Button type="submit" :disabled="saving">{{ saving ? "保存中..." : "确定" }}</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
