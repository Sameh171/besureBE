// src/report-section/dto/create-report-section.dto.ts (Ad-Hoc Section)

import { IsNotEmpty, IsString, IsOptional, ValidateNested, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateFindingDto } from 'src/modules/finding/dto/create-finding.dto'; // Used for new ad-hoc findings

export class CreateReportSectionDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    @IsString()
    inspectorNotes?: string;

    /**
     * Findings use the CreateFindingDto, which may or may not include a templateRef.
     */
    @ValidateNested({ each: true })
    @Type(() => CreateFindingDto) 
    findings: CreateFindingDto[];
}