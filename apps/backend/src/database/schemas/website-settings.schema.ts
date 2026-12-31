import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'website_settings', timestamps: true })
export class WebsiteSettings {
  @Prop({ required: true, unique: true, default: 'global' })
  key: string;

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  company: {
    name?: string;
    tagline?: string;
    description?: string;
    logoUrl?: string;
    iconUrl?: string;
    email?: string;
    phone?: string;
    address?: string;
    businessHours?: string;
    socials?: {
      instagram?: string;
      linkedin?: string;
      facebook?: string;
      youtube?: string;
      twitter?: string;
    };
  };

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  theme: {
    preset?: string;
    primaryBg?: string;
    secondaryBg?: string;
    deepEmerald?: string;
    teal?: string;
    electricGreen?: string;
    textPrimary?: string;
    textMuted?: string;
    borderRadius?: string;
    headingFont?: string;
    bodyFont?: string;
  };

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  homepage: {
    hero?: {
      eyebrow?: string;
      heading?: string;
      subheading?: string;
      imageUrl?: string;
      primaryCtaLabel?: string;
      primaryCtaHref?: string;
      secondaryCtaLabel?: string;
      secondaryCtaHref?: string;
      pillars?: string[];
      enableWaterEffect?: boolean;
    };
    about?: {
      eyebrow?: string;
      heading?: string;
      description?: string;
      mission?: string;
      vision?: string;
      imageUrl?: string;
      stats?: Array<{ value: string; label: string }>;
    };
    sectionOrder?: Array<{ id: string; label: string; enabled: boolean }>;
  };

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  navigation: {
    items?: Array<{
      label: string;
      href: string;
      children?: Array<{ label: string; href: string }>;
    }>;
    ctaLabel?: string;
    ctaHref?: string;
  };

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  footer: {
    description?: string;
    copyright?: string;
    quickLinks?: Array<{ label: string; href: string }>;
    serviceLinks?: Array<{ label: string; href: string }>;
    showNewsletter?: boolean;
  };

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  seo: {
    siteUrl?: string;
    defaultTitle?: string;
    defaultDescription?: string;
    defaultOgImage?: string;
    googleVerification?: string;
    bingVerification?: string;
    ga4MeasurementId?: string;
    gtmId?: string;
    robotsDisallow?: string[];
    enableIndexNow?: boolean;
  };
}

export type WebsiteSettingsDocument = HydratedDocument<WebsiteSettings>;
export const WebsiteSettingsSchema = SchemaFactory.createForClass(WebsiteSettings);
