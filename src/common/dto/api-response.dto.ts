import { ApiProperty } from '@nestjs/swagger';

export class SuccessResponseDto<T> {
  @ApiProperty({ example: 200 })
  statusCode: number;

  @ApiProperty({ example: 'Success' })
  message: string;

  @ApiProperty({ nullable: true })
  data: T | null;
}

export class PaginationMetaDto {
  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 100 })
  totalData: number;

  @ApiProperty({ example: 10 })
  totalPage: number;

  @ApiProperty()
  hasNext: boolean;

  @ApiProperty()
  hasPrev: boolean;
}

export class PaginationResultDto<T> {
  @ApiProperty()
  data: T[];

  @ApiProperty({ type: () => PaginationMetaDto })
  paging: PaginationMetaDto;
}

export class ErrorResponseDto {
  @ApiProperty({ example: 200 })
  statusCode: number;

  @ApiProperty({ example: '2025-02-03T15:14:12.604Z' })
  timestamp: string;

  @ApiProperty({ example: '/api/v1/users/9' })
  path: string;

  @ApiProperty({ example: 'GET' })
  method: string;

  @ApiProperty({ example: 'Bad Request' })
  message: string;

  @ApiProperty({
    example: [
      'email halo@local.host already exists',
      'password must be longer than or equal to 6 characters',
    ],
    oneOf: [
      { type: 'string' },
      {
        type: 'array',
        items: { type: 'string' },
      },
    ],
    required: false,
  })
  errors?: string | string[];

  @ApiProperty({ example: '9afc545f-eca0-4de5-98d0-c4bb1bd84587' })
  trace_id: string;
}
