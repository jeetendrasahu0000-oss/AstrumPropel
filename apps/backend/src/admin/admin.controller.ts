import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ServicesService } from '../services/services.service';
import { ProjectsService } from '../projects/projects.service';
import { CreateServiceDto, UpdateServiceDto } from '../services/dto/service.dto';
import { CreateProjectDto, UpdateProjectDto } from '../projects/dto/project.dto';
import { UpdateInquiryDto } from './dto/admin.dto';
import { ApiTxtService } from '../apitxt/apitxt.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { ContactInquiry, ContactInquiryDocument, NewsletterSubscriber, NewsletterSubscriberDocument } from '../database/schemas/business.schema';
import { Service, ServiceDocument } from '../database/schemas/service.schema';
import { Project, ProjectDocument } from '../database/schemas/project.schema';
import { BlogPost, BlogPostDocument } from '../database/schemas/blog.schema';
import { Media, MediaDocument } from '../database/schemas/media.schema';
import { Page, PageDocument } from '../database/schemas/page.schema';

@UseGuards(JwtAuthGuard)
@Controller('admin')
export class AdminController {
  constructor(
    @InjectModel(Service.name) private readonly serviceModel: Model<ServiceDocument>,
    @InjectModel(Project.name) private readonly projectModel: Model<ProjectDocument>,
    @InjectModel(ContactInquiry.name) private readonly inquiryModel: Model<ContactInquiryDocument>,
    @InjectModel(NewsletterSubscriber.name) private readonly subscriberModel: Model<NewsletterSubscriberDocument>,
    @InjectModel(BlogPost.name) private readonly postModel: Model<BlogPostDocument>,
    @InjectModel(Media.name) private readonly mediaModel: Model<MediaDocument>,
    @InjectModel(Page.name) private readonly pageModel: Model<PageDocument>,
    private readonly servicesService: ServicesService,
    private readonly projectsService: ProjectsService,
    private readonly apiTxtService: ApiTxtService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Get('overview')
  async overview() {
    const [
      servicesCount,
      projectsCount,
      inquiriesCount,
      newInquiriesCount,
      subscribersCount,
      postsCount,
      mediaCount,
      pagesCount,
    ] = await Promise.all([
      this.serviceModel.countDocuments().exec(),
      this.projectModel.countDocuments().exec(),
      this.inquiryModel.countDocuments().exec(),
      this.inquiryModel.countDocuments({ status: 'NEW' }).exec(),
      this.subscriberModel.countDocuments({ active: true }).exec(),
      this.postModel.countDocuments().exec(),
      this.mediaModel.countDocuments().exec(),
      this.pageModel.countDocuments().exec(),
    ]);

    return {
      success: true,
      data: {
        servicesCount,
        projectsCount,
        inquiriesCount,
        newInquiriesCount,
        subscribersCount,
        postsCount,
        mediaCount,
        pagesCount,
        integrations: {
          apiTxt: this.apiTxtService.getStatus(),
          cloudinary: { configured: this.cloudinaryService.isConfigured() },
          database: { engine: 'MongoDB + Mongoose' },
        },
      },
    };
  }

  @Get('services')
  getServices() {
    return this.servicesService.findAll();
  }

  @Post('services')
  createService(@Body() dto: CreateServiceDto) {
    return this.servicesService.create(dto);
  }

  @Patch('services/:id')
  updateService(@Param('id') id: string, @Body() dto: UpdateServiceDto) {
    return this.servicesService.update(id, dto);
  }

  @Delete('services/:id')
  deleteService(@Param('id') id: string) {
    return this.servicesService.remove(id);
  }

  @Get('projects')
  getProjects() {
    return this.projectsService.findAll();
  }

  @Post('projects')
  createProject(@Body() dto: CreateProjectDto) {
    return this.projectsService.create(dto);
  }

  @Patch('projects/:id')
  updateProject(@Param('id') id: string, @Body() dto: UpdateProjectDto) {
    return this.projectsService.update(id, dto);
  }

  @Delete('projects/:id')
  deleteProject(@Param('id') id: string) {
    return this.projectsService.remove(id);
  }

  @Get('inquiries')
  async getInquiries() {
    const inquiries = await this.inquiryModel.find().sort({ createdAt: -1 }).lean().exec();
    return { success: true, data: inquiries };
  }

  @Patch('inquiries/:id')
  async updateInquiry(@Param('id') id: string, @Body() dto: UpdateInquiryDto) {
    const updated = await this.inquiryModel
      .findByIdAndUpdate(id, { $set: dto }, { new: true })
      .lean()
      .exec();
    return { success: true, data: updated };
  }

  @Delete('inquiries/:id')
  async deleteInquiry(@Param('id') id: string) {
    await this.inquiryModel.findByIdAndDelete(id).exec();
    return { success: true, data: { deleted: true } };
  }

  @Get('subscribers')
  async getSubscribers() {
    const subscribers = await this.subscriberModel.find().sort({ createdAt: -1 }).lean().exec();
    return { success: true, data: subscribers };
  }
}
