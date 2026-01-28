import { Test, TestingModule } from '@nestjs/testing';
import { TemplateFindingService } from './template-finding.service';

describe('TemplateFindingService', () => {
  let service: TemplateFindingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TemplateFindingService],
    }).compile();

    service = module.get<TemplateFindingService>(TemplateFindingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
