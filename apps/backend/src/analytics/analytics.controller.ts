import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('overview')
  overview(@Query('days') days?: string) {
    return this.analyticsService.getOverview(days);
  }

  @Get('breakdown')
  breakdown(@Query('days') days?: string) {
    return this.analyticsService.getBreakdown(days);
  }
}
