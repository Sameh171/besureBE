import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Report, ReportSchema } from 'src/database/schemas/reports.model';
import { TemplateServiceModule } from '../template-service/template-service.module';
import { ReportSectionModule } from '../report-section/report-section.module';
import { FindingModule } from '../finding/finding.module';

@Module({
  imports: [
    // 1. Make the Report Model available in this module
    MongooseModule.forFeature([{ name: Report.name, schema: ReportSchema }]),
    // 2. Provide TemplateServiceService (required by ReportsService constructor)
    TemplateServiceModule,
    FindingModule,
    // 3. Provide ReportSectionService (required by ReportsService constructor)
    ReportSectionModule,
  ],
  controllers: [ReportsController],
  providers: [ReportsService],
  exports: [ReportsService],
})
export class ReportsModule { }
