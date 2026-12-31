import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { Model } from 'mongoose';
import { Service, ServiceDocument } from '../database/schemas/service.schema';
import { Project, ProjectDocument } from '../database/schemas/project.schema';
import { BlogPost, BlogPostDocument } from '../database/schemas/blog.schema';
import {
  ContactInquiry,
  ContactInquiryDocument,
  NewsletterSubscriber,
  NewsletterSubscriberDocument,
} from '../database/schemas/business.schema';
import { Media, MediaDocument } from '../database/schemas/media.schema';
import { EmailLog, EmailLogDocument } from '../database/schemas/email.schema';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly config: ConfigService,
    @InjectModel(Service.name) private readonly serviceModel: Model<ServiceDocument>,
    @InjectModel(Project.name) private readonly projectModel: Model<ProjectDocument>,
    @InjectModel(BlogPost.name) private readonly postModel: Model<BlogPostDocument>,
    @InjectModel(ContactInquiry.name) private readonly inquiryModel: Model<ContactInquiryDocument>,
    @InjectModel(NewsletterSubscriber.name) private readonly subscriberModel: Model<NewsletterSubscriberDocument>,
    @InjectModel(Media.name) private readonly mediaModel: Model<MediaDocument>,
    @InjectModel(EmailLog.name) private readonly emailLogModel: Model<EmailLogDocument>,
  ) {}

  private parseRange(daysParam?: string) {
    const days = Math.max(1, Math.min(365, Number(daysParam || 30)));
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    return { days, since };
  }

  async getOverview(daysParam?: string) {
    const { days, since } = this.parseRange(daysParam);
    const [
      totalServices,
      activeServices,
      totalProjects,
      publishedProjects,
      totalPosts,
      publishedPosts,
      draftPosts,
      scheduledPosts,
      totalInquiries,
      pendingInquiries,
      periodInquiries,
      totalSubscribers,
      activeSubscribers,
      unsubscribedCount,
      totalMedia,
      mediaBytesAgg,
      blogViewsAgg,
      emailsSent,
      emailsFailed,
    ] = await Promise.all([
      this.serviceModel.countDocuments().exec(),
      this.serviceModel.countDocuments({ published: true }).exec(),
      this.projectModel.countDocuments().exec(),
      this.projectModel.countDocuments({ published: true }).exec(),
      this.postModel.countDocuments().exec(),
      this.postModel.countDocuments({ status: 'PUBLISHED' }).exec(),
      this.postModel.countDocuments({ status: 'DRAFT' }).exec(),
      this.postModel.countDocuments({ status: 'SCHEDULED' }).exec(),
      this.inquiryModel.countDocuments().exec(),
      this.inquiryModel.countDocuments({ status: 'NEW' }).exec(),
      this.inquiryModel.countDocuments({ createdAt: { $gte: since } }).exec(),
      this.subscriberModel.countDocuments().exec(),
      this.subscriberModel.countDocuments({ active: true }).exec(),
      this.subscriberModel.countDocuments({ active: false }).exec(),
      this.mediaModel.countDocuments().exec(),
      this.mediaModel.aggregate([{ $group: { _id: null, total: { $sum: { $ifNull: ['$fileSize', 0] } } } }]).exec(),
      this.postModel.aggregate([{ $group: { _id: null, total: { $sum: { $ifNull: ['$views', 0] } } } }]).exec(),
      this.emailLogModel.countDocuments({ status: 'SENT', createdAt: { $gte: since } }).exec(),
      this.emailLogModel.countDocuments({ status: 'FAILED', createdAt: { $gte: since } }).exec(),
    ]);

    return {
      success: true,
      data: {
        rangeDays: days,
        ga4Configured: Boolean(this.config.get<string>('NEXT_PUBLIC_GA4_MEASUREMENT_ID')),
        services: { total: totalServices, active: activeServices, inactive: totalServices - activeServices },
        projects: { total: totalProjects, published: publishedProjects, draft: totalProjects - publishedProjects },
        blog: {
          total: totalPosts,
          published: publishedPosts,
          draft: draftPosts,
          scheduled: scheduledPosts,
          totalViews: blogViewsAgg[0]?.total ?? 0,
        },
        inquiries: { total: totalInquiries, pending: pendingInquiries, inPeriod: periodInquiries },
        newsletter: { total: totalSubscribers, active: activeSubscribers, unsubscribed: unsubscribedCount },
        media: { total: totalMedia, totalBytes: mediaBytesAgg[0]?.total ?? 0 },
        emails: { sentInPeriod: emailsSent, failedInPeriod: emailsFailed },
      },
    };
  }

  async getBreakdown(daysParam?: string) {
    const { days, since } = this.parseRange(daysParam);
    const [
      blogByStatus,
      topPosts,
      projectsByCategory,
      inquiriesByStatus,
      inquiriesByService,
      emailsByStatus,
      emailsByType,
      mediaByType,
      subscribersByStatus,
    ] = await Promise.all([
      this.postModel.aggregate([{ $group: { _id: '$status', value: { $sum: 1 } } }]).exec(),
      this.postModel
        .find({ status: 'PUBLISHED' })
        .sort({ views: -1 })
        .limit(5)
        .select('title slug views')
        .lean()
        .exec(),
      this.projectModel.aggregate([{ $group: { _id: '$category', value: { $sum: 1 } } }]).exec(),
      this.inquiryModel
        .aggregate([
          { $match: { createdAt: { $gte: since } } },
          { $group: { _id: '$status', value: { $sum: 1 } } },
        ])
        .exec(),
      this.inquiryModel
        .aggregate([
          { $match: { createdAt: { $gte: since } } },
          { $group: { _id: '$serviceRequired', value: { $sum: 1 } } },
          { $sort: { value: -1 } },
          { $limit: 8 },
        ])
        .exec(),
      this.emailLogModel
        .aggregate([
          { $match: { createdAt: { $gte: since } } },
          { $group: { _id: '$status', value: { $sum: 1 } } },
        ])
        .exec(),
      this.emailLogModel
        .aggregate([
          { $match: { createdAt: { $gte: since } } },
          { $group: { _id: '$emailType', value: { $sum: 1 } } },
        ])
        .exec(),
      this.mediaModel.aggregate([{ $group: { _id: '$fileType', value: { $sum: 1 } } }]).exec(),
      this.subscriberModel.aggregate([{ $group: { _id: '$active', value: { $sum: 1 } } }]).exec(),
    ]);

    const fmt = (rows: Array<{ _id: unknown; value: number }>) =>
      rows.map((r) => ({ name: String(r._id ?? 'Unknown'), value: r.value }));

    return {
      success: true,
      data: {
        rangeDays: days,
        blogByStatus: fmt(blogByStatus),
        topPosts,
        projectsByCategory: fmt(projectsByCategory),
        inquiriesByStatus: fmt(inquiriesByStatus),
        inquiriesByService: fmt(inquiriesByService),
        emailsByStatus: fmt(emailsByStatus),
        emailsByType: fmt(emailsByType),
        mediaByType: fmt(mediaByType),
        subscribersByStatus: subscribersByStatus.map((s) => ({
          name: s._id ? 'Active' : 'Unsubscribed',
          value: s.value,
        })),
      },
    };
  }
}
