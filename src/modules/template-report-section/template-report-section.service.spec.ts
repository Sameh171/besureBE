import { Test, TestingModule } from '@nestjs/testing';
import { TemplateReportSectionService } from './template-report-section.service';

describe('TemplateReportSectionService', () => {
  let service: TemplateReportSectionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TemplateReportSectionService],
    }).compile();

    service = module.get<TemplateReportSectionService>(TemplateReportSectionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
