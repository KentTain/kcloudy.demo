<script setup lang="ts">
/**
 * 反馈与浮层（demo 演示页，数据为模块内 mock）。
 *
 * 页面范例：common-feedback 陈列页。改结构请同步 docs/components/common-feedback.md 与 docs/features/demo/。
 */
import { ref } from "vue";

import { Loading, Modal, SmartTooltip } from "@/components";
import { Button } from "@/components";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import DemoSection from "@/demo/components/DemoSection.vue";
import AppPage from "@/framework/layouts/components/AppPage.vue";
import { confirmAction, notifyError, notifySuccess } from "@/framework/utils/feedback";
import HoverCard from "@/components/ui/hover-card/HoverCard.vue";
import HoverCardContent from "@/components/ui/hover-card/HoverCardContent.vue";
import HoverCardTrigger from "@/components/ui/hover-card/HoverCardTrigger.vue";
import Popover from "@/components/ui/popover/Popover.vue";
import PopoverContent from "@/components/ui/popover/PopoverContent.vue";
import PopoverTrigger from "@/components/ui/popover/PopoverTrigger.vue";
import Tooltip from "@/components/ui/tooltip/Tooltip.vue";
import TooltipContent from "@/components/ui/tooltip/TooltipContent.vue";
import TooltipTrigger from "@/components/ui/tooltip/TooltipTrigger.vue";

const modalOpen = ref(false);

async function handleConfirm() {
  const confirmed = await confirmAction("确定执行该操作吗？（confirmAction 二次确认标准链路）");
  if (confirmed) notifySuccess("已确认执行");
}

function handleMessageBoxTypes() {
  notifySuccess("操作成功（notifySuccess）");
  notifyError("操作失败（notifyError）");
}
</script>

<template>
    <div class="h-full min-h-0 overflow-y-auto">
  <AppPage
    description="MessageBox/Modal/Loading/SmartTooltip 与浮层原子的触发验证场；全部反馈走平台统一口径。"
    title="反馈与浮层">
    <DemoSection
      description="删除/危险操作用 confirmAction 二次确认；结果反馈用 notifySuccess/notifyError；禁用 window.alert/confirm。"
      spec="AGENTS 硬规则 · 反馈口径"
      title="确认与通知">
      <div class="flex flex-wrap items-center gap-2">
        <Button @click="handleConfirm">confirmAction 二次确认</Button>
        <Button variant="outline" @click="handleMessageBoxTypes">notify 成功/失败通知</Button>
        <AlertDialog>
          <AlertDialogTrigger as-child>
            <Button variant="destructive">AlertDialog 危险确认</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>确认删除该演示项？</AlertDialogTitle>
              <AlertDialogDescription>AlertDialog 用于不可逆操作的强确认场景。</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>取消</AlertDialogCancel>
              <AlertDialogAction>确认删除</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </DemoSection>

    <DemoSection description="common Modal：受控开关、尺寸与遮罩点击关闭。" title="Modal 业务弹窗">
      <div class="flex items-center gap-2">
        <Button variant="outline" @click="modalOpen = true">打开 Modal</Button>
        <Modal v-model="modalOpen" title="Modal 演示">
          <p class="text-muted-foreground text-sm">业务弹窗封装（modelValue/title/size/closable）。</p>
        </Modal>
      </div>
    </DemoSection>

    <DemoSection
      description="SmartTooltip 仅在文本溢出时触发；Tooltip/HoverCard/Popover 各自适应场景。"
      title="提示与浮层">
      <div class="flex flex-wrap items-center gap-4">
        <div class="w-40 truncate">
          <SmartTooltip content="长文本溢出时才出现的智能提示（onlyEllipsisOpen）">
            <span class="block truncate">超长文本示例：溢出截断后悬浮显示完整内容</span>
          </SmartTooltip>
        </div>
        <Tooltip>
          <TooltipTrigger as-child>
            <Button variant="outline" size="sm">Tooltip</Button>
          </TooltipTrigger>
          <TooltipContent>始终悬浮提示</TooltipContent>
        </Tooltip>
        <HoverCard>
          <HoverCardTrigger as-child>
            <Button variant="outline" size="sm">HoverCard</Button>
          </HoverCardTrigger>
          <HoverCardContent class="w-64">
            <div class="flex flex-col gap-1">
              <span class="text-sm font-medium">悬浮卡片</span>
              <span class="text-muted-foreground text-xs">适合展示实体摘要信息。</span>
            </div>
          </HoverCardContent>
        </HoverCard>
        <Popover>
          <PopoverTrigger as-child>
            <Button variant="outline" size="sm">Popover</Button>
          </PopoverTrigger>
          <PopoverContent class="w-56">
            <div class="flex flex-col gap-2">
              <span class="text-sm font-medium">弹出面板</span>
              <span class="text-muted-foreground text-xs">适合筛选器、快捷操作面板。</span>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </DemoSection>

    <DemoSection description="Loading 三种尺寸；Skeleton 骨架见基础控件页。" title="加载态">
      <div class="flex items-center gap-8">
        <div class="flex items-center gap-2">
          <Loading size="sm" />
          <span class="text-muted-foreground text-sm">sm</span>
        </div>
        <div class="flex items-center gap-2">
          <Loading size="md" />
          <span class="text-muted-foreground text-sm">md</span>
        </div>
        <div class="flex items-center gap-2">
          <Loading size="lg" />
          <span class="text-muted-foreground text-sm">lg</span>
        </div>
        <div class="flex items-center gap-2">
          <Loading size="md" text="加载中…" />
        </div>
      </div>
    </DemoSection>
  </AppPage>
  </div>
</template>
