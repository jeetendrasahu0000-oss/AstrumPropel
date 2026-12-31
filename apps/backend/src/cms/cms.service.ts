import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { WebsiteSettings, WebsiteSettingsDocument } from '../database/schemas/website-settings.schema';
import { Page, PageDocument, PageRevision, PageRevisionDocument } from '../database/schemas/page.schema';
import { ActivityLog, ActivityLogDocument, Redirect, RedirectDocument, Testimonial, TestimonialDocument } from '../database/schemas/system.schema';
import { Career, CareerDocument, Customer, CustomerDocument, JobApplication, JobApplicationDocument, Quotation, QuotationDocument, SupportTicket, SupportTicketDocument } from '../database/schemas/business.schema';

@Injectable()
export class CmsService {
  constructor(
    @InjectModel(WebsiteSettings.name) private readonly settingsModel: Model<WebsiteSettingsDocument>,
    @InjectModel(Page.name) private readonly pageModel: Model<PageDocument>,
    @InjectModel(PageRevision.name) private readonly revisionModel: Model<PageRevisionDocument>,
    @InjectModel(Testimonial.name) private readonly testimonialModel: Model<TestimonialDocument>,
    @InjectModel(Redirect.name) private readonly redirectModel: Model<RedirectDocument>,
    @InjectModel(ActivityLog.name) private readonly logModel: Model<ActivityLogDocument>,
    @InjectModel(Customer.name) private readonly customerModel: Model<CustomerDocument>,
    @InjectModel(Quotation.name) private readonly quotationModel: Model<QuotationDocument>,
    @InjectModel(SupportTicket.name) private readonly ticketModel: Model<SupportTicketDocument>,
    @InjectModel(Career.name) private readonly careerModel: Model<CareerDocument>,
    @InjectModel(JobApplication.name) private readonly applicationModel: Model<JobApplicationDocument>,
  ) {}

  async logActivity(actorEmail: string, action: string, entity: string, entityId?: string) {
    await this.logModel.create({ actorEmail, action, entity, entityId }).catch(() => null);
  }

  async getPublicSettings() {
    const doc = await this.settingsModel.findOne({ key: 'global' }).lean().exec();
    return { success: true, data: doc ?? null };
  }

  async updateSettings(patch: Record<string, unknown>, actorEmail = 'admin') {
    const updated = await this.settingsModel
      .findOneAndUpdate({ key: 'global' }, { $set: patch }, { upsert: true, new: true })
      .lean()
      .exec();
    await this.logActivity(actorEmail, 'UPDATE', 'WebsiteSettings', 'global');
    return { success: true, data: updated };
  }

  // Pages & Revisions
  async listPublishedPages() {
    const pages = await this.pageModel.find({ status: 'PUBLISHED' }).sort({ slug: 1 }).lean().exec();
    return { success: true, data: pages };
  }

  async listAllPages() {
    const pages = await this.pageModel.find().sort({ updatedAt: -1 }).lean().exec();
    return { success: true, data: pages };
  }

  async getPageBySlug(slug: string, includeDraft = false) {
    const filter: Record<string, unknown> = { slug: slug.toLowerCase() };
    if (!includeDraft) filter.status = 'PUBLISHED';
    const page = await this.pageModel.findOne(filter).lean().exec();
    if (!page) throw new NotFoundException(`Page "${slug}" not found.`);
    return { success: true, data: page };
  }

  async createPage(payload: Record<string, unknown>, actorEmail = 'admin') {
    const created = await this.pageModel.create(payload);
    await this.logActivity(actorEmail, 'CREATE', 'Page', String(created._id));
    return { success: true, data: created };
  }

  async updatePage(id: string, payload: Record<string, unknown>, actorEmail = 'admin') {
    const existing = await this.pageModel.findById(id).lean().exec();
    if (!existing) throw new NotFoundException('Page not found.');

    const revisionCount = await this.revisionModel.countDocuments({ pageId: existing._id }).exec();
    await this.revisionModel.create({
      pageId: existing._id,
      version: revisionCount + 1,
      title: existing.title,
      sections: existing.sections as Array<Record<string, unknown>>,
      savedBy: actorEmail,
    });

    const updated = await this.pageModel
      .findByIdAndUpdate(id, { $set: payload }, { new: true })
      .lean()
      .exec();
    await this.logActivity(actorEmail, 'UPDATE', 'Page', id);
    return { success: true, data: updated };
  }

  async deletePage(id: string, actorEmail = 'admin') {
    await this.pageModel.findByIdAndDelete(id).exec();
    await this.logActivity(actorEmail, 'DELETE', 'Page', id);
    return { success: true, data: { deleted: true } };
  }

  async getPageRevisions(pageId: string) {
    const items = await this.revisionModel
      .find({ pageId: new Types.ObjectId(pageId) })
      .sort({ version: -1 })
      .limit(20)
      .lean()
      .exec();
    return { success: true, data: items };
  }

  // Redirects
  async listRedirects() {
    const items = await this.redirectModel.find({ active: true }).sort({ fromPath: 1 }).lean().exec();
    return { success: true, data: items };
  }

  async createRedirect(payload: { fromPath: string; toPath: string; statusCode?: number }) {
    const created = await this.redirectModel.create(payload);
    return { success: true, data: created };
  }

  async deleteRedirect(id: string) {
    await this.redirectModel.findByIdAndDelete(id).exec();
    return { success: true, data: { deleted: true } };
  }

  // Testimonials
  async listTestimonials(publishedOnly = true) {
    const filter = publishedOnly ? { published: true } : {};
    const items = await this.testimonialModel.find(filter).sort({ createdAt: -1 }).lean().exec();
    return { success: true, data: items };
  }

  // Business CRM collections
  async listCustomers() {
    return { success: true, data: await this.customerModel.find().sort({ createdAt: -1 }).lean().exec() };
  }

  async createCustomer(payload: Record<string, unknown>) {
    return { success: true, data: await this.customerModel.create(payload) };
  }

  async listQuotations() {
    return { success: true, data: await this.quotationModel.find().sort({ createdAt: -1 }).lean().exec() };
  }

  async listSupportTickets() {
    return { success: true, data: await this.ticketModel.find().sort({ createdAt: -1 }).lean().exec() };
  }

  async listCareers(publishedOnly = true) {
    const filter = publishedOnly ? { published: true } : {};
    return { success: true, data: await this.careerModel.find(filter).sort({ createdAt: -1 }).lean().exec() };
  }

  async listJobApplications() {
    return {
      success: true,
      data: await this.applicationModel.find().populate('careerId', 'title slug').sort({ createdAt: -1 }).lean().exec(),
    };
  }

  async listActivityLogs() {
    return { success: true, data: await this.logModel.find().sort({ createdAt: -1 }).limit(100).lean().exec() };
  }
}
