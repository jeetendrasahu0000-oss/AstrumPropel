import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'projects', timestamps: true })
export class Project {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true })
  category: string;

  @Prop({ required: true })
  summary: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  challenge: string;

  @Prop({ required: true })
  solution: string;

  @Prop({ type: [String], default: [] })
  technologies: string[];

  @Prop()
  imageUrl?: string;

  @Prop()
  bannerUrl?: string;

  @Prop({ type: [String], default: [] })
  gallery: string[];

  @Prop()
  projectUrl?: string;

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    ogImage?: string;
  };

  @Prop({ default: true })
  isDemo: boolean;

  @Prop({ default: false })
  featured: boolean;

  @Prop({ default: true })
  published: boolean;
}

export type ProjectDocument = HydratedDocument<Project>;
export const ProjectSchema = SchemaFactory.createForClass(Project);
ProjectSchema.index({ published: 1, category: 1, featured: -1 });
