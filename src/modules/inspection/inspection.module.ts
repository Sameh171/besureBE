import { Module } from '@nestjs/common';
import { InspectionService } from './inspection.service';
import { InspectionController } from './inspection.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Inspection,
  InspectionSchema,
} from 'src/database/schemas/inspection.model';
import { ReportsModule } from '../reports/reports.module';
import { UsersModule } from '../users/users.module';
import { ServicesModule } from '../services/services.module';

@Module({
  imports: [
    // 1. Register the Inspection Mongoose Model
    MongooseModule.forFeature([
      { name: Inspection.name, schema: InspectionSchema },
    ]),

    // 2. Provide ReportsService (required by InspectionService constructor)
    ReportsModule,
    UsersModule,
    ServicesModule
  ],
  controllers: [InspectionController],
  providers: [InspectionService],
})
export class InspectionModule {}
