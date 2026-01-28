import { Module } from '@nestjs/common';
import { ReportSectionService } from './report-section.service';
import { ReportSectionController } from './report-section.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  ReportSection,
  ReportSectionSchema,
} from 'src/database/schemas/report-section.model';
import { FindingModule } from '../finding/finding.module';

@Module({
  imports: [
    // CRITICAL FIX: Make FindingService available in this context
    FindingModule, 
    // You would typically have MongooseModule.forFeature here if ReportSection were top-level
  ],
  controllers: [ReportSectionController],
  providers: [ReportSectionService],
  exports: [ReportSectionService],
})
export class ReportSectionModule {}
