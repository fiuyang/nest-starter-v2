import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignInDto, SignInResponseDto } from './dto/sign-in.dto';
import { UserService } from '../user/user.service';
import { PasswordHelper } from '../../utils/password.helper';
import { JwtService } from '@nestjs/jwt';
import { User } from '../user/entities/user.entity';
import { SignUpDto } from './dto/sign-up.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(dto: SignInDto): Promise<SignInResponseDto> {
    const user = await this.userService.findByEmail(dto.email);
    if (!(await PasswordHelper.comparePassword(dto.password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return { token };
  }

  async signUp(dto: SignUpDto): Promise<void> {
    await this.userService.create(dto);
  }

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.userService.findByEmail(email);
    const isMatch = await PasswordHelper.comparePassword(
      password,
      user.password,
    );

    if (!isMatch) throw new UnauthorizedException('Email or Password is wrong');
    return user;
  }
}
