import { Test, TestingModule } from '@nestjs/testing';
import { TemplateReportSectionController } from './template-report-section.controller';
import { TemplateReportSectionService } from './template-report-section.service';

describe('TemplateReportSectionController', () => {
  let controller: TemplateReportSectionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TemplateReportSectionController],
      providers: [TemplateReportSectionService],
    }).compile();

    controller = module.get<TemplateReportSectionController>(TemplateReportSectionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
