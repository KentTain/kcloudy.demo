<template>
  <!--
    页面范例：「详情布局加子路由视图（资源工作台）」演示（ui-resource-detail-layout）。
    骨架复刻 KnowledgeDetailLayout：图标侧栏 + 头部项目切换器 + 子视图守卫。
  -->
  <SidebarProvider
    class="h-screen p-2 pl-0 bg-sidebar"
    :style="{
      '--sidebar-width': '350px',
      '--sidebar-width-icon': '48px',
    }">
    <aside class="hidden w-22 shrink-0 border-r border-white/8 bg-sidebar px-4 py-6 lg:flex lg:flex-col lg:items-center lg:gap-6">
      <RouterLink
        class="flex h-12 w-12 items-center justify-center rounded-2xl cursor-pointer hover:text-primary"
        :to="goBackUrl"
        title="返回组件示例">
        <House class="size-6" />
      </RouterLink>
      <nav class="mt-2 flex h-full min-h-0 flex-1 flex-col items-center gap-4 overflow-y-auto scrollbar-none">
        <RouterLink
          v-for="item in menuItems"
          :key="item.title"
          :to="item.url"
          :title="item.title"
          class="flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl text-gray-700 cursor-pointer transition-colors hover:bg-white"
          :class="isActive(item.url) ? 'border-white bg-white text-primary' : ''">
          <component class="size-5" :is="item.icon" />
          <span class="text-sm font-medium">{{ item.title }}</span>
        </RouterLink>
      </nav>
    </aside>
    <SidebarInset class="min-h-0 rounded-lg overflow-hidden">
      <div class="dataset-header-container mx-4 flex items-center justify-between border-b border-border py-4 pb-3">
        <div class="flex min-w-0 flex-1 items-center">
          <RouterLink class="back-icon-wrap" :to="goBackUrl">
            <ArrowLeftIcon class="mr-2 h-5 w-5 cursor-pointer hover:text-red-600" />
          </RouterLink>
          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <Button
                class="data-[state=open]:bg-accent-foreground/5 hover:bg-accent-foreground/5 max-w-[320px] justify-start px-4"
                size="lg"
                variant="ghost"
                :title="currentProject?.name">
                <div class="flex w-full items-center gap-2 leading-none">
                  <div class="flex h-7 min-w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <FolderKanbanIcon class="h-4 w-4" />
                  </div>
                  <span class="mx-auto truncate font-semibold">{{ currentProject?.name || "--" }}</span>
                  <ChevronDownIcon class="ml-auto h-4 w-4" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" class="max-h-80 overflow-y-auto">
              <DropdownMenuItem v-for="item in DEMO_PROJECTS" :key="item.id" as-child>
                <div
                  class="mb-1 cursor-pointer py-2"
                  :class="item.id === projectId ? 'bg-accent' : ''"
                  @click="handleSelectProject(item.id)">
                  <div class="flex items-center gap-2">
                    <div class="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <FolderKanbanIcon class="h-3.5 w-3.5" />
                    </div>
                    <div class="flex min-w-0 flex-col leading-none">
                      <span class="mx-auto max-w-68 truncate">{{ item.name }}</span>
                      <span class="mt-1 text-xs text-muted-foreground">{{ item.description }}</span>
                    </div>
                  </div>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Badge v-if="currentProject" variant="outline">{{ currentProject.tag }}</Badge>
      </div>
      <div class="min-h-0 flex-1 overflow-hidden"><RouterView /></div>
    </SidebarInset>
  </SidebarProvider>
</template>

<script setup lang="ts">
import { ArrowLeftIcon, BarChart3Icon, ChevronDownIcon, FolderKanbanIcon, House, UsersIcon } from "@lucide/vue";
import { computed, watch } from "vue";
import { RouterLink, RouterView, useRoute, useRouter } from "vue-router";
import { Badge, Button } from "@/components";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

/** mock 项目集：demo-2 无「成员」子页，演示切换保持子页 + 守卫回退 */
const DEMO_PROJECTS = [
  { id: "demo-1", name: "示例项目 Alpha", description: "全功能演示", tag: "标准" },
  { id: "demo-2", name: "受限项目 Beta", description: "无成员子页（守卫回退演示）", tag: "受限" },
] as const;

interface Project {
  id: string;
  name: string;
  description: string;
  tag: string;
}

/** 无「成员」子页的项目 id 集（守卫演示） */
const NO_MEMBER_PROJECTS = new Set(["demo-2"]);

const route = useRoute();
const router = useRouter();
const goBackUrl = "/demo/basics";
const projectId = computed(() => String(route.params.projectId || "demo-1"));
const currentProject = computed<Project | undefined>(() =>
  DEMO_PROJECTS.find((item) => item.id === projectId.value)
);

const menuItems = computed(() => {
  const items = [
    { icon: BarChart3Icon, title: "概览", url: `/demo/workspace/${projectId.value}/dashboard`, permission: true },
    { icon: FolderKanbanIcon, title: "任务", url: `/demo/workspace/${projectId.value}/tasks`, permission: true },
    {
      icon: UsersIcon,
      title: "成员",
      url: `/demo/workspace/${projectId.value}/members`,
      permission: !NO_MEMBER_PROJECTS.has(projectId.value),
    },
  ];
  return items.filter((item) => item.permission);
});

function isActive(url: string): boolean {
  return route.path === url || route.path.startsWith(`${url}/`);
}

/** 当前子页段；不可用子页守卫回退默认子视图 dashboard */
function currentSubPage(): string {
  const parts = route.path.split("/").filter(Boolean);
  const page = parts[parts.length - 1];
  if (!page || page === projectId.value) return "dashboard";
  return page;
}

function isSubPageAllowed(targetProjectId: string, subPage: string): boolean {
  if (subPage === "members" && NO_MEMBER_PROJECTS.has(targetProjectId)) return false;
  return true;
}

/** 切换项目：保持当前子页；目标项目不可用该子页时回退默认子视图 */
function handleSelectProject(targetProjectId: string) {
  if (targetProjectId === projectId.value) return;
  const subPage = currentSubPage();
  const fallback = !isSubPageAllowed(targetProjectId, subPage);
  router.push(`/demo/workspace/${targetProjectId}/${fallback ? "dashboard" : subPage}`);
}

/** URL 直达不可用子页（书签/手输）同样回退默认子视图 */
watch(
  projectId,
  (id) => {
    if (!isSubPageAllowed(id, currentSubPage())) {
      router.replace(`/demo/workspace/${id}/dashboard`);
    }
  },
  { immediate: true }
);
</script>
