import { Injectable } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { Connection, Model, Types } from 'mongoose';
import {
  Appointment,
  AppointmentDocument,
  BackupRecord,
  BackupRecordDocument,
  Invoice,
  InvoiceDocument,
  KnowledgeBaseArticle,
  KnowledgeBaseArticleDocument,
  Lead,
  LeadDocument,
  Notification,
  NotificationDocument,
  SecurityEvent,
  SecurityEventDocument,
} from '../database/schemas/enterprise.schema';
import {
  Career,
  CareerDocument,
  ContactInquiry,
  ContactInquiryDocument,
  JobApplication,
  JobApplicationDocument,
  NewsletterSubscriber,
  NewsletterSubscriberDocument,
  SupportTicket,
  SupportTicketDocument,
} from '../database/schemas/business.schema';
import { Service, ServiceDocument } from '../database/schemas/service.schema';
import { BlogPost, BlogPostDocument } from '../database/schemas/blog.schema';
import { WebsiteSettings, WebsiteSettingsDocument } from '../database/schemas/website-settings.schema';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { ApiTxtService } from '../apitxt/apitxt.service';

@Injectable()
export class EnterpriseService {
  constructor(
    @InjectConnection() private readonly connection: Connection,
    private readonly config: ConfigService,
    private readonly cloudinaryService: CloudinaryService,
    private readonly apiTxtService: ApiTxtService,
    @InjectModel(Lead.name) private readonly leadModel: Model<LeadDocument>,
    @InjectModel(Invoice.name) private readonly invoiceModel: Model<InvoiceDocument>,
    @InjectModel(Appointment.name) private readonly appointmentModel: Model<AppointmentDocument>,
    @InjectModel(KnowledgeBaseArticle.name) private readonly kbModel: Model<KnowledgeBaseArticleDocument>,
    @InjectModel(Notification.name) private readonly notificationModel: Model<NotificationDocument>,
    @InjectModel(SecurityEvent.name) private readonly securityModel: Model<SecurityEventDocument>,
    @InjectModel(BackupRecord.name) private readonly backupModel: Model<BackupRecordDocument>,
    @InjectModel(SupportTicket.name) private readonly ticketModel: Model<SupportTicketDocument>,
    @InjectModel(Career.name) private readonly careerModel: Model<CareerDocument>,
    @InjectModel(JobApplication.name) private readonly applicationModel: Model<JobApplicationDocument>,
    @InjectModel(ContactInquiry.name) private readonly inquiryModel: Model<ContactInquiryDocument>,
    @InjectModel(NewsletterSubscriber.name) private readonly subscriberModel: Model<NewsletterSubscriberDocument>,
    @InjectModel(Service.name) private readonly serviceModel: Model<ServiceDocument>,
    @InjectModel(BlogPost.name) private readonly postModel: Model<BlogPostDocument>,
    @InjectModel(WebsiteSettings.name) private readonly settingsModel: Model<WebsiteSettingsDocument>,
  ) {}

