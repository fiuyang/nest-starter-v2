import { PaginationMeta } from './pagination.interface';

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T | null;
  paging?: PaginationMeta;
}
