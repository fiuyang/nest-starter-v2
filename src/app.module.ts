import { Module } from '@nestjs/common';
import { UserModule } from './modules/user/user.module';
import { ConfigModule } from '@nestjs/config';
import { mikroOrmConfig } from './config/database.config';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { UniqueValidator } from './common/validators/unique.validator';
import authConfig from './config/auth.config';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [authConfig],
    }),
    MikroOrmModule.forRootAsync(mikroOrmConfig),
    UserModule,
    AuthModule,
  ],
  controllers: [],
  providers: [UniqueValidator],
})
export class AppModule {}
