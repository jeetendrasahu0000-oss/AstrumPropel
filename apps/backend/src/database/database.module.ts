import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminUser, AdminUserSchema } from './schemas/admin-user.schema';
import { Service, ServiceSchema } from './schemas/service.schema';
import { Project, ProjectSchema } from './schemas/project.schema';
import { Page, PageSchema, PageRevision, PageRevisionSchema } from './schemas/page.schema';
import {
  BlogAuthor,
  BlogAuthorSchema,
  BlogCategory,
  BlogCategorySchema,
  BlogComment,
  BlogCommentSchema,
  BlogPost,
  BlogPostSchema,
  BlogTag,
  BlogTagSchema,
  BlogView,
  BlogViewSchema,
} from './schemas/blog.schema';
import { Media, MediaSchema } from './schemas/media.schema';
import { WebsiteSettings, WebsiteSettingsSchema } from './schemas/website-settings.schema';
import {
  Career,
  CareerSchema,
  ContactInquiry,
  ContactInquirySchema,
  Customer,
  CustomerSchema,
  JobApplication,
  JobApplicationSchema,
  NewsletterSubscriber,
  NewsletterSubscriberSchema,
  Quotation,
  QuotationSchema,
  SupportTicket,
  SupportTicketSchema,
} from './schemas/business.schema';
import {
  ActivityLog,
  ActivityLogSchema,
  NavigationMenu,
  NavigationMenuSchema,
  Redirect,
  RedirectSchema,
  Testimonial,
  TestimonialSchema,
} from './schemas/system.schema';
import {
  Appointment,
  AppointmentSchema,
  BackupRecord,
  BackupRecordSchema,
  Invoice,
  InvoiceSchema,
  KnowledgeBaseArticle,
  KnowledgeBaseArticleSchema,
  Lead,
  LeadSchema,
  Notification,
  NotificationSchema,
  SecurityEvent,
  SecurityEventSchema,
} from './schemas/enterprise.schema';
import {
  EmailCampaign,
  EmailCampaignSchema,
  EmailLog,
  EmailLogSchema,
} from './schemas/email.schema';
import {
  ProductOrderInquiry,
  ProductOrderInquirySchema,
  StoreProduct,
  StoreProductSchema,
} from './schemas/store.schema';

const MODELS = [
  { name: AdminUser.name, schema: AdminUserSchema },
  { name: Service.name, schema: ServiceSchema },
  { name: Project.name, schema: ProjectSchema },
  { name: Page.name, schema: PageSchema },
  { name: PageRevision.name, schema: PageRevisionSchema },
  { name: BlogCategory.name, schema: BlogCategorySchema },
  { name: BlogTag.name, schema: BlogTagSchema },
  { name: BlogAuthor.name, schema: BlogAuthorSchema },
  { name: BlogPost.name, schema: BlogPostSchema },
  { name: BlogComment.name, schema: BlogCommentSchema },
  { name: BlogView.name, schema: BlogViewSchema },
  { name: Media.name, schema: MediaSchema },
  { name: WebsiteSettings.name, schema: WebsiteSettingsSchema },
  { name: ContactInquiry.name, schema: ContactInquirySchema },
  { name: NewsletterSubscriber.name, schema: NewsletterSubscriberSchema },
  { name: Customer.name, schema: CustomerSchema },
  { name: Quotation.name, schema: QuotationSchema },
  { name: SupportTicket.name, schema: SupportTicketSchema },
  { name: Career.name, schema: CareerSchema },
  { name: JobApplication.name, schema: JobApplicationSchema },
  { name: Testimonial.name, schema: TestimonialSchema },
  { name: NavigationMenu.name, schema: NavigationMenuSchema },
  { name: Redirect.name, schema: RedirectSchema },
  { name: ActivityLog.name, schema: ActivityLogSchema },
  { name: Lead.name, schema: LeadSchema },
  { name: Invoice.name, schema: InvoiceSchema },
  { name: Appointment.name, schema: AppointmentSchema },
  { name: KnowledgeBaseArticle.name, schema: KnowledgeBaseArticleSchema },
  { name: Notification.name, schema: NotificationSchema },
  { name: SecurityEvent.name, schema: SecurityEventSchema },
  { name: BackupRecord.name, schema: BackupRecordSchema },
  { name: EmailLog.name, schema: EmailLogSchema },
  { name: EmailCampaign.name, schema: EmailCampaignSchema },
  { name: StoreProduct.name, schema: StoreProductSchema },
  { name: ProductOrderInquiry.name, schema: ProductOrderInquirySchema },
];

@Global()
@Module({
  imports: [MongooseModule.forFeature(MODELS)],
  exports: [MongooseModule],
})
export class DatabaseModule {}
