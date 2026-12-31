import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as crypto from 'crypto';
import {
  NewsletterSubscriber,
  NewsletterSubscriberDocument,
} from '../database/schemas/business.schema';
import { EmailCampaign, EmailCampaignDocument } from '../database/schemas/email.schema';
import { SubscribeDto } from './dto/subscribe.dto';
import { EmailService } from '../email/email.service';

@Injectable()
export class NewsletterService {
  constructor(
    @InjectModel(NewsletterSubscriber.name)
    private readonly subscriberModel: Model<NewsletterSubscriberDocument>,
    @InjectModel(EmailCampaign.name)
    private readonly campaignModel: Model<EmailCampaignDocument>,
    private readonly emailService: EmailService,
  ) {}

  async subscribe(dto: SubscribeDto) {
    const email = dto.email.toLowerCase().trim();
    const existing = await this.subscriberModel.findOne({ email }).exec();

    if (existing && existing.active) {
      return {
        success: true,
        alreadySubscribed: true,
        data: { id: String(existing._id), email: existing.email },
        message: 'You are already subscribed to AstrumPropel updates.',
      };
    }

    const unsubscribeToken = existing?.unsubscribeToken || crypto.randomBytes(24).toString('hex');
    const subscriber = await this.subscriberModel.findOneAndUpdate(
      { email },
      {
        $set: { active: true, verified: true, unsubscribeToken },
        $unset: { unsubscribedAt: '' },
      },
      { upsert: true, new: true },
    );

    // Send welcome confirmation email asynchronously (does not block response on transient error)
    this.emailService.sendNewsletterWelcome(email, unsubscribeToken).catch(() => null);

    return {
      success: true,
      data: { id: String(subscriber._id), email: subscriber.email },
      message: 'Subscribed successfully! A confirmation email has been sent.',
    };
  }

  async unsubscribeByToken(token: string) {
    const updated = await this.subscriberModel
      .findOneAndUpdate(
        { unsubscribeToken: token },
        { $set: { active: false, unsubscribedAt: new Date() } },
        { new: true },
      )
      .lean()
      .exec();

    if (!updated) {
      throw new NotFoundException('Invalid or expired unsubscribe link.');
    }

    return {
      success: true,
      data: { email: updated.email, active: false },
      message: 'You have been unsubscribed from AstrumPropel newsletters.',
    };
  }

  async listSubscribers() {
    const data = await this.subscriberModel.find().sort({ createdAt: -1 }).lean().exec();
    return { success: true, data };
  }

  async listCampaigns() {
    const data = await this.campaignModel.find().sort({ createdAt: -1 }).lean().exec();
    return { success: true, data };
  }

  async createCampaign(payload: {
    title: string;
    subject: string;
    previewText?: string;
    content: string;
    ctaLabel?: string;
    ctaUrl?: string;
  }) {
    const created = await this.campaignModel.create({ ...payload, status: 'DRAFT' });
    return { success: true, data: created };
  }

  async sendCampaign(id: string) {
    const campaign = await this.campaignModel.findById(id).exec();
    if (!campaign) throw new NotFoundException('Campaign not found.');

    const activeSubscribers = await this.subscriberModel
      .find({ active: true })
      .select('email unsubscribeToken')
      .lean()
      .exec();

    let sentCount = 0;
    let failedCount = 0;
    const siteUrl = process.env.FRONTEND_URL || 'https://astrumpropel.com';

    for (const sub of activeSubscribers) {
      const unsubscribeUrl = `${siteUrl.replace(/\/+$/, '')}/unsubscribe?token=${encodeURIComponent(sub.unsubscribeToken || '')}`;
      const html = this.emailService.wrapTemplate({
        title: campaign.subject,
        bodyHtml: campaign.content,
        ctaLabel: campaign.ctaLabel,
        ctaUrl: campaign.ctaUrl,
        unsubscribeUrl,
      });

      const res = await this.emailService.sendEmail({
        to: sub.email,
        subject: campaign.subject,
        html,
        emailType: 'NEWSLETTER_CAMPAIGN',
        relatedId: String(campaign._id),
      });

      if (res.sent) sentCount += 1;
      else failedCount += 1;
    }

    campaign.status = 'SENT';
    campaign.sentCount = sentCount;
    campaign.failedCount = failedCount;
    campaign.sentAt = new Date();
    await campaign.save();

    return { success: true, data: { sentCount, failedCount } };
  }

  async getEmailLogs() {
    return this.emailService.getEmailLogs();
  }
}
