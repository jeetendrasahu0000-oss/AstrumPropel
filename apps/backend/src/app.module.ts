import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule } from '@nestjs/throttler';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ServicesModule } from './services/services.module';
import { ProjectsModule } from './projects/projects.module';
import { ContactModule } from './contact/contact.module';
import { NewsletterModule } from './newsletter/newsletter.module';
import { AdminModule } from './admin/admin.module';
import { ApiTxtModule } from './apitxt/apitxt.module';
import { BlogModule } from './blog/blog.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { CmsModule } from './cms/cms.module';
import { EnterpriseModule } from './enterprise/enterprise.module';
import { EmailModule } from './email/email.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { StoreModule } from './store/store.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env'],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri:
          config.get<string>('DATABASE_URL') ||
          config.get<string>('MONGODB_URI') ||
          'mongodb://127.0.0.1:27017/astrumpropel',
        serverSelectionTimeoutMS: 5000,
      }),
    }),
    ScheduleModule.forRoot(),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 120,
      },
    ]),
    DatabaseModule,
    EmailModule,
    AuthModule,
    UsersModule,
    ServicesModule,
    ProjectsModule,
    BlogModule,
    CloudinaryModule,
    CmsModule,
    EnterpriseModule,
    AnalyticsModule,
    ContactModule,
    NewsletterModule,
    AdminModule,
    ApiTxtModule,
    StoreModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
