import { IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SignInDto {
  @ApiProperty({ required: true, example: 'cashier@moca.com' })
  @IsEmail()
  @IsNotEmpty()
  readonly email: string;

  @ApiProperty({ required: true, example: 'password' })
  @IsNotEmpty()
  readonly password: string;
}

export class SignInResponseDto {
  @ApiProperty({
    example:
      'eyJhbGciOiJxsIUzIs1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI5MTM0ZWQ5NS0yMzdmLTRjNTYtOTgwYi02MjFjZTExZjYxOGIiLCJlbWFpbCI6InJlbnRhbEBtb2NhLmNvbSIsImlhdCI6MTc0MDQ4NjUwNywiZXhwIjoxNzQwNDg4MzA3fQ.hN3Jr4T4dHyLpZwoxOwtkXsD21B_Vvz8sRIyHMjQVqM',
  })
  readonly token: string;
}
