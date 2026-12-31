import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { NewsletterService } from './newsletter.service';
import { SubscribeDto } from './dto/subscribe.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('newsletter')
export class NewsletterController {
  constructor(private readonly newsletterService: NewsletterService) {}

  @Post()
  subscribe(@Body() dto: SubscribeDto) {
    return this.newsletterService.subscribe(dto);
  }

  @Get('unsubscribe')
  unsubscribeGet(@Query('token') token: string) {
    return this.newsletterService.unsubscribeByToken(token || '');
  }

  @Post('unsubscribe')
  unsubscribePost(@Body('token') token: string) {
    return this.newsletterService.unsubscribeByToken(token || '');
  }

  @UseGuards(JwtAuthGuard)
  @Get('subscribers')
  subscribers() {
    return this.newsletterService.listSubscribers();
  }

  @UseGuards(JwtAuthGuard)
  @Get('campaigns')
  campaigns() {
    return this.newsletterService.listCampaigns();
  }

  @UseGuards(JwtAuthGuard)
  @Post('campaigns')
  createCampaign(
    @Body()
    payload: {
      title: string;
      subject: string;
      previewText?: string;
      content: string;
      ctaLabel?: string;
      ctaUrl?: string;
    },
  ) {
    return this.newsletterService.createCampaign(payload);
  }

  @UseGuards(JwtAuthGuard)
  @Post('campaigns/:id/send')
  sendCampaign(@Param('id') id: string) {
    return this.newsletterService.sendCampaign(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('logs')
  logs() {
    return this.newsletterService.getEmailLogs();
  }
}
