import { BaseResponseDto } from '../../../common/dto/base-response.dto';
import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto extends BaseResponseDto {
  @Exclude()
  password: string;

  @Expose()
  @ApiProperty({ example: 'cashier@moca.com' })
  email: string;

  @Expose()
  @ApiProperty({ example: 'vivi' })
  username: string;

  @Expose()
  @ApiProperty({ example: 'cashier' })
  role: string;
}
