<script setup lang="ts">
/**
 * 文档选择器（demo 演示页）：common document 选择器族四件套陈列——
 * 每个组件独立 panel。组件内建取数走平台真实接口（数据策略边界：保持组件原生行为）。
 *
 * 页面范例：common document 选择器族陈列页。改结构请同步 docs/components/common-document.md。
 */
import { ref } from "vue";

import { DocumentLibraryPicker, DocumentLibrarySelect, DocumentPicker, DocumentSelect } from "@/components";
import DemoSection from "@/demo/components/DemoSection.vue";
import AppPage from "@/framework/layouts/components/AppPage.vue";

/* 下拉族（v-model 纯 id 契约，名称回显组件内部处理） */
const librarySelectId = ref<string>();
const librarySelectIds = ref<string[]>([]);
const documentSelectIds = ref<string[]>([]);
const docSelectLibraryIds = ref<string[]>([]);

/* 面板族 */
const libraryPickerIds = ref<string[]>([]);
const documentPickerIds = ref<string[]>([]);
const pickerLibraryIds = ref<string[]>([]);
</script>

<template>
    <div class="h-full min-h-0 overflow-y-auto">
  <AppPage
    description="跨域选库/选文档组件族四件套，每组件独立 panel；v-model 纯 id 契约、名称回显组件内部处理、内建取数走真实接口。"
    title="文档选择器">
    <DemoSection
      description="文档库下拉（服务端搜索 + 无尽滚动；allowTemp 可含临时库）。单选与多选两种契约。"
      title="选库下拉 · DocumentLibrarySelect">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <span class="text-muted-foreground text-xs">单选</span>
          <DocumentLibrarySelect v-model="librarySelectId" placeholder="选择文档库" />
          <span class="text-muted-foreground text-xs">当前：{{ librarySelectId || "未选择" }}</span>
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-muted-foreground text-xs">多选</span>
          <DocumentLibrarySelect v-model="librarySelectIds" multiple placeholder="选择多个文档库" />
          <span class="text-muted-foreground text-xs">当前：{{ librarySelectIds.join("、") || "未选择" }}</span>
        </div>
      </div>
    </DemoSection>

    <DemoSection
      description="文档下拉（库范围路由取数：先选库再选文档；支持类型/生命周期/处理状态筛选与多选）。"
      title="选文档下拉 · DocumentSelect">
      <div class="flex max-w-3xl flex-col gap-3">
        <DocumentLibrarySelect v-model="docSelectLibraryIds" multiple placeholder="第一步：选择库范围" />
        <DocumentSelect v-model="documentSelectIds" :library-ids="docSelectLibraryIds" multiple placeholder="第二步：选择文档（支持多选）" />
        <span class="text-muted-foreground text-xs">当前文档：{{ documentSelectIds.join("、") || "未选择" }}</span>
      </div>
    </DemoSection>

    <DemoSection description="文档库面板选择（平铺勾选列表，跨域授权/迁移场景）。" title="选库面板 · DocumentLibraryPicker">
      <div class="flex flex-col gap-2">
        <DocumentLibraryPicker v-model="libraryPickerIds" class="max-h-72" />
        <span class="text-muted-foreground text-xs">已选 {{ libraryPickerIds.length }} 个库</span>
      </div>
    </DemoSection>

    <DemoSection description="文档面板选择（库 → 目录树导航，筛选 v-model 受控）。先限定库范围再选文档。" title="选文档面板 · DocumentPicker">
      <div class="flex flex-col gap-2">
        <DocumentLibrarySelect v-model="pickerLibraryIds" placeholder="限定库范围" />
        <DocumentPicker v-model="documentPickerIds" :library-ids="pickerLibraryIds" class="max-h-64" />
        <span class="text-muted-foreground text-xs">已选 {{ documentPickerIds.length }} 个文档</span>
      </div>
    </DemoSection>
  </AppPage>
  </div>
</template>
