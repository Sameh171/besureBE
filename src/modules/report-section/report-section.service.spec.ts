import { Test, TestingModule } from '@nestjs/testing';
import { ReportSectionService } from './report-section.service';

describe('ReportSectionService', () => {
  let service: ReportSectionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReportSectionService],
    }).compile();

    service = module.get<ReportSectionService>(ReportSectionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
