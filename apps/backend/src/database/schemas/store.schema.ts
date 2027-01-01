import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type StoreProductDocument = HydratedDocument<StoreProduct>;
export type ProductOrderInquiryDocument = HydratedDocument<ProductOrderInquiry>;

@Schema({ collection: 'store_products', timestamps: true })
export class StoreProduct {
  @Prop({ required: true, trim: true })
  title!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug!: string;

  @Prop({
    required: true,
    enum: [
      'Robotics Kit',
      'Electronics',
      'PCB & Modules',
      'IoT & Sensors',
      '3D Printed',
      'College Project',
      'Accessories',
    ],
    default: 'Robotics Kit',
  })
  category!: string;

  @Prop({ required: true, trim: true })
  shortDescription!: string;

  @Prop({ default: '' })
  description!: string;

  @Prop({ type: [String], default: [] })
  features!: string[];

  @Prop({ type: Number, default: null })
  price!: number | null;

  @Prop({ default: false })
  isCustomPrice!: boolean;

  @Prop({ default: 'INR' })
  currency!: string;

  @Prop({ default: '' })
  imageUrl!: string;

  @Prop({
    enum: ['IN_STOCK', 'MADE_TO_ORDER', 'OUT_OF_STOCK'],
    default: 'IN_STOCK',
  })
  stockStatus!: 'IN_STOCK' | 'MADE_TO_ORDER' | 'OUT_OF_STOCK';

  @Prop({ default: true })
  published!: boolean;

  @Prop({ default: false })
  featured!: boolean;

  @Prop({ default: 0 })
  order!: number;
}

export const StoreProductSchema = SchemaFactory.createForClass(StoreProduct);
StoreProductSchema.index({ published: 1, category: 1, order: 1 });

@Schema({ collection: 'product_order_inquiries', timestamps: true })
export class ProductOrderInquiry {
  @Prop({ default: '' })
  productId!: string;

  @Prop({ default: '' })
  productTitle!: string;

  @Prop({ required: true, trim: true })
  customerName!: string;

  @Prop({ required: true, lowercase: true, trim: true })
  customerEmail!: string;

  @Prop({ required: true, trim: true })
  customerPhone!: string;

  @Prop({ default: '', trim: true })
  collegeOrCompany!: string;

  @Prop({ default: 1 })
  quantity!: number;

  @Prop({ default: '', trim: true })
  budgetOrNotes!: string;

  @Prop({
    enum: ['PRODUCT_PURCHASE', 'COLLEGE_PROJECT'],
    default: 'PRODUCT_PURCHASE',
  })
  inquiryType!: 'PRODUCT_PURCHASE' | 'COLLEGE_PROJECT';

  @Prop({
    enum: ['NEW', 'CONTACTED', 'QUOTED', 'COMPLETED', 'CANCELLED'],
    default: 'NEW',
  })
  status!: 'NEW' | 'CONTACTED' | 'QUOTED' | 'COMPLETED' | 'CANCELLED';
}

export const ProductOrderInquirySchema = SchemaFactory.createForClass(ProductOrderInquiry);
ProductOrderInquirySchema.index({ status: 1, createdAt: -1 });
