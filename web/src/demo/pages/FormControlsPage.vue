<script setup lang="ts">
/**
 * 表单控件与宽度对照（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：表单宽度规范活样例（ui-modal-form「宽度与陷阱」）。
 * 改结构请同步 .claude/skills/ui-modal-form/ 与 docs/features/demo/。
 */
import { ref } from "vue";

import {
  DateInput,
  DateTimeRangePicker,
  Input,
  Label,
  Select,
  Textarea,
  TreeSelect,
  UniversalSelect,
} from "@/components";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import DemoSection from "@/demo/components/DemoSection.vue";
import WidthContrast from "@/demo/components/WidthContrast.vue";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import Calendar from "@/components/ui/calendar/Calendar.vue";
import NumberField from "@/components/ui/number-field/NumberField.vue";
import NumberFieldContent from "@/components/ui/number-field/NumberFieldContent.vue";
import NumberFieldInput from "@/components/ui/number-field/NumberFieldInput.vue";

import { demoDepartmentOptions, demoOwnerOptions } from "@/demo/mock/data";
import type { TreeSelectNode } from "@/framework/types/tree";

/* ── 宽度对照 ── */
const wrongKeyword = ref("采购");
const wrongStatus = ref("enabled");
const rightKeyword = ref("采购");
const rightStatus = ref("enabled");
const wrongA = ref("");
const wrongB = ref("");
const rightA = ref("");
const rightB = ref("");

/* ── 自适应表单综合样例 ── */
const adaptiveSelect = ref();
const adaptiveRange = ref<[string, string]>();
const adaptiveNumber = ref();
const adaptiveDate = ref("");
const adaptiveRowSelect = ref();
const adaptiveRowNumber = ref();
const adaptiveRowDate = ref("");

/* ── 文本与数值 ── */
const textValue = ref("");
const passwordValue = ref("");
const numberValue = ref(10);
const clearableValue = ref("可一键清空的输入");
const errorValue = ref("非法内容");
const textareaAuto = ref("field-sizing-content（默认）：高度随内容自动增长。");
const textareaFixed = ref("field-sizing-fixed + rows：固定行高滚动。");

/* ── 选择控件 ── */
const selectValue = ref();
const selectSearchable = ref();
const selectMultiple = ref<string[]>([]);
const treeSelectValue = ref();
const universalValue = ref<string[]>([]);
const dateValue = ref("");
const rangeValue = ref<[string, string]>();

const treeData: TreeSelectNode[] = [
  { id: "rd", name: "研发中心", children: [{ id: "rd-fe", name: "前端组" }, { id: "rd-be", name: "后端组" }] },
  { id: "product", name: "产品部" },
  { id: "design", name: "设计组" },
];

const universalOptions = [
  { value: "u1", label: "张伟" },
  { value: "u2", label: "李静" },
  { value: "u3", label: "王浩然" },
  { value: "u4", label: "刘雨欣" },
];

/* ── ui 原子 ── */
const numberFieldValue = ref(5);
const calendarValue = ref(new Date());

const statusOptions = [
  { value: "enabled", label: "启用" },
  { value: "disabled", label: "禁用" },
];
</script>

