<script setup lang="ts">
/**
 * 基础控件与徽标（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：ui-badge 陈列页。改结构请同步 .claude/skills/ui-badge/ 与 docs/features/demo/。
 */
import { ref } from "vue";

import { Badge, Checkbox, Skeleton, StatusBadge, Switch } from "@/components";
import { Button } from "@/components";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DemoSection from "@/demo/components/DemoSection.vue";
import Empty from "@/components/ui/empty/Empty.vue";
import EmptyContent from "@/components/ui/empty/EmptyContent.vue";
import EmptyDescription from "@/components/ui/empty/EmptyDescription.vue";
import EmptyHeader from "@/components/ui/empty/EmptyHeader.vue";
import EmptyMedia from "@/components/ui/empty/EmptyMedia.vue";
import EmptyTitle from "@/components/ui/empty/EmptyTitle.vue";
import { Label } from "@/components";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import Progress from "@/components/ui/progress/Progress.vue";
import RadioGroup from "@/components/ui/radio-group/RadioGroup.vue";
import RadioGroupItem from "@/components/ui/radio-group/RadioGroupItem.vue";
import Separator from "@/components/ui/separator/Separator.vue";
import Slider from "@/components/ui/slider/Slider.vue";
import Spinner from "@/components/ui/spinner/Spinner.vue";
import Toggle from "@/components/ui/toggle/Toggle.vue";
import Avatar from "@/components/ui/avatar/Avatar.vue";
import AvatarFallback from "@/components/ui/avatar/AvatarFallback.vue";

/** demo 状态元数据单表（ui-badge 口径：状态类用 StatusBadge + 单表） */
const DEMO_STATUS_META: Record<string, { label: string; tone: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"; description: string }> = {
  enabled: { label: "启用", tone: "success", description: "正常运行" },
  pending: { label: "待生效", tone: "warning", description: "等待确认" },
  disabled: { label: "禁用", tone: "destructive", description: "已停用" },
  archived: { label: "归档", tone: "secondary", description: "只读保留" },
};

const badgeVariants = [
  { variant: "default", label: "default" },
  { variant: "secondary", label: "secondary" },
  { variant: "destructive", label: "destructive" },
  { variant: "outline", label: "outline" },
  { variant: "success", label: "success" },
  { variant: "warning", label: "warning" },
] as const;

const buttonVariants = ["primary", "secondary", "outline", "ghost", "destructive", "link"] as const;
const buttonSizes = ["xs", "sm", "md", "lg"] as const;

const switchOn = ref(true);
const checkboxChecked = ref(true);
const radioValue = ref("a");
const sliderValue = ref([40]);
const togglePressed = ref(false);
const progressValue = ref(66);
</script>

<template>
    <div class="h-full min-h-0 overflow-y-auto">
  <AppPage
    description="Button/Card/Badge/StatusBadge 与常用原子的形态陈列，选型对照 ui-badge 技能。"
    title="基础控件与徽标">
    <DemoSection
      description="六个语义档：default/secondary/destructive/outline/success/warning；状态类徽标请改用 StatusBadge + 状态元数据单表。"
      spec="ui-badge"
      title="Badge 六档语义">
      <div class="flex flex-wrap items-center gap-2">
        <Badge v-for="item in badgeVariants" :key="item.variant" :variant="item.variant">{{ item.label }}</Badge>
      </div>
    </DemoSection>

    <DemoSection
      description="状态类徽标统一走 StatusBadge + 状态元数据单表（XXX_STATUS_META），tone 限定六档；不手写调色板色类。"
      spec="ui-badge"
      title="StatusBadge 状态单表陈列">
      <div class="flex flex-wrap items-center gap-3">
        <StatusBadge v-for="(meta, key) in DEMO_STATUS_META" :key="key" v-bind="meta" />
      </div>
      <div class="text-muted-foreground text-xs">
        ❌ 反模式：手写「bg-emerald-600 text-white」等调色板配方 → ✅ 改用 StatusBadge tone（六档语义，不写色类）。
      </div>
    </DemoSection>

    <DemoSection description="业务按钮 variant × size 全组合；destructive 用于破坏性操作。" title="Button 与 Card">
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap items-center gap-2">
          <Button v-for="variant in buttonVariants" :key="variant" :variant="variant">{{ variant }}</Button>
          <Button disabled>disabled</Button>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <Button v-for="size in buttonSizes" :key="size" :size="size" variant="outline">size {{ size }}</Button>
        </div>
        <div class="grid max-w-3xl grid-cols-1 gap-3 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>卡片标题</CardTitle>
            </CardHeader>
            <CardContent class="text-muted-foreground text-sm">纯展示卡片用 common Card（无内部滚动）。</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>带操作卡片</CardTitle>
            </CardHeader>
            <CardContent class="flex items-center justify-between">
              <span class="text-muted-foreground text-sm">内容 + 右侧操作</span>
              <Button size="sm" variant="outline">操作</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DemoSection>

    <DemoSection description="受控开关与选择原子； RadioGroup/Slider/Toggle 走 ui 原路径。" title="开关与选择">
      <div class="grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
        <div class="flex items-center gap-3">
          <Switch v-model="switchOn" id="demo-switch" />
          <Label for="demo-switch">Switch：{{ switchOn ? "开" : "关" }}</Label>
        </div>
        <Label class="flex items-center gap-2">
          <Checkbox v-model="checkboxChecked" />
          Checkbox：{{ checkboxChecked ? "已勾选" : "未勾选" }}
        </Label>
        <RadioGroup v-model="radioValue" class="flex flex-col gap-2">
          <Label class="flex items-center gap-2"><RadioGroupItem value="a" />选项 A</Label>
          <Label class="flex items-center gap-2"><RadioGroupItem value="b" />选项 B</Label>
        </RadioGroup>
        <div class="flex items-center gap-3">
          <Slider v-model="sliderValue" :max="100" :step="1" class="max-w-40" />
          <span class="text-muted-foreground text-sm">Slider：{{ sliderValue[0] }}</span>
        </div>
        <div class="flex items-center gap-3">
          <Toggle v-model="togglePressed" variant="outline">Toggle：{{ togglePressed ? "按下" : "弹起" }}</Toggle>
        </div>
      </div>
    </DemoSection>

    <DemoSection description="加载、进度、头像与空态的标准形态。" title="数据呈现原子">
      <div class="flex flex-wrap items-center gap-6">
        <div class="flex flex-col gap-2">
          <Skeleton class="h-4 w-48" />
          <Skeleton class="h-4 w-36" />
          <Skeleton class="h-4 w-40" />
        </div>
        <div class="flex items-center gap-2">
          <Spinner class="size-5" />
          <span class="text-muted-foreground text-sm">Spinner</span>
        </div>
        <div class="flex items-center gap-2">
          <Progress :model-value="progressValue" class="w-40" />
          <span class="text-muted-foreground text-sm">{{ progressValue }}%</span>
        </div>
        <div class="flex items-center gap-2">
          <Avatar><AvatarFallback>张</AvatarFallback></Avatar>
          <span class="text-muted-foreground text-sm">Avatar</span>
        </div>
        <Separator class="h-8 w-px" orientation="vertical" />
        <Empty class="w-64 border">
          <EmptyHeader>
            <EmptyMedia variant="icon">📭</EmptyMedia>
            <EmptyTitle>暂无数据</EmptyTitle>
            <EmptyDescription>Empty 空态标准形态</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm" variant="outline">新建</Button>
          </EmptyContent>
        </Empty>
      </div>
    </DemoSection>
  </AppPage>
  </div>
</template>
