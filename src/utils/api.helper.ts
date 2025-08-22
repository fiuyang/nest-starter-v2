import { ApiResponse } from '../common/interfaces/api.interface';
import { PaginationMeta } from '../common/interfaces/pagination.interface';

export class ApiHelper {
  static success<T>(
    data: T | null,
    message = 'success',
    statusCode = 200,
  ): ApiResponse<T> {
    return { statusCode, message, data };
  }

  static paging<T>(
    data: T[],
    paging: PaginationMeta,
    message = 'success',
  ): ApiResponse<T[]> {
    return { statusCode: 200, message, data, paging };
  }

  static error(message: string, statusCode = 500): ApiResponse<null> {
    return { statusCode, message, data: null };
  }
}
