import { PartialType } from '@nestjs/mapped-types';
import { CreateTemplateReportSectionDto } from './create-template-report-section.dto';

export class UpdateTemplateReportSectionDto extends PartialType(CreateTemplateReportSectionDto) {}
