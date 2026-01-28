// src/template-service/dto/create-template-service.dto.ts

import { IsNotEmpty, IsString, IsEnum, IsNumber, IsOptional, IsArray, IsMongoId, ArrayMinSize, IsBoolean } from 'class-validator';
import { TemplateType } from 'src/database/schemas/TemplateService.model';

export class CreateTemplateServiceDto {
  /**
   * Administrative title for easy identification by the Admin (e.g., "Standard Home Inspection").
   */
  @IsNotEmpty()
  @IsString()
  templateName: string;

  /**
   * A detailed internal description of what this template covers.
   */
  @IsOptional()
  @IsString()
  internalDescription?: string;

  /**
   * The general type of template.
   */
  @IsNotEmpty()
  @IsEnum(TemplateType)
  type: TemplateType;

  /**
   * Recommended duration in hours for scheduling (for logistics).
   */
  @IsOptional()
  @IsNumber()
  recommendedDurationHours?: number;

  /**
   * An array of TemplateReportSection IDs that define the structure of the report.
   */
  @IsNotEmpty()
  @IsArray()
  @IsMongoId({ each: true })
  sections: string[];

  /**
   * Flag to denote if the template is ready for use.
   */
  @IsOptional()
  @IsBoolean() // Assuming you'd need IsBoolean from class-validator
  is_active?: boolean;
}