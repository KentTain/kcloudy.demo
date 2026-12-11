<script setup lang="ts">
/**
 * 弹窗表单（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：「弹窗表单」主范例（ui-modal-form）。
 * 改结构请同步 .claude/skills/ui-modal-form/ 与 docs/features/demo/。
 */
import { ref } from "vue";

import { Button, PeopleSelectDialog } from "@/components";
import { Card as UiCard, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DemoAllFieldFormDialog from "@/demo/components/DemoAllFieldFormDialog.vue";
import DemoLongFormDialog from "@/demo/components/DemoLongFormDialog.vue";
import DemoFormFactorDialog from "@/demo/components/DemoFormFactorDialog.vue";
import WidthContrast from "@/demo/components/WidthContrast.vue";
import DemoSection from "@/demo/components/DemoSection.vue";
import { Input, Select } from "@/components";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import { notifyError, notifySuccess } from "@/framework/utils/feedback";

const allFieldOpen = ref(false);
const longFormOpen = ref(false);
const saving = ref(false);
const contrastStatus = ref();
const peopleDialogOpen = ref(false);
const peopleDialogIds = ref<string[]>([]);

const lastPayload = ref<Record<string, unknown> | null>(null);
const matrixOpen = ref(false);
const matrixFactor = ref<"43-1" | "43-2" | "1610-3">("43-2");

async function handleAllFieldSubmit(payload: Record<string, unknown>) {
  saving.value = true;
  try {
    lastPayload.value = payload;
    allFieldOpen.value = false;
    notifySuccess("全字段表单已提交（mock）");
  } finally {
    saving.value = false;
  }
}

function handleLongSubmit(payload: Record<string, unknown>) {
  lastPayload.value = payload;
  longFormOpen.value = false;
  notifySuccess("长表单已提交（mock）");
}

function handleFailExample() {
  notifyError(getFailMessage());
}

function getFailMessage(): string {
  return "保存失败示例（notifyError 保留输入不关弹窗）";
}

const contrastOptions = [
  { value: "enabled", label: "启用" },
  { value: "disabled", label: "禁用" },
];
</script>

<template>
      <AppPage
    description="独立 FormDialog 契约、vee-validate+zod 全字段类型、长表单滚动布局、宽度对照；提交失败保留输入。"
    title="弹窗表单">
    <template #actions>
      <Button variant="outline" @click="handleFailExample">失败反馈示例</Button>
    </template>

    <DemoSection
      description="全字段类型样例（FormField 结构 + 本地 ref 管理开关类控件，open 时一并重置）。"
      spec="ui-modal-form · 标准形态"
      title="标准弹窗与长表单弹窗">
      <div class="flex flex-wrap items-center gap-2">
        <Button data-testid="demo-open-allfield" @click="allFieldOpen = true">打开全字段弹窗</Button>
        <Button variant="outline" data-testid="demo-open-longform" @click="longFormOpen = true">打开长表单弹窗</Button>
        <Button variant="outline" @click="peopleDialogOpen = true">打开人员选择弹窗（PeopleSelectDialog）</Button>
        <span v-if="peopleDialogIds.length" class="text-muted-foreground text-xs">已选 {{ peopleDialogIds.length }} 人</span>
        <span v-if="lastPayload" class="text-muted-foreground text-xs">
          最近提交：{{ Object.keys(lastPayload).length }} 个字段
        </span>
      </div>
    </DemoSection>

    <DemoSection
      description="宽高比例两档（4:3 标准 ≤2xl+80vh / 16:10 宽扁 4xl+70vh）× 分栏三档（1/2/3 栏），按内容量选档。"
      spec="ui-modal-form · 弹窗比例与分栏"
      title="弹窗形态矩阵">
      <div class="flex flex-wrap items-center gap-2">
        <Button variant="outline" data-testid="demo-open-43-1" @click="matrixFactor = '43-1'; matrixOpen = true">4:3 · 1 栏</Button>
        <Button variant="outline" data-testid="demo-open-43-2" @click="matrixFactor = '43-2'; matrixOpen = true">4:3 · 2 栏</Button>
        <Button variant="outline" data-testid="demo-open-1610-3" @click="matrixFactor = '1610-3'; matrixOpen = true">16:10 · 3 栏</Button>
      </div>
    </DemoSection>

    <DemoSection
      description="表单场景宽度规范在弹窗内的正反对照（与表单控件页同一套条款）。"
      spec="ui-modal-form · 宽度与陷阱"
      title="弹窗内宽度对照">
      <WidthContrast spec="条款：表单行内下拉与并排输入宽度">
        <template #wrong>
          <Card>
            <CardHeader><CardTitle class="text-sm">错误：裸 Select + 定宽不一致</CardTitle></CardHeader>
            <CardContent class="flex flex-col gap-3">
              <Select :options="contrastOptions" />
              <div class="flex gap-2">
                <Input placeholder="裸 Input" />
                <Input placeholder="裸 Input" />
              </div>
            </CardContent>
          </Card>
        </template>
        <template #right>
          <Card>
            <CardHeader><CardTitle class="text-sm">正确：trigger-class + flex-1</CardTitle></CardHeader>
            <CardContent class="flex flex-col gap-3">
              <Select :options="contrastOptions" trigger-class="w-full" />
              <div class="flex gap-2">
                <Input class="flex-1" placeholder="flex-1" />
                <Input class="flex-1" placeholder="flex-1" />
              </div>
            </CardContent>
          </Card>
        </template>
      </WidthContrast>
    </DemoSection>

    <DemoAllFieldFormDialog v-model:open="allFieldOpen" :saving="saving" @submit="handleAllFieldSubmit" />
    <DemoLongFormDialog v-model:open="longFormOpen" :saving="saving" @submit="handleLongSubmit" />
    <DemoFormFactorDialog v-model:open="matrixOpen" :factor="matrixFactor" />
    <PeopleSelectDialog v-model:open="peopleDialogOpen" v-model="peopleDialogIds" multiple title="选择复核人" />
  </AppPage>
  </DemoScroll>
</template>