<template>
    <div class="h-full min-h-0 overflow-y-auto">
  <AppPage
    description="form 子域组件全集与宽度规范正反对照；正确示范即表单场景的标准写法。"
    title="表单控件与宽度对照">
    <DemoSection
      description="行内 Select 必传 trigger-class=&quot;w-full&quot;（基类 w-fit 随内容收缩）；并排 flex 行内 Input 传 flex-1/定宽类。"
      spec="ui-modal-form · 宽度与陷阱"
      title="宽度规范正反对照">
      <WidthContrast spec="条款：表单行内下拉与并排输入宽度">
        <template #wrong>
          <div class="flex items-center gap-2">
            <Input v-model="wrongKeyword" placeholder="裸 Input（flex 行内收缩）" />
            <Input v-model="wrongB" placeholder="裸 Input" />
          </div>
          <div class="flex items-center gap-2">
            <Select v-model="wrongStatus" :options="statusOptions" />
            <span class="text-muted-foreground text-xs">↑ 裸 Select：随选项内容收缩</span>
          </div>
        </template>
        <template #right>
          <div class="flex items-center gap-2">
            <Input v-model="rightA" class="flex-1" placeholder="flex-1 输入框" />
            <Input v-model="rightB" class="flex-1" placeholder="flex-1 输入框" />
          </div>
          <div class="flex items-center gap-2">
            <Select v-model="rightStatus" :options="statusOptions" trigger-class="w-full" />
            <span class="text-muted-foreground text-xs">↑ trigger-class="w-full"：与输入框同宽</span>
          </div>
        </template>
      </WidthContrast>
      <div class="flex flex-wrap items-center gap-2">
        <Input v-model="wrongKeyword" class="w-52" placeholder="关键词（对照用）" />
        <Select v-model="rightKeyword" :options="demoDepartmentOptions" trigger-class="w-36" />
        <span class="text-muted-foreground text-xs">筛选区定宽场景：显式 trigger-class="w-36"，不裸传。</span>
      </div>
    </DemoSection>

    <DemoSection
      description="栅格列与并排行内混排下拉框、日期时间、数字输入框等控件——全部自动适应宽度，不出现收缩错位。"
      spec="ui-modal-form · 宽度与陷阱（活样例）"
      title="自适应表单综合样例">
      <div class="grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
        <div class="flex flex-col gap-1.5">
          <Label>下拉框（栅格列自动撑满）</Label>
          <Select v-model="adaptiveSelect" :options="demoDepartmentOptions" placeholder="选择部门" trigger-class="w-full" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>日期时间（起止自动适应）</Label>
          <DateTimeRangePicker v-model="adaptiveRange" placeholder="选择起止时间" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>数字输入框</Label>
          <Input v-model="adaptiveNumber" type="number" placeholder="0" />
        </div>
      </div>
      <div class="grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
        <div class="flex flex-col gap-1.5">
          <Label>日期（单值）</Label>
          <DateInput v-model="adaptiveDate" placeholder="选择日期" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>并排行：下拉 + 数字 + 日期（行内自适应）</Label>
          <div class="flex items-center gap-2">
            <Select v-model="adaptiveRowSelect" :options="demoOwnerOptions" trigger-class="w-40" />
            <Input v-model="adaptiveRowNumber" type="number" class="flex-1" placeholder="数量" />
            <DateInput v-model="adaptiveRowDate" class="w-36" placeholder="截止日期" />
          </div>
        </div>
      </div>
      <div class="text-muted-foreground text-xs">
        栅格列内：块级控件（Input/DateInput/DateTimeRangePicker）自动撑满；下拉传 trigger-class="w-full"。
        并排 flex 行：Select 定宽或 w-full、Input 传 flex-1、DateInput 定宽——混排不出收缩错位。
      </div>
    </DemoSection>

    <DemoSection
      description="common Input：type/clearable/error/size 与 prefix/suffix 插槽；Textarea 陷阱对照。"
      title="文本与数值输入">
      <div class="grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
        <div class="flex flex-col gap-1.5">
          <Label>文本（type=text）</Label>
          <Input v-model="textValue" placeholder="请输入内容" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>密码（type=password）</Label>
          <Input v-model="passwordValue" type="password" placeholder="请输入密码" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>数值（type=number）</Label>
          <Input v-model="numberValue" type="number" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>可清空 + 前后缀插槽</Label>
          <Input v-model="clearableValue" clearable placeholder="搜索…">
            <template #prefix>🔍</template>
          </Input>
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>校验错误态（error prop）</Label>
          <Input v-model="errorValue" error="内容包含非法字符" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>NumberField（ui 原子）</Label>
          <NumberField v-model="numberFieldValue" :min="0">
            <NumberFieldContent>
              <NumberFieldInput />
            </NumberFieldContent>
          </NumberField>
        </div>
        <Card class="md:col-span-2">
          <CardHeader>
            <CardTitle>Textarea 行高陷阱（基类 field-sizing-content 使 rows 失效）</CardTitle>
          </CardHeader>
          <CardContent class="grid gap-4 md:grid-cols-2">
            <div class="flex flex-col gap-1.5">
              <span class="text-muted-foreground text-xs">默认（高度随内容增长）</span>
              <Textarea v-model="textareaAuto" />
            </div>
            <div class="flex flex-col gap-1.5">
              <span class="text-muted-foreground text-xs">field-sizing-fixed + rows=3（固定行高滚动）</span>
              <Textarea v-model="textareaFixed" class="field-sizing-fixed" rows="3" />
            </div>
          </CardContent>
        </Card>
      </div>
    </DemoSection>

    <DemoSection
      description="common Select 声明式（options/searchable/clearable）；TreeSelect 级联树；UniversalSelect 搜索多选。"
      title="选择控件">
      <div class="grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
        <div class="flex flex-col gap-1.5">
          <Label>Select 基础（trigger-class="w-full"）</Label>
          <Select v-model="selectValue" :options="demoOwnerOptions" trigger-class="w-full" placeholder="选择负责人" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>Select 可搜索 + 可清空</Label>
          <Select v-model="selectSearchable" :options="demoDepartmentOptions" searchable clearable trigger-class="w-full" placeholder="搜索部门" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>UniversalSelect 多选（搜索）</Label>
          <UniversalSelect v-model="universalValue" :options="universalOptions" multiple searchable placeholder="搜索并选择人员" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>TreeSelect（级联树选择）</Label>
          <TreeSelect v-model="treeSelectValue" :data="treeData" show-line placeholder="选择部门" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>DateInput（范围模式含快捷项）</Label>
          <DateInput v-model="dateValue" placeholder="选择日期" />
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>DateTimeRangePicker（起止 + 时间）</Label>
          <DateTimeRangePicker v-model="rangeValue" placeholder="选择起止时间" />
        </div>
      </div>
    </DemoSection>

    <DemoSection description="Calendar / Command / InputGroup 的标准形态（低频保持 ui 原路径）。" title="ui 原子形态区">
      <div class="flex flex-wrap items-start gap-6">
        <div class="flex flex-col gap-1.5">
          <Label>Calendar（月历）</Label>
          <Calendar v-model="calendarValue" class="w-fit rounded-md border" />
          <span class="text-muted-foreground text-xs">选中：{{ calendarValue.toLocaleDateString() }}</span>
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>Command（命令面板形态）</Label>
          <Command class="w-64 rounded-md border" :auto-focus="false">
            <CommandInput placeholder="搜索命令…" />
            <CommandList>
              <CommandEmpty>无匹配结果</CommandEmpty>
              <CommandGroup heading="操作">
                <CommandItem>新建文档</CommandItem>
                <CommandItem>导出列表</CommandItem>
                <CommandItem>刷新数据</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
        <div class="flex flex-col gap-1.5">
          <Label>InputGroup（组合输入）</Label>
          <div class="flex w-72 items-center rounded-md border px-3 py-2 text-sm">
            <span class="text-muted-foreground mr-2">https://</span>
            <input class="w-full bg-transparent outline-none" placeholder="域名" />
            <span class="text-muted-foreground ml-2">.kcloudy.com</span>
          </div>
        </div>
      </div>
    </DemoSection>
  </AppPage>
  </div>
</template>
