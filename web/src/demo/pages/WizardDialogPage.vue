<script setup lang="ts">
/**
 * 页签与分步弹窗（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：「页签弹窗/分步弹窗」主范例（ui-tabs-form-modal、ui-step-form-modal）。
 * 改结构请同步 .claude/skills/ui-tabs-form-modal/、ui-step-form-modal/ 与 docs/features/demo/。
 */
import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";
import { ref } from "vue";
import * as z from "zod";

import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input, Select, Steps, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, useStepForm } from "@/components";
import { FormControl } from "@/components";
import { FormField, FormItem, FormLabel, FormMessage } from "@/components";
import DemoSection from "@/demo/components/DemoSection.vue";
import { demoDepartmentOptions, demoOwnerOptions } from "@/demo/mock/data";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import { notifySuccess } from "@/framework/utils/feedback";

const demoPriorityOptions = [
  { value: "high", label: "高" },
  { value: "medium", label: "中" },
  { value: "low", label: "低" },
];
const demoQuotaUnitOptions = [
  { value: "times", label: "次" },
  { value: "gb", label: "GB" },
  { value: "tokens", label: "万 Tokens" },
];
const demoQuotaResetOptions = [
  { value: "daily", label: "每日" },
  { value: "monthly", label: "每月" },
  { value: "none", label: "不重置" },
];
const demoNoticeIntervalOptions = [
  { value: "realtime", label: "实时" },
  { value: "hourly", label: "每小时汇总" },
  { value: "daily", label: "每日汇总" },
];

/* ── 页签弹窗：共享 useForm，提交校验完整 schema，失败切最早错误页签 ── */
const tabsOpen = ref(false);
const activeTab = ref("basic");

const tabsSchema = toTypedSchema(
  z.object({
    tabName: z.string().min(1, "名称不能为空"),
    tabOwner: z.string().min(1, "请选择负责人"),
    tabDept: z.string(),
    tabDesc: z.string().max(200, "描述过长"),
    tabPriority: z.string(),
    tabQuota: z.string(),
    tabQuotaMax: z.string(),
    tabQuotaWarn: z.string(),
    tabQuotaUnit: z.string(),
    tabQuotaReset: z.string(),
    tabNotice: z.string().max(100, "通知内容过长"),
    tabNoticeEmail: z.string(),
    tabNoticeWebhook: z.string(),
    tabNoticeInterval: z.string(),
    tabNoticeQuiet: z.string(),
  })
);
const { handleSubmit: handleTabsSubmit, resetForm: resetTabsForm } = useForm({
  validationSchema: tabsSchema,
  initialValues: {
    tabName: "",
    tabOwner: "",
    tabDept: "",
    tabDesc: "",
    tabPriority: "",
    tabQuota: "",
    tabQuotaMax: "",
    tabQuotaWarn: "",
    tabQuotaUnit: "",
    tabQuotaReset: "",
    tabNotice: "",
    tabNoticeEmail: "",
    tabNoticeWebhook: "",
    tabNoticeInterval: "",
    tabNoticeQuiet: "",
  },
});

function openTabsDialog() {
  resetTabsForm();
  activeTab.value = "basic";
  tabsOpen.value = true;
}

const onTabsSubmit = handleTabsSubmit(
  () => {
    tabsOpen.value = false;
    notifySuccess("页签表单已提交（mock）");
  },
  (errors) => {
    // 提交失败定位最早含错误的页签
    if (errors.tabName || errors.tabOwner) activeTab.value = "basic";
    else if (errors.tabQuota) activeTab.value = "quota";
    else if (errors.tabNotice) activeTab.value = "notice";
  }
);

/* ── 分步弹窗：Steps + useStepForm（向前校验途经步骤、失败定位最早错误步骤） ── */
const stepsOpen = ref(false);

const stepsSchema = toTypedSchema(
  z.object({
    stepName: z.string().min(1, "名称不能为空"),
    stepDept: z.string().min(1, "请选择部门"),
    stepDesc: z.string().max(200, "描述过长"),
    stepConfirm: z.string().min(1, "请输入确认语"),
  })
);
const { handleSubmit: handleStepsSubmit, resetForm: resetStepsForm, validateField: validateStepField } = useForm({
  validationSchema: stepsSchema,
  initialValues: { stepName: "", stepDept: "", stepDesc: "", stepConfirm: "" },
});

const wizardSteps = [
  { title: "基本信息", fields: ["stepName", "stepDept"] },
  { title: "补充说明", fields: ["stepDesc"] },
  { title: "确认提交", fields: ["stepConfirm"] },
];

const { current, stepOptions, next, prev, reset } = useStepForm({
  steps: wizardSteps,
  validateFields: async (fields) => {
    const results = await Promise.all(fields.map((field) => validateStepField(field)));
    return results.every(Boolean);
  },
});