  // Public Knowledge Base
  async listKb(search?: string) {
    const filter: Record<string, unknown> = { published: true };
    if (search && search.trim()) {
      const rx = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: rx }, { category: rx }, { content: rx }];
    }
    const items = await this.kbModel.find(filter).sort({ category: 1, title: 1 }).lean().exec();
    return { success: true, data: items };
  }

  // Public Customer Support Assistant (honest KB/Services matcher — no fabricated AI responses)
  async askAssistant(question: string) {
    const q = (question || '').trim();
    if (!q) {
      return {
        success: true,
        data: {
          answer: 'Ask me about AstrumPropel services (IT, AI, Robotics, PCB, Web, Apps, 3D Printing, Marketing), appointments, or support tickets.',
          matches: [],
        },
      };
    }

    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').split(/\s+/).filter((w) => w.length > 2).join('|') || q, 'i');
    const [kbMatches, serviceMatches] = await Promise.all([
      this.kbModel.find({ published: true, $or: [{ title: rx }, { content: rx }] }).limit(3).select('title slug category').lean().exec(),
      this.serviceModel.find({ published: true, $or: [{ title: rx }, { shortDescription: rx }] }).limit(3).select('title slug shortDescription').lean().exec(),
    ]);

    const answer =
      serviceMatches.length > 0
        ? `Based on our live catalog, here are the most relevant AstrumPropel services: ${serviceMatches.map((s) => s.title).join(', ')}. You can explore details or submit a project inquiry on /contact.`
        : kbMatches.length > 0
          ? `I found helpful Knowledge Base articles: ${kbMatches.map((k) => k.title).join(', ')}. Visit /knowledge-base or open a support ticket in /portal.`
          : 'I could not find an exact match in our Knowledge Base yet. Please submit a support ticket on /portal or reach us directly on /contact.';

    return {
      success: true,
      data: {
        answer,
        kbMatches,
        serviceMatches,
      },
    };
  }

  // Public Appointments
  async createAppointment(payload: { name: string; email: string; phone?: string; topic: string; scheduledAt: string; notes?: string }) {
    const created = await this.appointmentModel.create({
      ...payload,
      scheduledAt: new Date(payload.scheduledAt),
      status: 'REQUESTED',
    });
    await this.notificationModel.create({
      title: 'New Appointment Request',
      message: `${payload.name} requested "${payload.topic}"`,
      level: 'INFO',
    });
    return { success: true, data: { id: String(created._id) }, message: 'Appointment request received.' };
  }

  // Public Support Tickets
  async createTicket(payload: { subject: string; email: string; message: string; priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' }) {
    const ticketNumber = `AP-${Date.now().toString().slice(-6)}`;
    const created = await this.ticketModel.create({
      ticketNumber,
      subject: payload.subject.trim(),
      email: payload.email.trim().toLowerCase(),
      message: payload.message.trim(),
      priority: payload.priority || 'MEDIUM',
      status: 'OPEN',
    });
    await this.notificationModel.create({
      title: 'New Support Ticket',
      message: `${ticketNumber}: ${payload.subject}`,
      level: 'WARNING',
    });
    return { success: true, data: { ticketNumber: created.ticketNumber, id: String(created._id) } };
  }

  // Public Job Application
  async applyForCareer(careerId: string, payload: { applicantName: string; email: string; phone?: string; portfolioUrl?: string; coverLetter?: string }) {
    const created = await this.applicationModel.create({
      careerId: new Types.ObjectId(careerId),
      ...payload,
      status: 'NEW',
    });
    await this.notificationModel.create({
      title: 'New Career Application',
      message: `${payload.applicantName} applied for a role.`,
      level: 'INFO',
    });
    return { success: true, data: { id: String(created._id) }, message: 'Application submitted.' };
  }

  // Public Maintenance Status
  async getPublicStatus() {
    const settings = await this.settingsModel.findOne({ key: 'global' }).lean().exec();
    const maintenance = (settings as unknown as { maintenance?: { enabled?: boolean; message?: string } })?.maintenance;
    return {
      success: true,
      data: {
        maintenanceEnabled: Boolean(maintenance?.enabled),
        message: maintenance?.message || '',
      },
    };
  }

  // Admin: Leads / Pipeline
  listLeads() {
    return this.leadModel.find().sort({ createdAt: -1 }).lean().exec().then((data) => ({ success: true, data }));
  }

  createLead(payload: Record<string, unknown>) {
    return this.leadModel.create(payload).then((data) => ({ success: true, data }));
  }

  updateLead(id: string, payload: Record<string, unknown>) {
    return this.leadModel.findByIdAndUpdate(id, { $set: payload }, { new: true }).lean().exec().then((data) => ({ success: true, data }));
  }

  // Admin: Invoices
  listInvoices() {
    return this.invoiceModel.find().sort({ createdAt: -1 }).lean().exec().then((data) => ({ success: true, data }));
  }

  createInvoice(payload: Record<string, unknown>) {
    const invoiceNumber = `INV-${Date.now().toString().slice(-6)}`;
    return this.invoiceModel.create({ ...payload, invoiceNumber }).then((data) => ({ success: true, data }));
  }

  // Admin: Appointments
  listAppointments() {
    return this.appointmentModel.find().sort({ scheduledAt: 1 }).lean().exec().then((data) => ({ success: true, data }));
  }

  // Admin: Knowledge Base CRUD
  createKb(payload: Record<string, unknown>) {
    return this.kbModel.create(payload).then((data) => ({ success: true, data }));
  }

  // Admin: Notifications
  listNotifications() {
    return this.notificationModel.find().sort({ createdAt: -1 }).limit(50).lean().exec().then((data) => ({ success: true, data }));
  }

  markNotificationRead(id: string) {
    return this.notificationModel.findByIdAndUpdate(id, { $set: { read: true } }, { new: true }).lean().exec().then((data) => ({ success: true, data }));
  }

  // Admin: Integration Health (REAL status checks — no faked metrics)
  getIntegrationsHealth() {
    return {
      success: true,
      data: {
        mongodb: { status: this.connection.readyState === 1 ? 'connected' : 'disconnected' },
        cloudinary: { configured: this.cloudinaryService.isConfigured() },
        gmailSmtp: {
          configured: Boolean(
            (this.config.get<string>('EMAIL_USER') || this.config.get<string>('GMAIL_USER')) &&
              (this.config.get<string>('EMAIL_PASS') || this.config.get<string>('GMAIL_APP_PASSWORD')),
          ),
        },
        web3forms: { configured: Boolean(this.config.get<string>('WEB3FORMS_ACCESS_KEY')) },
        apiTxt: this.apiTxtService.getStatus(),
      },
    };
  }

  // Admin: Real SEO Health Report & Automated Validation
  async getSeoHealth() {
    const [
      publishedPosts,
      postsMissingMetaTitle,
      postsMissingMetaDescription,
      postsMissingAltText,
      duplicateTitleGroups,
      totalServices,
      publishedCareers,
    ] = await Promise.all([
      this.postModel.countDocuments({ status: 'PUBLISHED' }).exec(),
      this.postModel
        .countDocuments({
          status: 'PUBLISHED',
          $or: [{ 'seo.metaTitle': { $exists: false } }, { 'seo.metaTitle': '' }],
        })
        .exec(),
      this.postModel
        .countDocuments({
          status: 'PUBLISHED',
          $or: [{ 'seo.metaDescription': { $exists: false } }, { 'seo.metaDescription': '' }],
        })
        .exec(),
      this.postModel
        .countDocuments({
          status: 'PUBLISHED',
          featuredImage: { $exists: true, $ne: '' },
          $or: [{ featuredImageAlt: { $exists: false } }, { featuredImageAlt: '' }],
        })
        .exec(),
      this.postModel
        .aggregate([
          { $match: { status: 'PUBLISHED' } },
          { $group: { _id: '$title', count: { $sum: 1 } } },
          { $match: { count: { $gt: 1 } } },
        ])
        .exec(),
      this.serviceModel.countDocuments({ published: true }).exec(),
      this.careerModel.countDocuments({ published: true }).exec(),
    ]);

    return {
      success: true,
      data: {
        canonicalSiteUrl: this.config.get<string>('FRONTEND_URL') || 'https://astrumpropel.com',
        publishedPosts,
        publishedServices: totalServices,
        publishedCareers,
        issues: {
          postsMissingMetaTitle,
          postsMissingMetaDescription,
          postsMissingAltText,
          duplicateBlogTitles: duplicateTitleGroups.map((d: { _id: string; count: number }) => ({
            title: d._id,
            count: d.count,
          })),
        },
        healthy:
          postsMissingMetaTitle === 0 &&
          postsMissingMetaDescription === 0 &&
          postsMissingAltText === 0 &&
          duplicateTitleGroups.length === 0,
      },
    };
  }

  // Admin: Real Analytics (actual MongoDB counts only)
  async getRealAnalytics() {
    const [inquiries, leads, subscribers, tickets, appointments, invoices, viewsAgg] = await Promise.all([
      this.inquiryModel.countDocuments().exec(),
      this.leadModel.countDocuments().exec(),
      this.subscriberModel.countDocuments({ active: true }).exec(),
      this.ticketModel.countDocuments().exec(),
      this.appointmentModel.countDocuments().exec(),
      this.invoiceModel.countDocuments().exec(),
      this.postModel.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]).exec(),
    ]);

    return {
      success: true,
      data: {
        inquiries,
        leads,
        activeSubscribers: subscribers,
        supportTickets: tickets,
        appointments,
        invoices,
        totalBlogViews: viewsAgg[0]?.total ?? 0,
      },
    };
  }

  listSecurityEvents() {
    return this.securityModel.find().sort({ createdAt: -1 }).limit(50).lean().exec().then((data) => ({ success: true, data }));
  }

  listBackups() {
    return this.backupModel.find().sort({ createdAt: -1 }).limit(20).lean().exec().then((data) => ({ success: true, data }));
  }
}
