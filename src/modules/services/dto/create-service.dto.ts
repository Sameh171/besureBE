import { Type } from 'class-transformer';
import {
  IsString,
  IsOptional,
  IsNumber,
  IsArray,
  ValidateNested,
  IsBoolean,
  IsNotEmpty,
  IsMongoId,
} from 'class-validator';

export class ServiceFeatureDto {
  @IsString()
  @IsNotEmpty()
  text: string; // Default/Arabic text

  @IsOptional()
  @IsString()
  textEn?: string; // NEW: English translation

  @IsBoolean()
  included: boolean;
}

// 2. تحديث CreateServiceDto ليشمل جميع حقول العرض والترجمة المضافة حديثاً
export class CreateServiceDto {
  // --- حقول الترجمة الرئيسية (العربية مطلوبة، الإنجليزية اختيارية) ---

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  titleEn?: string; // NEW: Added English translation

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsOptional()
  @IsString()
  descriptionEn?: string; // NEW: Added English translation

  @IsOptional()
  @IsString()
  subtitle?: string; // NEW: Added subtitle

  @IsOptional()
  @IsString()
  subtitleEn?: string; // NEW: Added English subtitle

  // --- حقول الخدمة الأساسية ---

  @IsString()
  @IsNotEmpty()
  serviceType: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number) // Ensure the price is converted to a number
  price?: number;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  icon?: string; // NEW: Added icon field

  @IsOptional()
  @IsBoolean()
  popular?: boolean; // NEW: Added popular field

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @IsOptional()
  @IsString()
  additionalInfo?: string;

  // --- حقول العملة والتوقيت ---
  
  @IsOptional()
  @IsString()
  currency?: string; // NEW: Added currency

  @IsOptional()
  @IsString()
  currencyEn?: string; // NEW: Added English currency

  @IsOptional()
  @IsString()
  period?: string; // NEW: Added period

  @IsOptional()
  @IsString()
  periodEn?: string; // NEW: Added English period

  @IsOptional()
  @IsString()
  deliveryTime?: string; // NEW: Added deliveryTime

  @IsOptional()
  @IsString()
  deliveryTimeEn?: string; // NEW: Added English deliveryTime


  // --- حقول المقاييس والميزات ---

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  minArea?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  maxArea?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  roomsCount?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  details?: string[]; // NEW: Added details array

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  detailsEn?: string[]; // NEW: Added English details array

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  useCases?: string[]; // NEW: Added useCases array

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  useCasesEn?: string[]; // NEW: Added English useCases array

  // --- حقول Mongoose المخصصة ---

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ServiceFeatureDto)
  features?: ServiceFeatureDto[];

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  priority?: string;

  @IsOptional()
  @IsBoolean()
  is_active?: boolean;

  // templateId (Note: Assuming templateId is a single MongoId string, not an array as originally marked)
  @IsNotEmpty()
  @IsMongoId() 
  templateId: string; // Modified to a single string as 'MongooseSchema.Types.ObjectId' is usually singular
}