import {
  PaginationFilter,
  PaginationResult,
  PaginationMeta,
} from '../common/interfaces/pagination.interface';
import { ClassConstructor, plainToInstance } from 'class-transformer';
import { raw, SelectQueryBuilder } from '@mikro-orm/postgresql';
import { SortOrder } from '../common/enums/sort-order.enum';

export class PaginatorHelper {
  static async paginate<T extends object, R = T>(
    queryBuilder: SelectQueryBuilder<T>,
    filter: PaginationFilter,
    dtoClass?: ClassConstructor<R>,
  ): Promise<PaginationResult<R>> {
    const { page = 1, limit = 10, sortBy, sortOrder = SortOrder.ASC } = filter;
    const countResult = (await queryBuilder
      .clone()
      .select(raw('COUNT(*) AS total'))
      .getKnexQuery()
      .first()) as { total: string | number | null };

    const totalData = Number(countResult?.total ?? 0);
    const totalPage = Math.ceil(totalData / limit);
    const offset = (page - 1) * limit;

    const query = queryBuilder.clone();
    if (sortBy) {
      query.orderBy({ [sortBy]: sortOrder });
    }

    const data = await query.limit(limit).offset(offset).getResult();
    const transformedData: R[] = dtoClass
      ? plainToInstance(dtoClass, data)
      : (data as unknown as R[]);

    const paging: PaginationMeta = {
      limit: filter.limit,
      page: filter.page,
      totalData,
      totalPage,
      hasNext: filter.page < totalPage,
      hasPrev: filter.page > 1,
    };

    return { data: transformedData, paging };
  }
}
