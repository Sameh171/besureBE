import { Module } from '@nestjs/common';
import { TemplateReportSectionService } from './template-report-section.service';
import { TemplateReportSectionController } from './template-report-section.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  TemplateReportSection,
  TemplateReportSectionSchema,
} from 'src/database/schemas/TemplateReportSection.model';

@Module({
  imports: [
    // CRITICAL FIX: Register the Mongoose Model here
    MongooseModule.forFeature([
      { name: TemplateReportSection.name, schema: TemplateReportSectionSchema },
    ]),
  ],
  controllers: [TemplateReportSectionController],
  providers: [TemplateReportSectionService],
  exports: [TemplateReportSectionService],
})
export class TemplateReportSectionModule {}
