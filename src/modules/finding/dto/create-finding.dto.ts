// src/finding/dto/create-finding.dto.ts (UPDATED)

import { IsNotEmpty, IsString, IsEnum, ValidateNested, ArrayMinSize, IsOptional, IsMongoId } from 'class-validator';
import { Type } from 'class-transformer';
import { FindingSeverity } from 'src/database/schemas/finding.model';
import { CreateMediaDto } from 'src/modules/media/dto/create-media.dto';

export class CreateFindingDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    detailedDescription: string;

    @IsEnum(['WITHOUT_DAMAGES' , 'MINOR', 'MAJOR', 'SAFETY_HAZARD'])
    @IsNotEmpty()
    severity: FindingSeverity;

    @IsString()
    @IsNotEmpty()
    recommendation: string;

    // --- Template & Context Fields ---

    /**
     * Optional: The ID of the TemplateFinding this finding originated from.
     * Required when cloning a template, optional for ad-hoc findings.
     */
    @IsOptional()
    @IsMongoId()
    templateRef?: string;

    // NOTE: If you need to include the embedded document's unique ID for tracking updates:
    @IsOptional()
    @IsMongoId()
    _id?: string;
}