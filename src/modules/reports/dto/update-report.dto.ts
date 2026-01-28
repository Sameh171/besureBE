// src/reports/dto/update-report.dto.ts

import { IsNotEmpty, IsString, IsEnum, ValidateNested, ArrayMinSize, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { OverallRating } from 'src/database/schemas/reports.model';
import { UpdateReportSectionDto } from 'src/modules/report-section/dto/update-report-section.dto'; // Use the Update DTO

export class UpdateReportDto {
    /**
     * Final summary written by the engineer.
     */
    @IsString()
    @IsNotEmpty()
    overallSummary: string;

    /**
     * Final rating assigned by the engineer.
     */
    @IsEnum(['EXCELLENT', 'GOOD', 'FAIR', 'POOR'])
    @IsNotEmpty()
    overallRating: OverallRating;

    /**
     * The complete array of sections with updated findings.
     * NOTE: This overwrites the existing embedded array in the Report document.
     */
    @ValidateNested({ each: true })
    @ArrayMinSize(3) 
    @Type(() => UpdateReportSectionDto) // Should use the update section DTO (which contains finding IDs)
    sections: UpdateReportSectionDto[];
}