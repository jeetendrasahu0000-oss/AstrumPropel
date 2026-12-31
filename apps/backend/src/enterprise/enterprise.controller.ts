import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { EnterpriseService } from './enterprise.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('enterprise')
export class EnterpriseController {
  constructor(private readonly enterpriseService: EnterpriseService) {}

  // Public
  @Get('status')
  status() {
    return this.enterpriseService.getPublicStatus();
  }

  @Get('kb')
  kb(@Query('search') search?: string) {
    return this.enterpriseService.listKb(search);
  }

  @Post('assistant')
  assistant(@Body('question') question: string) {
    return this.enterpriseService.askAssistant(question);
  }

  @Post('appointments')
  createAppointment(
    @Body()
    payload: {
      name: string;
      email: string;
      phone?: string;
      topic: string;
      scheduledAt: string;
      notes?: string;
    },
  ) {
    return this.enterpriseService.createAppointment(payload);
  }

  @Post('tickets')
  createTicket(
    @Body()
    payload: {
      subject: string;
      email: string;
      message: string;
      priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
    },
  ) {
    return this.enterpriseService.createTicket(payload);
  }

  @Post('careers/:careerId/apply')
  apply(
    @Param('careerId') careerId: string,
    @Body()
    payload: {
      applicantName: string;
      email: string;
      phone?: string;
      portfolioUrl?: string;
      coverLetter?: string;
    },
  ) {
    return this.enterpriseService.applyForCareer(careerId, payload);
  }

  // Protected Admin Endpoints
  @UseGuards(JwtAuthGuard)
  @Get('leads')
  leads() {
    return this.enterpriseService.listLeads();
  }

  @UseGuards(JwtAuthGuard)
  @Post('leads')
  createLead(@Body() payload: Record<string, unknown>) {
    return this.enterpriseService.createLead(payload);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('leads/:id')
  updateLead(@Param('id') id: string, @Body() payload: Record<string, unknown>) {
    return this.enterpriseService.updateLead(id, payload);
  }

  @UseGuards(JwtAuthGuard)
  @Get('invoices')
  invoices() {
    return this.enterpriseService.listInvoices();
  }

  @UseGuards(JwtAuthGuard)
  @Post('invoices')
  createInvoice(@Body() payload: Record<string, unknown>) {
    return this.enterpriseService.createInvoice(payload);
  }

  @UseGuards(JwtAuthGuard)
  @Get('appointments')
  appointments() {
    return this.enterpriseService.listAppointments();
  }

  @UseGuards(JwtAuthGuard)
  @Post('kb')
  createKb(@Body() payload: Record<string, unknown>) {
    return this.enterpriseService.createKb(payload);
  }

  @UseGuards(JwtAuthGuard)
  @Get('notifications')
  notifications() {
    return this.enterpriseService.listNotifications();
  }

  @UseGuards(JwtAuthGuard)
  @Patch('notifications/:id/read')
  readNotification(@Param('id') id: string) {
    return this.enterpriseService.markNotificationRead(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('integrations/health')
  integrationsHealth() {
    return this.enterpriseService.getIntegrationsHealth();
  }

  @UseGuards(JwtAuthGuard)
  @Get('seo/health')
  seoHealth() {
    return this.enterpriseService.getSeoHealth();
  }

  @UseGuards(JwtAuthGuard)
  @Get('analytics')
  analytics() {
    return this.enterpriseService.getRealAnalytics();
  }

  @UseGuards(JwtAuthGuard)
  @Get('security/events')
  securityEvents() {
    return this.enterpriseService.listSecurityEvents();
  }

  @UseGuards(JwtAuthGuard)
  @Get('backups')
  backups() {
    return this.enterpriseService.listBackups();
  }
}
