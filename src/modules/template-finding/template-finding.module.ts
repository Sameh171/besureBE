import { Module } from '@nestjs/common';
import { TemplateFindingService } from './template-finding.service';
import { TemplateFindingController } from './template-finding.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  TemplateFinding,
  TemplateFindingSchema,
} from 'src/database/schemas/TemplateFinding.model';

@Module({
  imports: [
    // CRITICAL FIX: Register the Mongoose Model here
    MongooseModule.forFeature([
      { name: TemplateFinding.name, schema: TemplateFindingSchema },
    ]),
  ],
  controllers: [TemplateFindingController],
  providers: [TemplateFindingService],
  exports: [TemplateFindingService],
})
export class TemplateFindingModule {}
