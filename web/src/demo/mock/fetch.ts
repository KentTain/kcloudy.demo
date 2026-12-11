/**
 * demo mock 分页引擎：模拟延迟 + 分页切片，返回接口信封形状，
 * 供 useDataTable 的 remoteFetchFn 直接消费（对齐 ui-data-table 契约）。
 */

export interface MockQuery {
  page?: number;
  page_size?: number;
}

export interface MockPage<T> {
  data: T[];
  total: number;
  page: number;
  page_size: number;
}

const DEFAULT_DELAY = 300;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** 模拟延迟 + 分页切片；调用方先自行完成 keyword/状态过滤再传入切片 */
export async function mockPaginated<T>(rows: T[], query?: MockQuery, delay = DEFAULT_DELAY): Promise<MockPage<T>> {
  await sleep(delay);
  const page = Math.max(query?.page ?? 1, 1);
  const pageSize = Math.max(query?.page_size ?? 10, 1);
  const start = (page - 1) * pageSize;
  return {
    data: rows.slice(start, start + pageSize),
    total: rows.length,
    page,
    page_size: pageSize,
  };
}

/** 非分页 mock 取数（详情/选项列表），仅模拟延迟 */
export async function mockLoad<T>(value: T, delay = DEFAULT_DELAY): Promise<T> {
  await sleep(delay);
  return value;
}
