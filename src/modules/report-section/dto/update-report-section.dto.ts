// src/report-section/dto/update-report-section.dto.ts (Template-Driven Update)

import { IsNotEmpty, IsString, IsOptional, ValidateNested, ArrayMinSize, IsMongoId } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateFindingDto } from 'src/modules/finding/dto/update-finding.dto'; // Must use UpdateFindingDto
// Note: This DTO assumes you've created the UpdateFindingDto which includes the finding's _id.

export class UpdateReportSectionDto {
    /**
     * CRITICAL: The Mongoose ObjectId of the existing embedded ReportSection document.
     * Required for Mongoose to update the correct embedded section.
     */

    @IsString()
    @IsOptional()
    title: string;

    @IsOptional()
    @IsString()
    inspectorNotes?: string;

    /**
     * The ID of the TemplateReportSection this section was cloned from (read-only reference).
     */
    @IsOptional()
    @IsMongoId()
    templateRef?: string;
    
    /**
     * Findings must use the UpdateFindingDto, which includes the finding's _id.
     */
    @ValidateNested({ each: true })
    @Type(() => UpdateFindingDto)
    findings: UpdateFindingDto[];
}