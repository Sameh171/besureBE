import { Test, TestingModule } from '@nestjs/testing';
import { ReportSectionController } from './report-section.controller';
import { ReportSectionService } from './report-section.service';

describe('ReportSectionController', () => {
  let controller: ReportSectionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReportSectionController],
      providers: [ReportSectionService],
    }).compile();

    controller = module.get<ReportSectionController>(ReportSectionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
