import {
  Controller,
  Post,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto, SignInResponseDto } from './dto/sign-in.dto';
import { LocalAuthGuard } from './guard/local-auth.guard';
import { ApiBody, ApiOperation } from '@nestjs/swagger';
import {
  JsonErrorResponse,
  JsonSuccessResponse,
} from '../../common/decorators/api-response.decorator';
import { ApiHelper } from '../../utils/api.helper';
import { SignUpDto } from './dto/sign-up.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign-up')
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: SignUpDto })
  @ApiOperation({ summary: 'SignUp user' })
  @JsonSuccessResponse(null, 201, 'register successfully')
  @JsonErrorResponse(400, true)
  @JsonErrorResponse(400, 'Record Not Found')
  @JsonErrorResponse(401, 'Unauthorized')
  @JsonErrorResponse(403, 'Forbidden')
  @JsonErrorResponse(500, 'Internal Server Error')
  async signUp(@Body() dto: SignUpDto) {
    await this.authService.signUp(dto);
    return ApiHelper.success(null, 'register successfully', 201);
  }

  @UseGuards(LocalAuthGuard)
  @Post('sign-in')
  @ApiBody({ type: SignInDto })
  @ApiOperation({ summary: 'SignIn user' })
  @JsonSuccessResponse(SignInResponseDto, 200, 'login successfully')
  @JsonErrorResponse(400, true)
  @JsonErrorResponse(401, 'Unauthorized')
  @JsonErrorResponse(403, 'Forbidden')
  @JsonErrorResponse(500, 'Internal Server Error')
  async signIn(@Body() dto: SignInDto) {
    const data = await this.authService.signIn(dto);
    return ApiHelper.success(data, 'login successfully');
  }
}
