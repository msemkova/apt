import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './common/prisma/prisma.module';
import { RedisModule } from './common/redis/redis.module';
import { ApartmentModule } from './modules/apartment/apartment.module';
import { DeveloperModule } from './modules/developer/developer.module';
import { DistrictModule } from './modules/district/district.module';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { ParsingModule } from './modules/parsing/parsing.module';
import { NotificationModule } from './modules/notification/notification.module';
import { AdminModule } from './modules/admin/admin.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    
    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minute
        limit: 100, // 100 requests per minute
      },
    ]),
    
    // Database
    PrismaModule,
    RedisModule,
    
    // Feature modules
    ApartmentModule,
    DeveloperModule,
    DistrictModule,
    UserModule,
    AuthModule,
    ParsingModule,
    NotificationModule,
    AdminModule,
  ],
})
export class AppModule {}
