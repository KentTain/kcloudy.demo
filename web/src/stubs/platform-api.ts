/**
 * demo 独立站点平台 API stub：主仓组件内建取数/上传在独立站点无后端会话，
 * 经 vite 正则别名把 @/document/api/*、@/framework/api/* 全部指向本文件——
 * 组件形态完整演示（调用返回空数据/失败，UI 走空态/失败分支）。
 */

export interface ApiResponse<T> {
  code: number;
  msg: string;
  data: T;
  total?: number;
}

function emptyPage<T>(): { code: number; msg: string; data: T[]; total: number } {
  return { code: 200, msg: "stub（独立站点无后端）", data: [], total: 0 };
}

/** framework/api/client 泛型方法：返回空信封（调用方解构 data 走空态） */
export async function get<T = unknown>(_url: string): Promise<ApiResponse<T>> {
  return emptyPage<T>() as unknown as ApiResponse<T>;
}

export async function post<T = unknown>(_url: string): Promise<ApiResponse<T>> {
  return emptyPage<T>() as unknown as ApiResponse<T>;
}

/** framework/api/document 客户端具名方法 */
export async function listLibraries(): Promise<{ data: unknown[]; total: number }> {
  return { data: [], total: 0 };
}

export async function list_library_documents(): Promise<{ data: unknown[]; total: number }> {
  return { data: [], total: 0 };
}

export async function list_libraries(): Promise<{ data: unknown[]; total: number }> {
  return { data: [], total: 0 };
}

export async function list_library_folders(): Promise<{ data: unknown[]; total: number }> {
  return { data: [], total: 0 };
}

export async function get_document(): Promise<unknown> {
  return null;
}

export function create_library_documents(): Promise<never> {
  return Promise.reject(new Error("独立站点无后端：入库不可用（mock 演示失败态）"));
}

export interface UploadFileResult {
  file_id: string;
  file_name: string;
  [key: string]: unknown;
}

export interface PlatformFileResult extends UploadFileResult {
  [key: string]: unknown;
}

export async function upload_file(_file: File): Promise<UploadFileResult> {
  throw new Error("独立站点无后端：上传不可用（mock 演示失败态）");
}

export async function batch_get_files(_fileIds: string[]): Promise<PlatformFileResult[]> {
  return [];
}

export async function setModelAssignment(): Promise<unknown> {
  throw new Error("独立站点无后端：模型槽位配置不可用（stub）");
}

export async function getModelsByType(_modelType: string): Promise<unknown[]> {
  return [];
}

export async function getParameterRules(_slotType: string): Promise<unknown[]> {
  return [];
}

export async function getParameterSuggestions(_slotType: string): Promise<unknown[]> {
  return [];
}

/** 响应成功判定（stub 全部按成功处理，空数据走空态） */
export function isSuccess(_response: unknown): boolean {
  return true;
}

// ── document 取数引擎（document-options 系）──
export interface DocumentResponse {
  id: string;
  name: string;
  [key: string]: unknown;
}

export async function getDocument(_documentId: string): Promise<DocumentResponse | null> {
  return null;
}

export async function getLibrary(_libraryId: string): Promise<unknown> {
  return null;
}

export async function searchDocuments(_query: unknown): Promise<{ data: DocumentResponse[]; total: number }> {
  return { data: [], total: 0 };
}

export async function listLibraryDocuments(_query: unknown): Promise<{ data: unknown[]; total: number }> {
  return { data: [], total: 0 };
}

// ── model-selector 类型（stub 空形态）──
export interface ModelSelectItem {
  id: string;
  label: string;
  [key: string]: unknown;
}

export interface ParameterRule {
  [key: string]: unknown;
}

export interface ParameterSuggestions {
  [key: string]: unknown;
}

/** 目录树（DocumentPicker 库 → 目录树导航用） */
export async function listLibraryFolderTree(_libraryId: string): Promise<unknown[]> {
  return [];
}

// ── 类型镜像：主仓组件经 alias 以 import type 消费的类型（import type 构建期
//    擦除、子仓无类型检查，缺成员运行时零报错属零防线缺口——按真源形状镜像）──

/** 镜像 @/framework/api/model CompletionParams（模型选择器组件类型消费） */
export type CompletionParams = Record<string, boolean | number | object | string>;

/** 镜像 @/ai/api/toolMarket（tool-market 组件链类型消费） */
export type ToolType = "skill" | "mcp";

export interface ToolMarketItem {
  tool_id: string;
  name: string;
  display_name?: string | null;
  description?: string | null;
  author_name?: string | null;
  version?: string | null;
  tool_type: ToolType;
  tags: string[];
  category_id?: string | null;
  category_name?: string | null;
  icon_url?: string | null;
  package_size?: number | null;
  file_count?: number | null;
  source_type?: string | null;
  is_recommended: boolean;
  is_added: boolean;
  refers: number;
  updated_at?: string | null;
}

export interface ToolMarketFile {
  path: string;
  size: number;
  sha256: string;
  previewable: boolean;
}

/** 镜像 @/tenant/api/tool ToolCategory（分类导航组件类型消费） */
export interface ToolCategory {
  id: string;
  category_type: string;
  name: string;
  description?: string | null;
  icon?: string | null;
  enabled: boolean;
  sort_order: number;
  created_at?: string | null;
  updated_at?: string | null;
}