function openStepsDialog() {
  resetStepsForm();
  reset();
  stepsOpen.value = true;
}

const onStepsSubmit = handleStepsSubmit(() => {
  stepsOpen.value = false;
  notifySuccess("分步表单已提交（mock）");
});
</script>

<template>
    <div class="h-full min-h-0 overflow-y-auto">
  <AppPage description="页签分组字段弹窗 + 垂直 Steps 分步弹窗；共享 useForm、失败定位最早错误页签/步骤。" title="页签与分步弹窗">
    <DemoSection description="页签自由切换；提交校验完整 schema，失败自动切到最早含错误页签。" spec="ui-tabs-form-modal" title="页签弹窗">
      <Button data-testid="demo-open-tabs" @click="openTabsDialog">打开页签弹窗</Button>
    </DemoSection>

    <DemoSection description="向后放行、向前校验途经步骤、提交失败定位最早错误步骤；隐藏步骤 v-show 保值。" spec="ui-step-form-modal" title="分步弹窗">
      <Button variant="outline" data-testid="demo-open-steps" @click="openStepsDialog">打开分步弹窗</Button>
    </DemoSection>

    <!-- 页签弹窗：滚动落在各 TabsContent，TabsList 与页脚固定 -->
    <Dialog :open="tabsOpen" @update:open="tabsOpen = $event">
      <DialogContent class="flex max-h-[80vh] flex-col sm:max-w-[560px]">
        <DialogHeader class="shrink-0">
          <DialogTitle>页签分组弹窗表单</DialogTitle>
          <DialogDescription>字段按主题分组、自由切换页签；内容超出时滚动落在各页签内容区，页签栏与页脚固定。</DialogDescription>
        </DialogHeader>
        <form class="flex min-h-0 flex-1 flex-col" @submit="onTabsSubmit">
          <Tabs v-model="activeTab" class="flex min-h-0 flex-1 flex-col gap-4">
            <TabsList class="shrink-0 self-start">
              <TabsTrigger value="basic">基础信息</TabsTrigger>
              <TabsTrigger value="quota">配额</TabsTrigger>
              <TabsTrigger value="notice">通知</TabsTrigger>
            </TabsList>
            <TabsContent value="basic" class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2">
              <FormField v-slot="{ componentField }" name="tabName">
                <FormItem>
                  <FormLabel>名称 *</FormLabel>
                  <FormControl><Input v-bind="componentField" data-testid="demo-tabs-name" /></FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabOwner">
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
              <FormField v-slot="{ componentField }" name="tabDept">
                <FormItem>
                  <FormLabel>所属部门</FormLabel>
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
              <FormField v-slot="{ componentField }" name="tabDesc">
                <FormItem>
                  <FormLabel>描述</FormLabel>
                  <FormControl><Textarea v-bind="componentField" class="field-sizing-fixed" rows="3" placeholder="选填" /></FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabPriority">
                <FormItem>
                  <FormLabel>优先级</FormLabel>
                  <FormControl>
                    <Select
                      :model-value="componentField.modelValue"
                      :options="demoPriorityOptions"
                      placeholder="选择优先级"
                      trigger-class="w-full"
                      @update:model-value="componentField['onUpdate:modelValue']"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
                          <FormField v-for="i in 6" :key="'extra-' + i" v-slot="{ componentField }" :name="'extra-' + i">
                <FormItem>
                  <FormLabel>附加信息 {{ i }}</FormLabel>
                  <FormControl><Input v-bind="componentField" placeholder="填充内容用于滚动测试" /></FormControl>
                </FormItem>
              </FormField>
</TabsContent>
            <TabsContent value="quota" class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2">
              <FormField v-slot="{ componentField }" name="tabQuota">
                <FormItem>
                  <FormLabel>配额说明</FormLabel>
                  <FormControl><Input v-bind="componentField" placeholder="选填" /></FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabQuotaMax">
                <FormItem>
                  <FormLabel>配额上限</FormLabel>
                  <FormControl><Input v-bind="componentField" type="number" min="0" /></FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabQuotaWarn">
                <FormItem>
                  <FormLabel>预警阈值（%）</FormLabel>
                  <FormControl><Input v-bind="componentField" type="number" min="0" max="100" /></FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabQuotaUnit">
                <FormItem>
                  <FormLabel>配额单位</FormLabel>
                  <FormControl>
                    <Select
                      :model-value="componentField.modelValue"
                      :options="demoQuotaUnitOptions"
                      placeholder="选择单位"
                      trigger-class="w-full"
                      @update:model-value="componentField['onUpdate:modelValue']"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabQuotaReset">
                <FormItem>
                  <FormLabel>重置周期</FormLabel>
                  <FormControl>
                    <Select
                      :model-value="componentField.modelValue"
                      :options="demoQuotaResetOptions"
                      placeholder="选择重置周期"
                      trigger-class="w-full"
                      @update:model-value="componentField['onUpdate:modelValue']"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
                          <FormField v-for="i in 6" :key="'extra-' + i" v-slot="{ componentField }" :name="'extra-' + i">
                <FormItem>
                  <FormLabel>附加信息 {{ i }}</FormLabel>
                  <FormControl><Input v-bind="componentField" placeholder="填充内容用于滚动测试" /></FormControl>
                </FormItem>
              </FormField>
