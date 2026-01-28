// src/reports/dto/create-report.dto.ts (UPDATED)

import { IsNotEmpty, IsString, IsEnum, IsUUID, ValidateNested, ArrayMinSize, IsMongoId, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { OverallRating } from 'src/database/schemas/reports.model';
import { CreateReportSectionDto } from 'src/modules/report-section/dto/create-report-section.dto';

export class CreateReportDto {
    @IsUUID()
    @IsNotEmpty()
    inspectionId: string; // Links this report to the specific inspection job

    /**
     * CRITICAL ADDITION: The ID of the TemplateService blueprint to clone.
     */
    @IsMongoId() // Use IsMongoId if templateId is a MongoDB ID
    @IsNotEmpty()
    templateId: string; // <-- ADD THIS FIELD

    // NOTE: The following fields are usually optional here as the report starts blank.
    @IsString()
    @IsOptional() // Making these optional since the report starts as a skeleton
    overallSummary?: string;

    @IsEnum(['EXCELLENT', 'GOOD', 'FAIR', 'POOR'])
    @IsOptional() // Making these optional since the report starts as a skeleton
    overallRating?: OverallRating;

    // The sections array is usually omitted for initial creation and populated by the service.
    // If you need it, you would typically pass an empty array or omit the field.
    @ValidateNested({ each: true })
    @ArrayMinSize(0) // Allow 0 sections for the initial skeleton
    @IsOptional()
    @Type(() => CreateReportSectionDto)
    sections?: CreateReportSectionDto[];
}