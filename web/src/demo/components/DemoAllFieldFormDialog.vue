<script setup lang="ts">
/**
 * demo 全字段类型弹窗表单（独立组件契约样例）：覆盖表单类控件全集。
 * FormField 管可校验字段；Switch/RadioGroup/Slider/Checkbox 用本地 ref 显式管理
 * （ui-modal-form：值结构特殊的控件 initForm 一并重置）。
 *
 * 页面范例：ui-modal-form 标准形态。改结构请同步 .claude/skills/ui-modal-form/。
 */
import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";
import { ref, watch } from "vue";
import * as z from "zod";

import {
  Button,
  Checkbox,
  DateInput,
  DateTimeRangePicker,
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
  Label,
  OrganizationSelect,
  PeoplePicker,
  PeopleSelect,
  Select,
  Switch,
  Textarea,
  TreeSelect,
  UniversalSelect,
} from "@/components";
import RadioGroup from "@/components/ui/radio-group/RadioGroup.vue";
import RadioGroupItem from "@/components/ui/radio-group/RadioGroupItem.vue";
import Slider from "@/components/ui/slider/Slider.vue";

import { demoDepartmentOptions, demoOwnerOptions } from "@/demo/mock/data";
import type { TreeSelectNode } from "@/framework/types/tree";

const props = withDefaults(defineProps<{ open: boolean; saving?: boolean }>(), {
  open: false,
  saving: false,
});

const emit = defineEmits<{ "update:open": [value: boolean]; submit: [payload: Record<string, unknown>] }>();

const treeData: TreeSelectNode[] = [
  { id: "cat-a", name: "分类 A", children: [{ id: "cat-a1", name: "子类 A1" }] },
  { id: "cat-b", name: "分类 B" },
];
const universalOptions = [
  { value: "u1", label: "张伟" },
  { value: "u2", label: "李静" },
  { value: "u3", label: "王浩然" },
];

const schema = toTypedSchema(
  z.object({
    name: z.string().min(1, "名称不能为空").max(50, "名称不能超过 50 个字符"),
    department: z.string().min(1, "请选择部门"),
    owner: z.string().min(1, "请选择负责人"),
    startDate: z.string().min(1, "请选择开始日期"),
    category: z.string().min(1, "请选择分类"),
    reviewers: z.array(z.string()).min(1, "至少选择一名复核人"),
    remark: z.string().max(200, "备注不能超过 200 个字符"),
  })
);

const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: { name: "", department: "", owner: "", startDate: "", category: "", reviewers: [], remark: "" },
});

/* 本地 ref 管理的非 FormField 控件状态（open 时重置） */
const enabledValue = ref(true);
const notifyTypeValue = ref("email");
const weightValue = ref([50]);
const agreedValue = ref(false);
const agreedError = ref("");
const reviewerIds = ref<string[]>([]);
const orgIds = ref<string[]>([]);
const singleOwnerId = ref<string>();

const onSubmit = handleSubmit((values) => {
  if (!agreedValue.value) {
    agreedError.value = "需勾选同意条款";
    return;
  }
  agreedError.value = "";
  emit("submit", {
    ...values,
    enabled: enabledValue.value,
    notifyType: notifyTypeValue.value,
    weight: weightValue.value[0] ?? 0,
    agreed: agreedValue.value,
    reviewers: reviewerIds.value,
    organizations: orgIds.value,
    singleOwner: singleOwnerId.value,
  });
});

watch(
  () => props.open,
  (val) => {
    if (!val) return;
    resetForm();
    enabledValue.value = true;
    notifyTypeValue.value = "email";
    weightValue.value = [50];
    agreedValue.value = false;
    agreedError.value = "";
    reviewerIds.value = [];
    orgIds.value = [];
    singleOwnerId.value = undefined;
  },
  { immediate: true }
);
</script>