</TabsContent>
            <TabsContent value="notice" class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2">
              <FormField v-slot="{ componentField }" name="tabNotice">
                <FormItem>
                  <FormLabel>通知内容</FormLabel>
                  <FormControl><Textarea v-bind="componentField" class="field-sizing-fixed" rows="3" placeholder="选填" /></FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabNoticeEmail">
                <FormItem>
                  <FormLabel>通知邮箱</FormLabel>
                  <FormControl><Input v-bind="componentField" type="email" placeholder="name@example.com" /></FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabNoticeWebhook">
                <FormItem>
                  <FormLabel>Webhook 地址</FormLabel>
                  <FormControl><Input v-bind="componentField" placeholder="https://…" /></FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabNoticeInterval">
                <FormItem>
                  <FormLabel>通知频率</FormLabel>
                  <FormControl>
                    <Select
                      :model-value="componentField.modelValue"
                      :options="demoNoticeIntervalOptions"
                      placeholder="选择通知频率"
                      trigger-class="w-full"
                      @update:model-value="componentField['onUpdate:modelValue']"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
              <FormField v-slot="{ componentField }" name="tabNoticeQuiet">
                <FormItem>
                  <FormLabel>免打扰时段</FormLabel>
                  <FormControl><Input v-bind="componentField" placeholder="如 22:00-08:00" /></FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>
                          <FormField v-for="i in 6" :key="'extra-' + i" v-slot="{ componentField }" :name="'extra-' + i">
                <FormItem>
                  <FormLabel>附加信息 {{ i }}</FormLabel>
                  <FormControl><Input v-bind="componentField" placeholder="填充内容用于滚动测试" /></FormControl>
                </FormItem>
              </FormField>
</TabsContent>
          </Tabs>
          <DialogFooter class="shrink-0 gap-2 pt-3">
            <Button type="button" variant="outline" @click="tabsOpen = false">取消</Button>
            <Button type="submit">提交</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>

    <!-- 分步弹窗 -->
    <Dialog :open="stepsOpen" @update:open="stepsOpen = $event">
      <DialogContent class="flex max-h-[80vh] flex-col sm:max-w-[640px]">
        <DialogHeader class="shrink-0">
          <DialogTitle>分步弹窗表单</DialogTitle>
          <DialogDescription>左侧垂直步骤条 + 共享 useForm；点击仅 emit，由消费方校验放行。</DialogDescription>
        </DialogHeader>
        <form class="flex min-h-0 flex-1 flex-col" @submit="onStepsSubmit">
          <div class="flex min-h-0 flex-1 gap-4 overflow-hidden py-2">
            <div class="shrink-0">
              <Steps v-model="current" :steps="stepOptions" clickable orientation="vertical" @select="next" />
            </div>
            <div class="min-h-0 flex-1 overflow-y-auto px-2">
              <div v-show="current === 1" class="flex flex-col gap-4">
                <FormField v-slot="{ componentField }" name="stepName">
                  <FormItem>
                    <FormLabel>名称 *</FormLabel>
                    <FormControl><Input v-bind="componentField" data-testid="demo-steps-name" /></FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>
                <FormField v-slot="{ componentField }" name="stepDept">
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
              </div>
              <div v-show="current === 2" class="flex flex-col gap-4">
                <FormField v-slot="{ componentField }" name="stepDesc">
                  <FormItem>
                    <FormLabel>补充说明</FormLabel>
                    <FormControl><Input v-bind="componentField" placeholder="选填" /></FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>
              </div>
              <div v-show="current === 3" class="flex flex-col gap-4">
                <FormField v-slot="{ componentField }" name="stepConfirm">
                  <FormItem>
                    <FormLabel>确认语 *</FormLabel>
                    <FormControl><Input v-bind="componentField" placeholder="输入任意内容确认" /></FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>
              </div>
            </div>
          </div>
          <DialogFooter class="shrink-0 gap-2 pt-3">
            <Button v-if="current > 1" type="button" variant="outline" @click="prev">上一步</Button>
            <Button v-if="current < wizardSteps.length" type="button" @click="next">下一步</Button>
            <Button v-else type="submit">确定</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  </AppPage>
  </div>
</template>
