import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ collection: 'media', timestamps: true })
export class Media {
  @Prop({ required: true, unique: true })
  publicId: string;

  @Prop({ required: true })
  url: string;

  @Prop({ required: true })
  secureUrl: string;

  @Prop({ required: true })
  fileName: string;

  @Prop({ required: true, enum: ['image', 'video', 'raw'], default: 'image' })
  fileType: 'image' | 'video' | 'raw';

  @Prop({ default: 'astrumpropel/general', index: true })
  folder: string;

  @Prop()
  width?: number;

  @Prop()
  height?: number;

  @Prop()
  fileSize?: number;

  @Prop({ default: '' })
  altText: string;

  @Prop({ default: '' })
  format: string;
}

export type MediaDocument = HydratedDocument<Media>;
export const MediaSchema = SchemaFactory.createForClass(Media);
MediaSchema.index({ createdAt: -1 });
