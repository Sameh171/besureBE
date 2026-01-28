// src/template-report-section/dto/create-template-report-section.dto.ts

import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsMongoId,
  IsOptional,
  IsArray,
  ArrayMinSize,
} from 'class-validator';

export class CreateTemplateReportSectionDto {
  /**
   * Standard title for the section (e.g., "Roofing and Gutters").
   */
  @IsNotEmpty()
  @IsString()
  title: string;

  /**
   * A brief note or instruction for the inspector performing this section check.
   */
  @IsOptional()
  @IsString()
  inspectorInstruction?: string;

  /**
   * Defines the order in which this section should appear in the report.
   */
  @IsNotEmpty()
  @IsNumber()
  sortOrder: number;

  /**
   * The ID of the TemplateService this section belongs to (Many-to-One).
   */
  // @IsNotEmpty()
  // @IsMongoId()
  // templateService: string;

  /**
   * An array of TemplateFinding IDs that are the standard checks for this section.
   */
  @IsNotEmpty()
  @IsArray()
  @IsMongoId({ each: true }) // Ensures every item in the array is a valid Mongo ID
  defaultFindings?: string[];
}
