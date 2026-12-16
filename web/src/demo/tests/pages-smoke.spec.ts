/**
 * demo 演示页编译导入冒烟：验证 SFC 及其完整依赖图（组件/ui 原子/mock 层）
 * 可编译导入，不挂载组件（页面依赖 vue-router 上下文）。
 */
import { describe, expect, it } from "vitest";

import DemoSection from "@/demo/components/DemoSection.vue";
import WidthContrast from "@/demo/components/WidthContrast.vue";
import { demoEmployees, demoStatSeries, demoTemplateCards } from "@/demo/mock/data";
import { mockPaginated } from "@/demo/mock/fetch";
import BasicsPage from "@/demo/pages/BasicsPage.vue";
import DashboardPage from "@/demo/pages/DashboardPage.vue";
import DetailPage from "@/demo/pages/DetailPage.vue";
import FeedbackPage from "@/demo/pages/FeedbackPage.vue";
import FormControlsPage from "@/demo/pages/FormControlsPage.vue";
import ListDetailPage from "@/demo/pages/ListDetailPage.vue";
import ListPage from "@/demo/pages/ListPage.vue";
import MarketPage from "@/demo/pages/MarketPage.vue";
import ModalFormPage from "@/demo/pages/ModalFormPage.vue";
import NotFoundPage from "@/framework/pages/NotFoundPage.vue";
import PickersPage from "@/demo/pages/PickersPage.vue";
import SettingsPage from "@/demo/pages/SettingsPage.vue";
import TreeTablePage from "@/demo/pages/TreeTablePage.vue";
import UploadPreviewPage from "@/demo/pages/UploadPreviewPage.vue";
import WizardDialogPage from "@/demo/pages/WizardDialogPage.vue";
import WizardPagePage from "@/demo/pages/WizardPagePage.vue";
import WorkspaceLayout from "@/demo/pages/WorkspaceLayout.vue";
import dashboardView from "@/demo/pages/workspace-views/dashboard.vue";
import membersView from "@/demo/pages/workspace-views/members.vue";
import tasksView from "@/demo/pages/workspace-views/tasks.vue";

describe("demo pages compile smoke", () => {
  it.each([
    ["BasicsPage", BasicsPage],
    ["FormControlsPage", FormControlsPage],
    ["FeedbackPage", FeedbackPage],
    ["ListPage", ListPage],
    ["TreeTablePage", TreeTablePage],
    ["ListDetailPage", ListDetailPage],
    ["DetailPage", DetailPage],
    ["WorkspaceLayout", WorkspaceLayout],
    ["DashboardPage", DashboardPage],
    ["ModalFormPage", ModalFormPage],
    ["WizardDialogPage", WizardDialogPage],
    ["WizardPagePage", WizardPagePage],
    ["SettingsPage", SettingsPage],
    ["PickersPage", PickersPage],
    ["UploadPreviewPage", UploadPreviewPage],
    ["MarketPage", MarketPage],
    ["workspace dashboard", dashboardView],
    ["workspace tasks", tasksView],
    ["workspace members", membersView],
    ["NotFoundPage", NotFoundPage],
    ["DemoSection", DemoSection],
    ["WidthContrast", WidthContrast],
  ])("%s 编译导入成功", (_name, component) => {
    expect(component).toBeTruthy();
  });

  it("mock 数据集非空且序列分档齐全", () => {
    expect(demoEmployees.length).toBeGreaterThan(20);
    expect(demoTemplateCards.length).toBeGreaterThan(5);
    expect(Object.keys(demoStatSeries)).toEqual(["7d", "30d", "quarter"]);
    expect(mockPaginated).toBeTypeOf("function");
  });
});
