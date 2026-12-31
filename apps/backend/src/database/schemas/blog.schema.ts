import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'blog_categories', timestamps: true })
export class BlogCategory {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ default: '' })
  description: string;

  @Prop({ default: true })
  active: boolean;
}

export type BlogCategoryDocument = HydratedDocument<BlogCategory>;
export const BlogCategorySchema = SchemaFactory.createForClass(BlogCategory);

@Schema({ collection: 'blog_tags', timestamps: true })
export class BlogTag {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  name: string;
}

export type BlogTagDocument = HydratedDocument<BlogTag>;
export const BlogTagSchema = SchemaFactory.createForClass(BlogTag);

@Schema({ collection: 'blog_authors', timestamps: true })
export class BlogAuthor {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ default: '' })
  role: string;

  @Prop({ default: '' })
  bio: string;

  @Prop()
  avatarUrl?: string;

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  socials: {
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
}

export type BlogAuthorDocument = HydratedDocument<BlogAuthor>;
export const BlogAuthorSchema = SchemaFactory.createForClass(BlogAuthor);

@Schema({ collection: 'blog_posts', timestamps: true })
export class BlogPost {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true })
  excerpt: string;

  @Prop({ required: true })
  content: string; // Rich HTML from Tiptap editor

  @Prop()
  featuredImage?: string;

  @Prop({ default: '' })
  featuredImageAlt: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'BlogCategory', index: true })
  category?: MongooseSchema.Types.ObjectId;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'BlogTag' }], default: [] })
  tags: MongooseSchema.Types.ObjectId[];

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'BlogAuthor' })
  author?: MongooseSchema.Types.ObjectId;

  @Prop({
    type: String,
    enum: ['DRAFT', 'PUBLISHED', 'SCHEDULED'],
    default: 'DRAFT',
    index: true,
  })
  status: 'DRAFT' | 'PUBLISHED' | 'SCHEDULED';

  @Prop({ default: false })
  featured: boolean;

  @Prop({ default: 0 })
  views: number;

  @Prop({ default: 3 })
  readingTimeMinutes: number;

  @Prop()
  publishedAt?: Date;

  @Prop()
  scheduledFor?: Date;

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    focusKeyword?: string;
    secondaryKeywords?: string[];
    canonicalUrl?: string;
    ogImage?: string;
  };
}

export type BlogPostDocument = HydratedDocument<BlogPost>;
export const BlogPostSchema = SchemaFactory.createForClass(BlogPost);
BlogPostSchema.index({ title: 'text', excerpt: 'text', content: 'text' });
BlogPostSchema.index({ status: 1, publishedAt: -1 });

@Schema({ collection: 'blog_comments', timestamps: true })
export class BlogComment {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'BlogPost', required: true, index: true })
  postId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, trim: true })
  content: string;

  @Prop({ default: false, index: true })
  approved: boolean;
}

export type BlogCommentDocument = HydratedDocument<BlogComment>;
export const BlogCommentSchema = SchemaFactory.createForClass(BlogComment);

@Schema({ collection: 'blog_views', timestamps: true })
export class BlogView {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'BlogPost', required: true, index: true })
  postId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  day: string; // YYYY-MM-DD aggregate count (no personal visitor data stored)

  @Prop({ default: 1 })
  count: number;
}

export type BlogViewDocument = HydratedDocument<BlogView>;
export const BlogViewSchema = SchemaFactory.createForClass(BlogView);
BlogViewSchema.index({ postId: 1, day: 1 }, { unique: true });
