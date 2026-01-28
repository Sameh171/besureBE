import { Module } from '@nestjs/common';
import { TemplateServiceService } from './template-service.service';
import { TemplateServiceController } from './template-service.controller';
import {
  TemplateService,
  TemplateServiceSchema,
} from 'src/database/schemas/TemplateService.model';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    // CRITICAL FIX: Register the Mongoose Model here
    MongooseModule.forFeature([
      { name: TemplateService.name, schema: TemplateServiceSchema },
    ]),
  ],
  controllers: [TemplateServiceController],
  providers: [TemplateServiceService],
  exports: [TemplateServiceService],
})
export class TemplateServiceModule {}
