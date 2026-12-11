/**
 * demo mock 静态数据集：支撑 16 个演示页（员工列表/任务/树/分类模板/统计序列）。
 * 中文样例文案；字段形状与对应范式技能的列约定对齐（名称+编码/状态/负责人/更新时间）。
 */

export type DemoStatus = "enabled" | "disabled" | "pending";

export interface DemoEmployee {
  id: string;
  name: string;
  code: string;
  description: string;
  department: string;
  status: DemoStatus;
  ownerName: string;
  updatedAt: string;
}

const OWNERS = ["张伟", "李静", "王浩然", "刘雨欣", "陈志强"];
const DEPARTMENTS = ["研发中心", "产品部", "设计组", "运营组", "人力资源部"];
const STATUS_CYCLE: DemoStatus[] = ["enabled", "enabled", "pending", "disabled", "enabled"];

function pad(n: number): string {
  return String(n).padStart(3, "0");
}

export const demoEmployees: DemoEmployee[] = Array.from({ length: 23 }, (_, i) => {
  const n = i + 1;
  return {
    id: `emp-${pad(n)}`,
    name: `演示员工 ${n}`,
    code: `EMP-${pad(n)}`,
    description: n % 4 === 0 ? `用于演示长文本描述列的单行省略与 SmartTooltip（${n}）` : `示例岗位说明 ${n}`,
    department: DEPARTMENTS[i % DEPARTMENTS.length],
    status: STATUS_CYCLE[i % STATUS_CYCLE.length],
    ownerName: OWNERS[i % OWNERS.length],
    updatedAt: `2026-12-${String((n % 28) + 1).padStart(2, "0")} 09:${String((n * 7) % 60).padStart(2, "0")}`,
  };
});

export interface DemoTask {
  id: string;
  name: string;
  type: "index" | "convert" | "extract";
  status: "running" | "success" | "failed" | "queued";
  progress: number;
  createdAt: string;
}

export const demoTasks: DemoTask[] = [
  { id: "task-01", name: "全量索引重建", type: "index", status: "success", progress: 100, createdAt: "2026-12-08 10:12" },
  { id: "task-02", name: "季度文档转换", type: "convert", status: "running", progress: 62, createdAt: "2026-12-09 14:30" },
  { id: "task-03", name: "合同字段抽取", type: "extract", status: "failed", progress: 45, createdAt: "2026-12-09 16:45" },
  { id: "task-04", name: "知识库增量索引", type: "index", status: "queued", progress: 0, createdAt: "2026-12-10 08:05" },
  { id: "task-05", name: "模板渲染批处理", type: "convert", status: "success", progress: 100, createdAt: "2026-12-07 11:20" },
  { id: "task-06", name: "发票结构化抽取", type: "extract", status: "running", progress: 88, createdAt: "2026-12-10 09:40" },
  { id: "task-07", name: "历史档案索引", type: "index", status: "success", progress: 100, createdAt: "2026-12-05 15:00" },
  { id: "task-08", name: "报告模板转换", type: "convert", status: "failed", progress: 12, createdAt: "2026-12-06 10:10" },
];

export interface DemoTreeNode {
  key: string;
  label: string;
  children?: DemoTreeNode[];
}

export const demoDepartmentTree: DemoTreeNode[] = [
  {
    key: "rd",
    label: "研发中心",
    children: [
      { key: "rd-fe", label: "前端组" },
      { key: "rd-be", label: "后端组" },
      { key: "rd-qa", label: "测试组" },
    ],
  },
  {
    key: "product",
    label: "产品部",
    children: [
      { key: "product-pm", label: "产品规划" },
      { key: "product-ops", label: "产品运营" },
    ],
  },
  { key: "design", label: "设计组" },
  { key: "hr", label: "人力资源部" },
];

export interface DemoFlatItem {
  id: string;
  name: string;
  termCount: number;
  updatedAt: string;
}

