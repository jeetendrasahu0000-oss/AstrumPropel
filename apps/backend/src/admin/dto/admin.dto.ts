import { IsEnum, IsOptional, IsString } from 'class-validator';

export type InquiryStatusEnum =
  | 'NEW'
  | 'READ'
  | 'IN_PROGRESS'
  | 'IN_REVIEW'
  | 'REPLIED'
  | 'CONTACTED'
  | 'CLOSED';

export class UpdateInquiryDto {
  @IsOptional()
  @IsEnum(['NEW', 'READ', 'IN_PROGRESS', 'IN_REVIEW', 'REPLIED', 'CONTACTED', 'CLOSED'])
  status?: InquiryStatusEnum;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateContentDto {
  @IsString()
  value: string;
}
