/**
 * demo 组件示例模块路由配置
 *
 * 叶子 path 与后端 demo/module.py 菜单树对齐（1 一级 + 5 分组 + 16 叶子）。
 * 嵌 AdminLayout 的 15 个页面以相对 path 注册；资源工作台为 standalone
 * 独立框架页（图标侧栏 + 子视图，不嵌 AdminLayout），projectId 可选参数
 * 缺省 demo-1，redirect 至概览。
 */

import type { Component } from "vue";
import type { RouteRecordRaw } from "vue-router";

const page = (
  name: string,
  path: string,
  title: string,
  component: () => Promise<{ default: Component }>
): RouteRecordRaw => ({
  path,
  name,
  component,
  meta: { title, requiresAuth: true },
});

export const demoRoutes: RouteRecordRaw[] = [
  {
    path: "demo",
    name: "DemoRoot",
    meta: { requiresAuth: true },
    children: [
      page("DemoBasics", "basics", "基础控件与徽标", () => import("@/demo/pages/BasicsPage.vue")),
      page(
        "DemoFormControls",
        "form-controls",
        "表单控件与宽度对照",
        () => import("@/demo/pages/FormControlsPage.vue")
      ),
      page("DemoFeedback", "feedback", "反馈与浮层", () => import("@/demo/pages/FeedbackPage.vue")),
      page("DemoList", "list", "查询列表页", () => import("@/demo/pages/ListPage.vue")),
      page("DemoTreeTable", "tree-table", "左树右表", () => import("@/demo/pages/TreeTablePage.vue")),
      page("DemoListDetail", "list-detail", "左列表右表", () => import("@/demo/pages/ListDetailPage.vue")),
      page("DemoDetail", "detail", "详情页与侧滑", () => import("@/demo/pages/DetailPage.vue")),
      page("DemoDashboard", "dashboard", "仪表盘", () => import("@/demo/pages/DashboardPage.vue")),
      page("DemoModalForm", "modal-form", "弹窗表单", () => import("@/demo/pages/ModalFormPage.vue")),
      page(
        "DemoWizardDialog",
        "wizard-dialog",
        "页签与分步弹窗",
        () => import("@/demo/pages/WizardDialogPage.vue")
      ),
      page(
        "DemoWizardPage",
        "wizard-page",
        "页面级向导",
        () => import("@/demo/pages/WizardPagePage.vue")
      ),
      page("DemoSettings", "settings", "设置页与动态表单", () => import("@/demo/pages/SettingsPage.vue")),
      page("DemoPickers", "pickers", "文档选择器", () => import("@/demo/pages/PickersPage.vue")),
      page(
        "DemoUploadPreview",
        "upload-preview",
        "上传预览与编辑器",
        () => import("@/demo/pages/UploadPreviewPage.vue")
      ),
      page("DemoMarket", "market", "分类导航市场页", () => import("@/demo/pages/MarketPage.vue")),
    ],
  },
  {
    // 独立框架页面：资源工作台布局（图标侧栏 + 子视图），不嵌套 AdminLayout
    path: "/demo/workspace/:projectId?",
    component: () => import("@/demo/pages/WorkspaceLayout.vue"),
    meta: { requiresAuth: true, standalone: true },
    children: [
      {
        path: "",
        name: "DemoWorkspace",
        redirect: (to) => ({ path: `${to.path}/dashboard` }),
        meta: { title: "资源工作台", hidden: true, requiresAuth: true },
        children: [
          page(
            "DemoWorkspaceDashboard",
            "dashboard",
            "概览",
            () => import("@/demo/pages/workspace-views/dashboard.vue")
          ),
          page("DemoWorkspaceTasks", "tasks", "任务", () => import("@/demo/pages/workspace-views/tasks.vue")),
          page(
            "DemoWorkspaceMembers",
            "members",
            "成员",
            () => import("@/demo/pages/workspace-views/members.vue")
          ),
        ],
      },
    ],
  },
];
