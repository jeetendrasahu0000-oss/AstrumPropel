import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AdminRole =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'EDITOR'
  | 'SEO_MANAGER'
  | 'SUPPORT_MANAGER';

@Schema({ collection: 'admin_users', timestamps: true })
export class AdminUser {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({
    type: String,
    enum: ['SUPER_ADMIN', 'ADMIN', 'EDITOR', 'SEO_MANAGER', 'SUPPORT_MANAGER'],
    default: 'ADMIN',
  })
  role: AdminRole;

  @Prop({ default: true })
  active: boolean;

  @Prop()
  refreshTokenHash?: string;

  @Prop()
  lastLoginAt?: Date;
}

export type AdminUserDocument = HydratedDocument<AdminUser>;
export const AdminUserSchema = SchemaFactory.createForClass(AdminUser);
