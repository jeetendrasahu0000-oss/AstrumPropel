import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger, RequestMethod } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const logger = new Logger('Bootstrap');

  app.setGlobalPrefix('api', { exclude: [{ path: '', method: RequestMethod.GET }, { path: 'health', method: RequestMethod.GET }] });

  const defaultCorsOrigins = [
    'http://localhost:3000',
    'https://astrumpropel.amplify.app',
    'https://astrumpropel-frontend.onrender.com',
    'https://astrumpropel.com',
    'https://www.astrumpropel.com',
  ].join(',');

  const corsOrigins = (config.get<string>('CORS_ORIGINS') || defaultCorsOrigins)
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  app.enableCors({
    origin: corsOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const port = Number(config.get<string>('PORT') || 4000);
  const host = process.env.HOST || '0.0.0.0';
  await app.listen(port, host);
  logger.log(`AstrumPropel API running on port ${port} (/api)`);
  logger.log(`Allowed CORS origins: ${corsOrigins.join(', ')}`);
}

bootstrap();
