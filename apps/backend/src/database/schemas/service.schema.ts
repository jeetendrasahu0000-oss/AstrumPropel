import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'services', timestamps: true })
export class Service {
  @Prop({ required: true, default: '01' })
  order: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true })
  shortDescription: string;

  @Prop({ required: true })
  fullDescription: string;

  @Prop({ required: true, default: 'cpu' })
  iconKey: string;

  @Prop()
  imageUrl?: string;

  @Prop()
  bannerUrl?: string;

  @Prop({ type: [String], default: [] })
  features: string[];

  @Prop({ type: [String], default: [] })
  benefits: string[];

  @Prop({ type: [String], default: [] })
  deliverables: string[];

  @Prop({ type: [{ question: String, answer: String }], default: [] })
  faqs: Array<{ question: string; answer: string }>;

  @Prop({ type: [String], default: [] })
  relatedSlugs: string[];

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    ogImage?: string;
    keywords?: string[];
  };

  @Prop({ default: true })
  featured: boolean;

  @Prop({ default: true })
  published: boolean;
}

export type ServiceDocument = HydratedDocument<Service>;
export const ServiceSchema = SchemaFactory.createForClass(Service);
ServiceSchema.index({ published: 1, order: 1 });
