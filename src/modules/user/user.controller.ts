import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus, UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserFilterDto } from './dto/user-filter.dto';
import { ApiBody, ApiOperation } from '@nestjs/swagger';
import {
  JsonErrorResponse,
  JsonPagingResponse,
  JsonSuccessResponse,
} from '../../common/decorators/api-response.decorator';
import { UserResponseDto } from './dto/user-response.dto';
import { ApiHelper } from '../../utils/api.helper';
import { InjectIdInterceptor } from '../../common/interceptors/inject-id.interceptor';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create User' })
  @ApiBody({ type: CreateUserDto })
  @JsonSuccessResponse(null, 201, 'user successfully created')
  @JsonErrorResponse(400, true)
  @JsonErrorResponse(404, 'Record Not Found')
  @JsonErrorResponse(401, 'Unauthorized')
  @JsonErrorResponse(403, 'Forbidden')
  @JsonErrorResponse(500, 'Internal Server Error')
  async create(@Body() createUserDto: CreateUserDto) {
    await this.userService.create(createUserDto);
    return ApiHelper.success(null, 'user successfully created', 201);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get All User' })
  @JsonPagingResponse(UserResponseDto, 200, 'success', true)
  @JsonErrorResponse(404, 'Record Not Found')
  @JsonErrorResponse(401, 'Unauthorized')
  @JsonErrorResponse(403, 'Forbidden')
  @JsonErrorResponse(500, 'Internal Server Error')
  async findAll(@Query() filter: UserFilterDto) {
    const { data, paging } = await this.userService.findAll(filter);
    return ApiHelper.paging(data, paging);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get User By ID' })
  @JsonSuccessResponse(UserResponseDto, 200, 'Success')
  @JsonErrorResponse(404, 'Record Not Found')
  @JsonErrorResponse(401, 'Unauthorized')
  @JsonErrorResponse(403, 'Forbidden')
  @JsonErrorResponse(500, 'Internal Server Error')
  async findOne(@Param('id') id: string) {
    const data = await this.userService.findOne(id);
    return ApiHelper.success(data);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update User' })
  @ApiBody({ type: UpdateUserDto })
  @JsonSuccessResponse(null, 200, 'user successfully updated')
  @JsonErrorResponse(400, true)
  @JsonErrorResponse(404, 'Record Not Found')
  @JsonErrorResponse(401, 'Unauthorized')
  @JsonErrorResponse(403, 'Forbidden')
  @JsonErrorResponse(500, 'Internal Server Error')
  @UseInterceptors(InjectIdInterceptor)
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    await this.userService.update(id, updateUserDto);
    return ApiHelper.success(null, 'user successfully updated');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete User' })
  @JsonSuccessResponse(null, 200, 'User successfully deleted')
  @JsonErrorResponse(404, 'Record Not Found')
  @JsonErrorResponse(401, 'Unauthorized')
  @JsonErrorResponse(403, 'Forbidden')
  @JsonErrorResponse(500, 'Internal Server Error')
  async remove(@Param('id') id: string) {
    await this.userService.remove(id);
    return ApiHelper.success(null, 'user successfully deleted');
  }
}
