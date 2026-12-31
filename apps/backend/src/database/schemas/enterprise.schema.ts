import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'leads', timestamps: true })
export class Lead {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, lowercase: true, trim: true })
  email: string;

  @Prop()
  phone?: string;

  @Prop()
  company?: string;

  @Prop({ default: 'website' })
  source: string;

  @Prop({
    type: String,
    enum: ['NEW', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST'],
    default: 'NEW',
    index: true,
  })
  stage: 'NEW' | 'QUALIFIED' | 'PROPOSAL' | 'NEGOTIATION' | 'WON' | 'LOST';

  @Prop({ default: 0 })
  estimatedValue: number;

  @Prop({ default: 'INR' })
  currency: string;

  @Prop()
  notes?: string;
}

export type LeadDocument = HydratedDocument<Lead>;
export const LeadSchema = SchemaFactory.createForClass(Lead);

@Schema({ collection: 'invoices', timestamps: true })
export class Invoice {
  @Prop({ required: true, unique: true })
  invoiceNumber: string;

  @Prop({ required: true })
  clientName: string;

  @Prop({ required: true, lowercase: true })
  clientEmail: string;

  @Prop({ type: [{ description: String, amount: Number }], default: [] })
  lineItems: Array<{ description: string; amount: number }>;

  @Prop({ required: true })
  totalAmount: number;

  @Prop({ default: 'INR' })
  currency: string;

  @Prop({
    type: String,
    enum: ['DRAFT', 'SENT', 'PAID', 'OVERDUE', 'CANCELLED'],
    default: 'DRAFT',
    index: true,
  })
  status: 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED';

  @Prop()
  dueDate?: Date;
}

export type InvoiceDocument = HydratedDocument<Invoice>;
export const InvoiceSchema = SchemaFactory.createForClass(Invoice);

@Schema({ collection: 'appointments', timestamps: true })
export class Appointment {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, lowercase: true, trim: true })
  email: string;

  @Prop()
  phone?: string;

  @Prop({ required: true })
  topic: string;

  @Prop({ required: true })
  scheduledAt: Date;

  @Prop({
    type: String,
    enum: ['REQUESTED', 'CONFIRMED', 'COMPLETED', 'CANCELLED'],
    default: 'REQUESTED',
    index: true,
  })
  status: 'REQUESTED' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

  @Prop()
  notes?: string;
}

export type AppointmentDocument = HydratedDocument<Appointment>;
export const AppointmentSchema = SchemaFactory.createForClass(Appointment);

@Schema({ collection: 'knowledge_base', timestamps: true })
export class KnowledgeBaseArticle {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, default: 'General' })
  category: string;

  @Prop({ required: true })
  content: string;

  @Prop({ default: true })
  published: boolean;
}

export type KnowledgeBaseArticleDocument = HydratedDocument<KnowledgeBaseArticle>;
export const KnowledgeBaseArticleSchema = SchemaFactory.createForClass(KnowledgeBaseArticle);
KnowledgeBaseArticleSchema.index({ title: 'text', content: 'text' });

@Schema({ collection: 'notifications', timestamps: true })
export class Notification {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  message: string;

  @Prop({ type: String, enum: ['INFO', 'SUCCESS', 'WARNING', 'SYSTEM'], default: 'INFO' })
  level: 'INFO' | 'SUCCESS' | 'WARNING' | 'SYSTEM';

  @Prop({ default: false, index: true })
  read: boolean;
}

export type NotificationDocument = HydratedDocument<Notification>;
export const NotificationSchema = SchemaFactory.createForClass(Notification);

@Schema({ collection: 'security_events', timestamps: true })
export class SecurityEvent {
  @Prop({ required: true })
  eventType: string;

  @Prop({ required: true })
  description: string;

  @Prop()
  actorEmail?: string;

  @Prop({ type: MongooseSchema.Types.Mixed })
  metadata?: Record<string, unknown>;
}

export type SecurityEventDocument = HydratedDocument<SecurityEvent>;
export const SecurityEventSchema = SchemaFactory.createForClass(SecurityEvent);

@Schema({ collection: 'backup_records', timestamps: true })
export class BackupRecord {
  @Prop({ required: true })
  label: string;

  @Prop({ required: true, enum: ['PENDING', 'COMPLETED', 'FAILED'], default: 'PENDING' })
  status: 'PENDING' | 'COMPLETED' | 'FAILED';

  @Prop()
  location?: string;

  @Prop()
  notes?: string;
}

export type BackupRecordDocument = HydratedDocument<BackupRecord>;
export const BackupRecordSchema = SchemaFactory.createForClass(BackupRecord);
