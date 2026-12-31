import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { CmsService } from './cms.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('cms')
export class CmsController {
  constructor(private readonly cmsService: CmsService) {}

  @Get('settings')
  publicSettings() {
    return this.cmsService.getPublicSettings();
  }

  @UseGuards(JwtAuthGuard)
  @Patch('settings')
  updateSettings(
    @Body() body: Record<string, unknown>,
    @Req() req: Request & { user?: { email?: string } },
  ) {
    return this.cmsService.updateSettings(body, req.user?.email);
  }

  @Get('pages')
  publishedPages() {
    return this.cmsService.listPublishedPages();
  }

  @UseGuards(JwtAuthGuard)
  @Get('pages/admin/all')
  allPages() {
    return this.cmsService.listAllPages();
  }

  @Get('pages/:slug')
  pageBySlug(@Param('slug') slug: string) {
    return this.cmsService.getPageBySlug(slug);
  }

  @UseGuards(JwtAuthGuard)
  @Post('pages')
  createPage(
    @Body() body: Record<string, unknown>,
    @Req() req: Request & { user?: { email?: string } },
  ) {
    return this.cmsService.createPage(body, req.user?.email);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('pages/:id')
  updatePage(
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
    @Req() req: Request & { user?: { email?: string } },
  ) {
    return this.cmsService.updatePage(id, body, req.user?.email);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('pages/:id')
  deletePage(
    @Param('id') id: string,
    @Req() req: Request & { user?: { email?: string } },
  ) {
    return this.cmsService.deletePage(id, req.user?.email);
  }

  @UseGuards(JwtAuthGuard)
  @Get('pages/:id/revisions')
  revisions(@Param('id') id: string) {
    return this.cmsService.getPageRevisions(id);
  }

  @Get('redirects')
  redirects() {
    return this.cmsService.listRedirects();
  }

  @UseGuards(JwtAuthGuard)
  @Post('redirects')
  createRedirect(@Body() body: { fromPath: string; toPath: string; statusCode?: number }) {
    return this.cmsService.createRedirect(body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('redirects/:id')
  deleteRedirect(@Param('id') id: string) {
    return this.cmsService.deleteRedirect(id);
  }

  @Get('testimonials')
  testimonials() {
    return this.cmsService.listTestimonials(true);
  }

  @Get('careers')
  careers() {
    return this.cmsService.listCareers(true);
  }

  @UseGuards(JwtAuthGuard)
  @Get('customers')
  customers() {
    return this.cmsService.listCustomers();
  }

  @UseGuards(JwtAuthGuard)
  @Post('customers')
  createCustomer(@Body() body: Record<string, unknown>) {
    return this.cmsService.createCustomer(body);
  }

  @UseGuards(JwtAuthGuard)
  @Get('quotations')
  quotations() {
    return this.cmsService.listQuotations();
  }

  @UseGuards(JwtAuthGuard)
  @Get('tickets')
  tickets() {
    return this.cmsService.listSupportTickets();
  }

  @UseGuards(JwtAuthGuard)
  @Get('applications')
  applications() {
    return this.cmsService.listJobApplications();
  }

  @UseGuards(JwtAuthGuard)
  @Get('activity-logs')
  activityLogs() {
    return this.cmsService.listActivityLogs();
  }
}
