import { ConfigService } from '@nestjs/config';
import { MikroOrmModuleAsyncOptions } from '@mikro-orm/nestjs';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';

export const mikroOrmConfig: MikroOrmModuleAsyncOptions = {
  inject: [ConfigService],
  useFactory: (config: ConfigService) => {
    return {
      driver: PostgreSqlDriver,
      host: config.getOrThrow<string>('DB_HOST'),
      port: config.getOrThrow<number>('DB_PORT'),
      user: config.getOrThrow<string>('DB_USER'),
      password: config.get<string>('DB_PASS'),
      dbName: config.getOrThrow<string>('DB_NAME'),
      entities: [__dirname + '/../modules/**/*.entity.js'],
      entitiesTs: [__dirname + '/../modules/**/*.entity.ts'],
      migrations: {
        path: './dist/database/migrations',
        pathTs: './src/database/migrations',
        emit: 'ts',
      },
      migrationsRun: true,
      dropSchema: config.getOrThrow<string>('DROP_SCHEMA', 'false') === 'true',
      logging: true,
      synchronize: config.getOrThrow<boolean>('DB_SYNC', false),
      extra: {
        max: config.getOrThrow<number>('DB_MAX_CONNECTIONS'),
        idleTimeoutMillis: config.getOrThrow<number>('DB_IDLE_TIMEOUT'),
        connectionTimeoutMillis: config.getOrThrow<number>(
          'DB_CONNECTION_TIMEOUT',
          2000,
        ),
      },
    };
  },
};
