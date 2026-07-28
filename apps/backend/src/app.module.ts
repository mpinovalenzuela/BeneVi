import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { AppCacheModule } from './common/cache/cache.module';
import { PanoramasModule } from './modules/panoramas/panoramas.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AppCacheModule,
    UsersModule,
    AuthModule,
    PanoramasModule,
  ],
})
export class AppModule {}

