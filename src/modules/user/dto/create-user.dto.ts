import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Match } from '../../../common/validators/match.validator';
import { IsUnique } from '../../../common/validators/unique.validator';
import { User } from '../entities/user.entity';

export class CreateUserDto {
  @ApiProperty({ required: true, example: 'admin@moca.com' })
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

  @ApiProperty({ required: true, example: 'cashier' })
  @IsNotEmpty()
  @IsString()
  readonly role: string;
}
