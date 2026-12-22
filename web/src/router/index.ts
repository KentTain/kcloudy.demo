/**
 * demo 独立站点路由：DemoLayout 嵌套二级路由（五分组 16 页）；
 * 资源工作台保留 standalone 全屏形态（自带图标侧栏，不嵌 DemoLayout）。
 */
import type { RouteRecordRaw } from "vue-router";
import { createRouter, createWebHistory } from "vue-router";

import DemoLayout from "../layout/DemoLayout.vue";

const page = (
  name: string,
  path: string,
  title: string,
  component: () => Promise<{ default: unknown }>
): RouteRecordRaw => ({
  path,
  name,
  component,
  meta: { title },
});

export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: DemoLayout,
    redirect: "/basics",
    children: [
      page("DemoBasics", "basics", "基础控件与徽标", () => import("../demo/pages/BasicsPage.vue")),
      page(
        "DemoFormControls",
        "form-controls",
        "表单控件与宽度对照",
        () => import("../demo/pages/FormControlsPage.vue")
      ),
      page("DemoFeedback", "feedback", "反馈与浮层", () => import("../demo/pages/FeedbackPage.vue")),
      page("DemoList", "list", "查询列表页", () => import("../demo/pages/ListPage.vue")),
      page(
        "DemoTableFeatures",
        "table-features",
        "表格增量能力",
        () => import("../demo/pages/TableFeaturesPage.vue")
      ),
      page("DemoTreeTable", "tree-table", "左树右表", () => import("../demo/pages/TreeTablePage.vue")),
      page("DemoListDetail", "list-detail", "左列表右表", () => import("../demo/pages/ListDetailPage.vue")),
      page("DemoDetail", "detail", "详情页与侧滑", () => import("../demo/pages/DetailPage.vue")),
      page("DemoDashboard", "dashboard", "仪表盘", () => import("../demo/pages/DashboardPage.vue")),
      page("DemoModalForm", "modal-form", "弹窗表单", () => import("../demo/pages/ModalFormPage.vue")),
      page(
        "DemoWizardDialog",
        "wizard-dialog",
        "页签与分步弹窗",
        () => import("../demo/pages/WizardDialogPage.vue")
      ),
      page(
        "DemoWizardPage",
        "wizard-page",
        "页面级向导",
        () => import("../demo/pages/WizardPagePage.vue")
      ),
      page("DemoSettings", "settings", "设置页与动态表单", () => import("../demo/pages/SettingsPage.vue")),
      page("DemoPickers", "pickers", "文档选择器", () => import("../demo/pages/PickersPage.vue")),
      page(
        "DemoUploadPreview",
        "upload-preview",
        "上传预览与编辑器",
        () => import("../demo/pages/UploadPreviewPage.vue")
      ),
      page("DemoMarket", "market", "分类导航市场页", () => import("../demo/pages/MarketPage.vue")),
    ],
  },
  {
    path: "/workspace/:projectId?",
    component: () => import("../demo/pages/WorkspaceLayout.vue"),
    children: [
      {
        path: "",
        name: "DemoWorkspace",
        redirect: (to) => ({ path: `${to.path}/dashboard` }),
        meta: { title: "资源工作台" },
        children: [
          page(
            "DemoWorkspaceDashboard",
            "dashboard",
            "概览",
            () => import("../demo/pages/workspace-views/dashboard.vue")
          ),
          page("DemoWorkspaceTasks", "tasks", "任务", () => import("../demo/pages/workspace-views/tasks.vue")),
          page(
            "DemoWorkspaceMembers",
            "members",
            "成员",
            () => import("../demo/pages/workspace-views/members.vue")
          ),
        ],
      },
    ],
  },
  {
    // 未知路径兜底：复用主仓 404 页（纯展示组件，返回首页落 /basics）
    path: "/:pathMatch(.*)*",
    name: "DemoNotFound",
    component: () => import("@/framework/pages/NotFoundPage.vue"),
    meta: { title: "页面不存在" },
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
