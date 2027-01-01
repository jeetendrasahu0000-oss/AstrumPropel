import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export const STORE_CATEGORIES = [
  'Robotics Kit',
  'Electronics',
  'PCB & Modules',
  'IoT & Sensors',
  '3D Printed',
  'College Project',
  'Accessories',
] as const;

export class CreateStoreProductDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsEnum(STORE_CATEGORIES)
  category!: string;

  @IsString()
  shortDescription!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  features?: string[];

  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number | null;

  @IsOptional()
  @IsBoolean()
  isCustomPrice?: boolean;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @IsEnum(['IN_STOCK', 'MADE_TO_ORDER', 'OUT_OF_STOCK'])
  stockStatus?: 'IN_STOCK' | 'MADE_TO_ORDER' | 'OUT_OF_STOCK';

  @IsOptional()
  @IsBoolean()
  published?: boolean;

  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @IsOptional()
  @IsInt()
  order?: number;
}

export class UpdateStoreProductDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsEnum(STORE_CATEGORIES)
  category?: string;

  @IsOptional()
  @IsString()
  shortDescription?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  features?: string[];

  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number | null;

  @IsOptional()
  @IsBoolean()
  isCustomPrice?: boolean;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @IsEnum(['IN_STOCK', 'MADE_TO_ORDER', 'OUT_OF_STOCK'])
  stockStatus?: 'IN_STOCK' | 'MADE_TO_ORDER' | 'OUT_OF_STOCK';

  @IsOptional()
  @IsBoolean()
  published?: boolean;

  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @IsOptional()
  @IsInt()
  order?: number;
}

export class CreateStoreInquiryDto {
  @IsOptional()
  @IsString()
  productId?: string;

  @IsOptional()
  @IsString()
  productTitle?: string;

  @IsString()
  customerName!: string;

  @IsEmail()
  customerEmail!: string;

  @IsString()
  customerPhone!: string;

  @IsOptional()
  @IsString()
  collegeOrCompany?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  quantity?: number;

  @IsOptional()
  @IsString()
  budgetOrNotes?: string;

  @IsOptional()
  @IsEnum(['PRODUCT_PURCHASE', 'COLLEGE_PROJECT'])
  inquiryType?: 'PRODUCT_PURCHASE' | 'COLLEGE_PROJECT';
}

export class UpdateStoreInquiryDto {
  @IsEnum(['NEW', 'CONTACTED', 'QUOTED', 'COMPLETED', 'CANCELLED'])
  status!: 'NEW' | 'CONTACTED' | 'QUOTED' | 'COMPLETED' | 'CANCELLED';
}
