import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class BaseResponseDto {
  @Expose()
  @ApiProperty({ example: 'uuid' })
  id: string;

  @Expose()
  @ApiProperty({})
  createdAt: string;

  @Expose()
  @ApiProperty({})
  updatedAt: string;
}
