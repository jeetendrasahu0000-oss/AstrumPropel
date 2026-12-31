import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'pages', timestamps: true })
export class Page {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ default: '' })
  description: string;

  @Prop({
    type: String,
    enum: ['DRAFT', 'PUBLISHED', 'SCHEDULED'],
    default: 'DRAFT',
  })
  status: 'DRAFT' | 'PUBLISHED' | 'SCHEDULED';

  @Prop()
  publishedAt?: Date;

  @Prop()
  scheduledFor?: Date;

  @Prop({ type: [MongooseSchema.Types.Mixed], default: [] })
  sections: Array<{
    id: string;
    type: string;
    heading?: string;
    subheading?: string;
    body?: string;
    imageUrl?: string;
    ctaLabel?: string;
    ctaHref?: string;
    background?: string;
    enabled: boolean;
    order: number;
    config?: Record<string, unknown>;
  }>;

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    ogImage?: string;
    noindex?: boolean;
  };

  @Prop({ default: false })
  isSystemPage: boolean;
}

export type PageDocument = HydratedDocument<Page>;
export const PageSchema = SchemaFactory.createForClass(Page);
PageSchema.index({ status: 1, slug: 1 });

@Schema({ collection: 'page_revisions', timestamps: true })
export class PageRevision {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Page', required: true, index: true })
  pageId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  version: number;

  @Prop({ required: true })
  title: string;

  @Prop({ type: [MongooseSchema.Types.Mixed], default: [] })
  sections: Array<Record<string, unknown>>;

  @Prop({ default: 'system' })
  savedBy: string;
}

export type PageRevisionDocument = HydratedDocument<PageRevision>;
export const PageRevisionSchema = SchemaFactory.createForClass(PageRevision);
