// src/template-finding/dto/create-template-finding.dto.ts

import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsMongoId,
  IsOptional,
} from 'class-validator';
import { FindingSeverity } from 'src/database/schemas/finding.model';

export class CreateTemplateFindingDto {
  /**
   * The unique identifier for the reusable template finding (e.g., "Minor Shingle Damage").
   */
  @IsNotEmpty()
  @IsString()
  title: string;

  /**
   * The standard, general description of the issue defined by the Admin.
   */
  @IsNotEmpty()
  @IsString()
  detailedDescription: string;

  /**
   * The suggested severity level for this type of finding.
   */
  @IsNotEmpty()
  @IsEnum(FindingSeverity)
  defaultSeverity: FindingSeverity;

  /**
   * The suggested repair action or note for this type of finding.
   */
  @IsNotEmpty()
  @IsString()
  defaultRecommendation: string;

  /**
   * The ID of the TemplateReportSection this finding belongs to (Many-to-One).
   */
  // @IsOptional()
  // @IsMongoId()
  // templateSection: string; // Stored as string in DTO, Mongoose handles ObjectId casting
}
