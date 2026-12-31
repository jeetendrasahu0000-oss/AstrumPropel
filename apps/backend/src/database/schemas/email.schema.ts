import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ collection: 'email_logs', timestamps: true })
export class EmailLog {
  @Prop({ required: true, lowercase: true, trim: true })
  recipient: string;

  @Prop({ required: true })
  subject: string;

  @Prop({
    required: true,
    enum: [
      'INQUIRY_ACKNOWLEDGEMENT',
      'ADMIN_INQUIRY_NOTIFICATION',
      'NEWSLETTER_WELCOME',
      'NEWSLETTER_CAMPAIGN',
      'CONTENT_UPDATE',
      'TEST_EMAIL',
    ],
  })
  emailType:
    | 'INQUIRY_ACKNOWLEDGEMENT'
    | 'ADMIN_INQUIRY_NOTIFICATION'
    | 'NEWSLETTER_WELCOME'
    | 'NEWSLETTER_CAMPAIGN'
    | 'CONTENT_UPDATE'
    | 'TEST_EMAIL';

  @Prop()
  relatedId?: string;

  @Prop({
    type: String,
    enum: ['PENDING', 'QUEUED', 'SENT', 'FAILED'],
    default: 'PENDING',
    index: true,
  })
  status: 'PENDING' | 'QUEUED' | 'SENT' | 'FAILED';

  @Prop()
  errorMessage?: string;

  @Prop()
  sentAt?: Date;
}

export type EmailLogDocument = HydratedDocument<EmailLog>;
export const EmailLogSchema = SchemaFactory.createForClass(EmailLog);
EmailLogSchema.index({ createdAt: -1 });

@Schema({ collection: 'email_campaigns', timestamps: true })
export class EmailCampaign {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true })
  subject: string;

  @Prop({ default: '' })
  previewText: string;

  @Prop({ required: true })
  content: string;

  @Prop()
  ctaLabel?: string;

  @Prop()
  ctaUrl?: string;

  @Prop({
    type: String,
    enum: ['DRAFT', 'SCHEDULED', 'SENT'],
    default: 'DRAFT',
    index: true,
  })
  status: 'DRAFT' | 'SCHEDULED' | 'SENT';

  @Prop()
  scheduledFor?: Date;

  @Prop({ default: 0 })
  sentCount: number;

  @Prop({ default: 0 })
  failedCount: number;

  @Prop()
  sentAt?: Date;
}

export type EmailCampaignDocument = HydratedDocument<EmailCampaign>;
export const EmailCampaignSchema = SchemaFactory.createForClass(EmailCampaign);