export const demoFlatItems: DemoFlatItem[] = [
  { id: "term-1", name: "销售术语库", termCount: 128, updatedAt: "2026-12-01 10:00" },
  { id: "term-2", name: "供应链术语库", termCount: 86, updatedAt: "2026-12-03 14:20" },
  { id: "term-3", name: "财务术语库", termCount: 54, updatedAt: "2026-12-05 09:15" },
  { id: "term-4", name: "法务术语库", termCount: 42, updatedAt: "2026-12-07 16:40" },
  { id: "term-5", name: "技术术语库", termCount: 210, updatedAt: "2026-12-09 11:30" },
];

export interface DemoCategory {
  key: string;
  label: string;
}

export const demoCategories: DemoCategory[] = [
  { key: "all", label: "全部" },
  { key: "docs", label: "文档处理" },
  { key: "data", label: "数据分析" },
  { key: "hr", label: "人力资源" },
  { key: "finance", label: "财务" },
  { key: "dev", label: "研发效能" },
];

export interface DemoTemplateCard {
  id: string;
  name: string;
  description: string;
  category: string;
  downloads: number;
}

export const demoTemplateCards: DemoTemplateCard[] = [
  { id: "tpl-1", name: "合同摘要模板", description: "提取合同关键条款生成结构化摘要", category: "docs", downloads: 321 },
  { id: "tpl-2", name: "发票归集模板", description: "发票字段抽取与汇总表生成", category: "finance", downloads: 256 },
  { id: "tpl-3", name: "简历解析模板", description: "候选人简历结构化解析", category: "hr", downloads: 189 },
  { id: "tpl-4", name: "周报聚合模板", description: "团队周报自动聚合与要点提取", category: "dev", downloads: 143 },
  { id: "tpl-5", name: "销售漏斗模板", description: "销售数据漏斗分析与预警", category: "data", downloads: 98 },
  { id: "tpl-6", name: "供应商评估模板", description: "供应商交付质量评估报告", category: "data", downloads: 77 },
  { id: "tpl-7", name: "会议纪要模板", description: "会议录音转写与纪要生成", category: "dev", downloads: 65 },
  { id: "tpl-8", name: "薪酬核对模板", description: "薪酬发放核对清单生成", category: "hr", downloads: 52 },
  { id: "tpl-9", name: "验收报告模板", description: "项目验收材料自动生成", category: "docs", downloads: 41 },
];

export interface DemoStatPoint {
  label: string;
  hits: number;
  documents: number;
  users: number;
}

/** 仪表盘统计序列：近 7 天 / 近 30 天（抽样）/ 本季（按月） */
export const demoStatSeries: Record<string, DemoStatPoint[]> = {
  "7d": [
    { label: "12-04", hits: 120, documents: 45, users: 32 },
    { label: "12-05", hits: 156, documents: 51, users: 38 },
    { label: "12-06", hits: 98, documents: 39, users: 25 },
    { label: "12-07", hits: 178, documents: 62, users: 41 },
    { label: "12-08", hits: 210, documents: 70, users: 52 },
    { label: "12-09", hits: 189, documents: 66, users: 47 },
    { label: "12-10", hits: 232, documents: 78, users: 58 },
  ],
  "30d": Array.from({ length: 10 }, (_, i) => ({
    label: `11-${String(11 + i * 2).padStart(2, "0")}`,
    hits: 100 + ((i * 37) % 140),
    documents: 40 + ((i * 13) % 45),
    users: 24 + ((i * 7) % 36),
  })),
  quarter: [
    { label: "10月", hits: 2100, documents: 820, users: 240 },
    { label: "11月", hits: 2680, documents: 960, users: 288 },
    { label: "12月", hits: 1183, documents: 490, users: 173 },
  ],
};

export const demoPeriodOptions = [
  { value: "7d", label: "近 7 天" },
  { value: "30d", label: "近 30 天" },
  { value: "quarter", label: "本季" },
];

/** 表单选项（P2/P10 消费） */
export const demoDepartmentOptions = DEPARTMENTS.map((d) => ({ value: d, label: d }));
export const demoOwnerOptions = OWNERS.map((o) => ({ value: o, label: o }));
