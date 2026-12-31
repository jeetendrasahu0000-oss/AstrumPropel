import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'testimonials', timestamps: true })
export class Testimonial {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ default: '' })
  role: string;

  @Prop({ default: '' })
  company: string;

  @Prop({ required: true })
  quote: string;

  @Prop()
  avatarUrl?: string;

  @Prop({ default: false })
  published: boolean; // Disabled by default until real verified testimonials are supplied
}

export type TestimonialDocument = HydratedDocument<Testimonial>;
export const TestimonialSchema = SchemaFactory.createForClass(Testimonial);

@Schema({ collection: 'navigation_menus', timestamps: true })
export class NavigationMenu {
  @Prop({ required: true, unique: true })
  location: string; // e.g., "header", "footer_quick", "footer_services"

  @Prop({ type: [MongooseSchema.Types.Mixed], default: [] })
  items: Array<{
    label: string;
    href: string;
    order: number;
    openInNewTab?: boolean;
    children?: Array<{ label: string; href: string }>;
  }>;
}

export type NavigationMenuDocument = HydratedDocument<NavigationMenu>;
export const NavigationMenuSchema = SchemaFactory.createForClass(NavigationMenu);

@Schema({ collection: 'redirects', timestamps: true })
export class Redirect {
  @Prop({ required: true, unique: true, trim: true })
  fromPath: string;

  @Prop({ required: true, trim: true })
  toPath: string;

  @Prop({ default: 301, enum: [301, 302, 307, 308] })
  statusCode: 301 | 302 | 307 | 308;

  @Prop({ default: true })
  active: boolean;
}

export type RedirectDocument = HydratedDocument<Redirect>;
export const RedirectSchema = SchemaFactory.createForClass(Redirect);

@Schema({ collection: 'activity_logs', timestamps: true })
export class ActivityLog {
  @Prop({ required: true })
  actorEmail: string;

  @Prop({ required: true })
  action: string;

  @Prop({ required: true })
  entity: string;

  @Prop()
  entityId?: string;

  @Prop({ type: MongooseSchema.Types.Mixed })
  metadata?: Record<string, unknown>;
}

export type ActivityLogDocument = HydratedDocument<ActivityLog>;
export const ActivityLogSchema = SchemaFactory.createForClass(ActivityLog);
ActivityLogSchema.index({ createdAt: -1 });
