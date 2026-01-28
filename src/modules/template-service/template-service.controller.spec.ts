import { Test, TestingModule } from '@nestjs/testing';
import { TemplateServiceController } from './template-service.controller';
import { TemplateServiceService } from './template-service.service';

describe('TemplateServiceController', () => {
  let controller: TemplateServiceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TemplateServiceController],
      providers: [TemplateServiceService],
    }).compile();

    controller = module.get<TemplateServiceController>(TemplateServiceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
