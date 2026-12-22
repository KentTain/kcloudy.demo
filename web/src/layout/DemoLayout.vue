<script setup lang="ts">
/**
 * demo 独立站点自有布局：侧边栏固定菜单（五分组，前端写死不消费后端菜单）
 * + 顶栏（站点标题 + 当前页名 + 仓库链接）+ 内容区 RouterView。
 */
import { ExternalLink, LayoutGrid, Menu } from "@lucide/vue";
import { computed, nextTick, ref, watch } from "vue";
import { RouterLink, RouterView, useRoute } from "vue-router";

type MenuLeaf = { title: string; url: string };
type MenuGroup = { title: string; leaves: MenuLeaf[] };

const GROUPS: MenuGroup[] = [
  {
    title: "组件总览",
    leaves: [
      { title: "基础控件与徽标", url: "/basics" },
      { title: "表单控件与宽度对照", url: "/form-controls" },
      { title: "反馈与浮层", url: "/feedback" },
    ],
  },
  {
    title: "列表与表格",
    leaves: [
      { title: "查询列表页", url: "/list" },
      { title: "表格增量能力", url: "/table-features" },
      { title: "左树右表", url: "/tree-table" },
      { title: "左列表右表", url: "/list-detail" },
    ],
  },
  {
    title: "详情与工作台",
    leaves: [
      { title: "详情页与侧滑", url: "/detail" },
      { title: "资源工作台", url: "/workspace" },
      { title: "仪表盘", url: "/dashboard" },
    ],
  },
  {
    title: "表单范式",
    leaves: [
      { title: "弹窗表单", url: "/modal-form" },
      { title: "页签与分步弹窗", url: "/wizard-dialog" },
      { title: "页面级向导", url: "/wizard-page" },
      { title: "设置页与动态表单", url: "/settings" },
    ],
  },
  {
    title: "专项能力",
    leaves: [
      { title: "文档选择器", url: "/pickers" },
      { title: "上传预览与编辑器", url: "/upload-preview" },
      { title: "分类导航市场页", url: "/market" },
    ],
  },
];

const route = useRoute();
const currentTitle = computed(() => (route.meta?.title as string) ?? "组件示例");

// 内容区滚动容器：路由切换重置滚动位置（覆盖浏览器对滚动容器的位置恢复）
const scrollEl = ref<HTMLElement | null>(null);
watch(
  () => route.fullPath,
  async () => {
    await nextTick();
    if (scrollEl.value) scrollEl.value.scrollTop = 0;
  }
);
</script>

<template>
  <div class="bg-background text-foreground flex h-svh overflow-hidden">
    <!-- 侧边栏：固定菜单（前端写死） -->
    <aside class="hidden w-60 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground md:flex">
      <div class="flex flex-col gap-1 border-b px-4 py-4">
        <div class="flex items-center gap-2">
          <LayoutGrid class="text-primary size-5" />
          <span class="text-sm font-semibold">组件示例 · kcloudy</span>
        </div>
        <span class="text-muted-foreground text-xs">UI 范式与通用组件样板间</span>
      </div>
      <nav class="flex-1 overflow-y-auto px-2 py-3">
        <div v-for="group in GROUPS" :key="group.title" class="mb-3">
          <div class="text-muted-foreground px-3 py-1 text-xs font-medium">{{ group.title }}</div>
          <ul class="flex flex-col gap-0.5">
            <li v-for="leaf in group.leaves" :key="leaf.url">
              <RouterLink
                :to="leaf.url"
                class="hover:bg-accent hover:text-accent-foreground block rounded-md px-3 py-1.5 text-sm transition-colors"
                :class="route.path === leaf.url || route.path.startsWith(leaf.url + '/') ? 'bg-accent text-accent-foreground font-medium' : ''"
              >
                {{ leaf.title }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </nav>
      <div class="border-t px-4 py-3 text-xs">
        <a
          href="https://platform.kcloudy.com"
          target="_blank"
          rel="noopener noreferrer"
          class="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
        >
          <ExternalLink class="size-3.5" />
          AI 平台
        </a>
        <a
          href="https://gitee.com/kenttian/kcloudy.demo"
          target="_blank"
          class="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 mt-1"
        >
          <ExternalLink class="size-3.5" />
          kcloudy.demo
        </a>
      </div>
    </aside>

    <!-- 主区：顶栏 + 内容 -->
    <div class="flex min-w-0 flex-1 flex-col overflow-hidden">
      <header class="flex h-12 shrink-0 items-center gap-3 border-b px-5">
        <Menu class="text-muted-foreground size-4 md:hidden" />
        <span class="text-sm font-medium">{{ currentTitle }}</span>
        <span class="text-muted-foreground ml-auto text-xs">组件示例 · 独立样板间</span>
      </header>
      <main class="min-h-0 flex-1 overflow-hidden">
        <!-- 滚动责任上收布局：页面内不再各自包滚动容器 -->
        <div ref="scrollEl" :key="route.fullPath" class="h-full min-h-0 overflow-y-auto">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>
