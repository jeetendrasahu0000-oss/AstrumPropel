import { Controller, Get } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Controller(['', 'health'])
export class HealthController {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  @Get()
  check() {
    const dbConnected = this.connection.readyState === 1;
    return {
      success: true,
      service: 'astrumpropel-cms-api',
      databaseEngine: 'mongodb',
      database: dbConnected ? 'connected' : 'unavailable',
      timestamp: new Date().toISOString(),
    };
  }
}
