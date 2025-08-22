import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { plainToInstance } from 'class-transformer';
import { UserResponseDto } from './dto/user-response.dto';
import { UserFilterDto } from './dto/user-filter.dto';
import { PaginatorHelper } from '../../utils/paginate.helper';
import { PaginationResult } from '../../common/interfaces/pagination.interface';
import { EntityManager, EntityRepository } from '@mikro-orm/postgresql';
import { InjectRepository } from '@mikro-orm/nestjs';

@Injectable()
export class UserService {
  constructor(
    private readonly em: EntityManager,
    @InjectRepository(User)
    private readonly userRepo: EntityRepository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<void> {
    const data = this.userRepo.create(createUserDto, { partial: true });
    await this.em.persistAndFlush(data);
  }

  async findAll(
    filter: UserFilterDto,
  ): Promise<PaginationResult<UserResponseDto>> {
    const qb = this.userRepo
      .createQueryBuilder('u')
      .select([
        'u.id',
        'u.username',
        'u.email',
        'u.role',
        'u.createdAt',
        'u.updatedAt',
      ]);

    if (filter.username) {
      qb.andWhere('u.username ILIKE ?', [`%${filter.username}%`]);
    }

    if (filter.email) {
      qb.andWhere('u.email = ?', [filter.email]);
    }

    return await PaginatorHelper.paginate(qb, filter, UserResponseDto);
  }

  async findOne(id: string): Promise<UserResponseDto> {
    const data = await this.userRepo.findOne({ id });
    if (!data) {
      throw new NotFoundException('User not found');
    }
    return plainToInstance(UserResponseDto, data, {
      excludeExtraneousValues: true,
    });
  }

  async findByEmail(email: string): Promise<User> {
    const data = await this.userRepo.findOne({ email });
    if (!data) {
      throw new UnauthorizedException();
    }
    return data;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<void> {
    const existingUser = await this.userRepo.findOne({ id });
    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    if (updateUserDto.password) {
      existingUser.password = updateUserDto.password; // akan di-hash otomatis di @BeforeUpdate
    }

    Object.assign(existingUser, {
      ...updateUserDto,
      password: existingUser.password, // pastikan password tidak ter-override jika null
    });

    await this.em.flush();
  }

  async remove(id: string): Promise<void> {
    const user = await this.userRepo.findOne({ id });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.em.removeAndFlush(user);
  }
}
