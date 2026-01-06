import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoviesModule } from './movies/movies.module';
import { CacheModule } from '@nestjs/cache-manager';
import KeyvRedis from '@keyv/redis';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // .env 자동 로드

    CacheModule.registerAsync({
      isGlobal: true, // 캐시 모듈을 전역 모듈로 설정
      useFactory: async () => ({
        ttl: 60_000, // 60초
        stores: [new KeyvRedis(`redis://localhost:6379`)],
      }),
    }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,

      autoLoadEntities: true,

      synchronize: true, //로컬 개발 시 사용, 프로덕션 시 사용 금지
      logging: true,
    }),
    MoviesModule,
  ],
})
export class AppModule {}
