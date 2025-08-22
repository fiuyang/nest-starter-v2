import { SortOrder } from '../enums/sort-order.enum';

export interface PaginationFilter {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface PaginationMeta {
  limit: number;
  page: number;
  totalData: number;
  totalPage: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginationResult<T> {
  data: T[];
  paging: PaginationMeta;
}
