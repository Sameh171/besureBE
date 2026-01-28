// src/app.module.ts
import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { WebhookModule } from './webhook/webhook.module';
import { OrdersModule } from './modules/orders/orders.module';
import { ReportsModule } from './modules/reports/reports.module';
import { MongooseModule } from '@nestjs/mongoose';
import { mongoConfig } from './database/connections/mongo-connection';
import { FindingModule } from './modules/finding/finding.module';
import { InspectionModule } from './modules/inspection/inspection.module';
import { MediaModule } from './modules/media/media.module';
import { PropertyModule } from './modules/property/property.module';
import { ReportSectionModule } from './modules/report-section/report-section.module';
import { ServicesModule } from './modules/services/services.module';
import { TemplateFindingModule } from './modules/template-finding/template-finding.module';
import { TemplateServiceModule } from './modules/template-service/template-service.module';
import { TemplateReportSectionModule } from './modules/template-report-section/template-report-section.module';

@Module({
  imports: [
    MongooseModule.forRoot(mongoConfig.uri, mongoConfig.options),
    AuthModule,
    UsersModule,
    InspectionModule,
    MediaModule,
    PropertyModule,
    ReportsModule,
    OrdersModule,
    ServicesModule,
    WebhookModule,
    TemplateFindingModule,
    TemplateServiceModule,
    TemplateReportSectionModule,
  ],
})
export class AppModule { }
