import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'contact_inquiries', timestamps: true })
export class ContactInquiry {
  @Prop({ required: true, trim: true })
  fullName: string;

  @Prop({ required: true, lowercase: true, trim: true })
  email: string;

  @Prop()
  phone?: string;

  @Prop()
  companyName?: string;

  @Prop({ required: true })
  serviceRequired: string;

  @Prop()
  budget?: string;

  @Prop({ required: true })
  message: string;

  @Prop({
    type: String,
    enum: ['NEW', 'READ', 'IN_PROGRESS', 'IN_REVIEW', 'REPLIED', 'CONTACTED', 'CLOSED'],
    default: 'NEW',
    index: true,
  })
  status: 'NEW' | 'READ' | 'IN_PROGRESS' | 'IN_REVIEW' | 'REPLIED' | 'CONTACTED' | 'CLOSED';

  @Prop()
  notes?: string;

  @Prop({ default: false })
  web3formsSynced: boolean;

  @Prop({ default: false })
  emailNotified: boolean;
}

export type ContactInquiryDocument = HydratedDocument<ContactInquiry>;
export const ContactInquirySchema = SchemaFactory.createForClass(ContactInquiry);
ContactInquirySchema.index({ createdAt: -1 });

@Schema({ collection: 'newsletter_subscribers', timestamps: true })
export class NewsletterSubscriber {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ default: '' })
  name?: string;

  @Prop({ default: true, index: true })
  active: boolean;

  @Prop({ default: true })
  verified: boolean;

  @Prop()
  unsubscribeToken?: string;

  @Prop()
  unsubscribedAt?: Date;
}

export type NewsletterSubscriberDocument = HydratedDocument<NewsletterSubscriber>;
export const NewsletterSubscriberSchema = SchemaFactory.createForClass(NewsletterSubscriber);

@Schema({ collection: 'customers', timestamps: true })
export class Customer {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, lowercase: true, trim: true, index: true })
  email: string;

  @Prop()
  phone?: string;

  @Prop()
  company?: string;

  @Prop({ default: 'ACTIVE', enum: ['LEAD', 'ACTIVE', 'INACTIVE'] })
  status: 'LEAD' | 'ACTIVE' | 'INACTIVE';

  @Prop()
  notes?: string;
}

export type CustomerDocument = HydratedDocument<Customer>;
export const CustomerSchema = SchemaFactory.createForClass(Customer);

@Schema({ collection: 'quotations', timestamps: true })
export class Quotation {
  @Prop({ required: true, unique: true })
  quoteNumber: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Customer' })
  customerId?: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  clientName: string;

  @Prop({ required: true })
  clientEmail: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ default: 'INR' })
  currency: string;

  @Prop({
    type: String,
    enum: ['DRAFT', 'SENT', 'APPROVED', 'REJECTED'],
    default: 'DRAFT',
  })
  status: 'DRAFT' | 'SENT' | 'APPROVED' | 'REJECTED';

  @Prop()
  validUntil?: Date;

  @Prop()
  notes?: string;
}

export type QuotationDocument = HydratedDocument<Quotation>;
export const QuotationSchema = SchemaFactory.createForClass(Quotation);

@Schema({ collection: 'support_tickets', timestamps: true })
export class SupportTicket {
  @Prop({ required: true, unique: true })
  ticketNumber: string;

  @Prop({ required: true })
  subject: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  message: string;

  @Prop({ type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'], default: 'MEDIUM' })
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

  @Prop({ type: String, enum: ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'], default: 'OPEN' })
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
}

export type SupportTicketDocument = HydratedDocument<SupportTicket>;
export const SupportTicketSchema = SchemaFactory.createForClass(SupportTicket);

@Schema({ collection: 'careers', timestamps: true })
export class Career {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ required: true })
  department: string;

  @Prop({ required: true })
  location: string;

  @Prop({ default: 'FULL_TIME' })
  employmentType: string;

  @Prop({ required: true })
  description: string;

  @Prop({ default: true })
  published: boolean;
}

export type CareerDocument = HydratedDocument<Career>;
export const CareerSchema = SchemaFactory.createForClass(Career);

@Schema({ collection: 'job_applications', timestamps: true })
export class JobApplication {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Career', required: true })
  careerId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  applicantName: string;

  @Prop({ required: true, lowercase: true })
  email: string;

  @Prop()
  phone?: string;

  @Prop()
  portfolioUrl?: string;

  @Prop()
  resumeUrl?: string;

  @Prop()
  coverLetter?: string;

  @Prop({ type: String, enum: ['NEW', 'SHORTLISTED', 'INTERVIEW', 'HIRED', 'REJECTED'], default: 'NEW' })
  status: 'NEW' | 'SHORTLISTED' | 'INTERVIEW' | 'HIRED' | 'REJECTED';
}

export type JobApplicationDocument = HydratedDocument<JobApplication>;
export const JobApplicationSchema = SchemaFactory.createForClass(JobApplication);