<template>
  <Dialog :open="open" @update:open="$emit('update:open', $event)">
    <DialogContent class="sm:max-w-[640px]">
      <DialogHeader>
        <DialogTitle>全字段类型弹窗表单</DialogTitle>
        <DialogDescription>每字段 FormField 全结构 + FormMessage；行内 Select 均传 trigger-class="w-full"。</DialogDescription>
      </DialogHeader>
      <form class="grid grid-cols-1 gap-4 md:grid-cols-2" @submit="onSubmit">
        <FormField v-slot="{ componentField }" name="name">
          <FormItem>
            <FormLabel>名称 *</FormLabel>
            <FormControl><Input v-bind="componentField" placeholder="请输入名称" data-testid="demo-form-name" /></FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="department">
          <FormItem>
            <FormLabel>部门（Select 行内）*</FormLabel>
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
        <FormField v-slot="{ componentField }" name="owner">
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
        <FormField v-slot="{ componentField }" name="startDate">
          <FormItem>
            <FormLabel>开始日期 *</FormLabel>
            <FormControl><DateInput v-bind="componentField" placeholder="选择日期" /></FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="category">
          <FormItem>
            <FormLabel>分类（TreeSelect）*</FormLabel>
            <FormControl>
              <TreeSelect
                :model-value="componentField.modelValue"
                :data="treeData"
                show-line
                placeholder="选择分类"
                @update:model-value="componentField['onUpdate:modelValue']"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="reviewers">
          <FormItem>
            <FormLabel>复核人（UniversalSelect 多选）*</FormLabel>
            <FormControl>
              <UniversalSelect
                :model-value="componentField.modelValue"
                :options="universalOptions"
                multiple
                searchable
                placeholder="搜索并选择"
                @update:model-value="componentField['onUpdate:modelValue']"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="remark" class="md:col-span-2">
          <FormItem>
            <FormLabel>备注（Textarea field-sizing-fixed）</FormLabel>
            <FormControl><Textarea v-bind="componentField" class="field-sizing-fixed" rows="3" placeholder="选填，最多 200 字" /></FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormItem>
          <div class="flex items-center gap-3">
            <Switch id="demo-enabled" :model-value="enabledValue" @update:model-value="enabledValue = $event" />
            <Label for="demo-enabled">启用</Label>
          </div>
        </FormItem>
        <FormItem>
          <div class="flex items-center gap-3">
            <RadioGroup v-model="notifyTypeValue" class="flex gap-3">
              <Label class="flex items-center gap-1"><RadioGroupItem value="email" />邮件</Label>
              <Label class="flex items-center gap-1"><RadioGroupItem value="sms" />短信</Label>
            </RadioGroup>
          </div>
        </FormItem>
        <FormItem class="md:col-span-2">
          <div class="flex items-center gap-3">
            <Slider v-model="weightValue" :max="100" :step="1" class="max-w-48" />
            <span class="text-muted-foreground text-sm">权重 {{ weightValue[0] }}</span>
          </div>
        </FormItem>
        <FormItem class="md:col-span-2">
          <Label class="flex items-center gap-2">
            <Checkbox v-model="agreedValue" />
            我已阅读并同意条款
          </Label>
          <p v-if="agreedError" class="text-destructive text-sm">{{ agreedError }}</p>
        </FormItem>
        <FormItem class="md:col-span-2">
          <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div class="flex flex-col gap-1.5">
              <Label>审批人（PeopleSelect 多选）</Label>
              <PeopleSelect v-model="reviewerIds" multiple placeholder="搜索并选择" />
            </div>
            <div class="flex flex-col gap-1.5">
              <Label>所属组织（OrganizationSelect）</Label>
              <OrganizationSelect v-model="orgIds" multiple placeholder="选择组织" />
            </div>
            <div class="flex flex-col gap-1.5">
              <Label>单负责人（PeoplePicker）</Label>
              <PeoplePicker v-model="singleOwnerId" clearable placeholder="选择单人" />
            </div>
          </div>
        </FormItem>
        <DialogFooter class="md:col-span-2">
          <Button type="button" variant="outline" @click="$emit('update:open', false)">取消</Button>
          <Button type="submit" :disabled="saving">{{ saving ? "提交中..." : "确定" }}</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
