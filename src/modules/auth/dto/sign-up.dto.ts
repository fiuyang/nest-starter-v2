import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';
import { User } from '../../user/entities/user.entity';
import { IsUnique } from '../../../common/validators/unique.validator';
import { Match } from '../../../common/validators/match.validator';

export class SignUpDto {
  @ApiProperty({ required: true, example: 'cashier@moca.com' })
  @IsNotEmpty()
  @IsEmail()
  @IsUnique([User, 'email'])
  readonly email: string;

  @ApiProperty({ required: true, example: 'password' })
  @IsNotEmpty()
  @Length(8, 20, { message: 'Password must be between 8 and 20 characters' })
  readonly password: string;

  @ApiProperty({ required: true, example: 'password' })
  @IsNotEmpty()
  @Match('password')
  readonly passwordConfirmation: string;

  @ApiProperty({ required: true, example: 'administrator' })
  @IsNotEmpty()
  @IsString()
  readonly username: string;

  @ApiProperty({ required: true, example: 'owner' })
  @IsNotEmpty()
  @IsString()
  readonly role: string;
}
