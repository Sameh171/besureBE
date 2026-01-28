import { Test, TestingModule } from '@nestjs/testing';
import { TemplateFindingController } from './template-finding.controller';
import { TemplateFindingService } from './template-finding.service';

describe('TemplateFindingController', () => {
  let controller: TemplateFindingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TemplateFindingController],
      providers: [TemplateFindingService],
    }).compile();

    controller = module.get<TemplateFindingController>(TemplateFindingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
