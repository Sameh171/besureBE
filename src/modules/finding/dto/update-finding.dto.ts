// src/finding/dto/update-finding.dto.ts (NEW DTO)

import {
  IsNotEmpty,
  IsString,
  IsEnum,
  ValidateNested,
  ArrayMinSize,
  IsOptional,
  IsMongoId,
  IsArray,
  IsUrl,
} from 'class-validator';
import { Type } from 'class-transformer';
import { FindingSeverity } from 'src/database/schemas/finding.model';
import { CreateMediaDto } from 'src/modules/media/dto/create-media.dto';
import { Media, MediaType } from 'src/database/schemas/media.models';
export class MediaDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  _id?: string;

  @IsString()
  url: string;

  @IsOptional()
  @IsString()
  caption?: string;

  @IsEnum(MediaType)
  type: MediaType;
}
export class UpdateFindingDto {
  /**
   * CRITICAL: The Mongoose ObjectId of the existing embedded Finding document.
   * This is required for Mongoose to know which document to update in the array.
   */
  @IsMongoId()
  @IsOptional()
  _id: string; // <-- Required for updating embedded documents

  @IsString()
  @IsOptional()
  title: string;

  @IsString()
  @IsOptional()
  sectionTitle: string;

  @IsString()
  @IsOptional()
  sectionId: string;

  @IsString()
  @IsOptional()
  detailedDescription: string;

  @IsEnum(['WITHOUT_DAMAGES', 'MINOR', 'MAJOR', 'SAFETY_HAZARD'])
  @IsOptional()
  severity: FindingSeverity;

  @IsString()
  @IsOptional()
  recommendation: string;

  /**
   * The ID of the TemplateFinding this finding originated from (read-only reference).
   */
  @IsOptional()
  @IsMongoId()
  templateRef?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true }) // CRITICAL: Validate each item as a MediaDto
  @Type(() => MediaDto)
  media?: MediaDto[]; // Now an array of MediaDto objects
}
