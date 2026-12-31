import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateContactDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  fullName: string;

  @IsEmail()
  @MaxLength(180)
  email: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  phone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  companyName?: string;

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  serviceRequired: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  budget?: string;

  @IsString()
  @MinLength(10)
  @MaxLength(4000)
  message: string;

  // Spam protection honeypot field (should remain empty)
  @IsOptional()
  @IsString()
  website?: string;
}
