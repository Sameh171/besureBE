// src/template-service/template-service.model.ts (FINAL CODE)

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export enum TemplateType {
  STANDARD = 'STANDARD',
  PREMIUM = 'PREMIUM',
  SPECIALIZED = 'SPECIALIZED',
}

@Schema({ timestamps: true })
export class TemplateService {
  @Prop({ required: true, unique: true, trim: true })
  templateName: string;

  @Prop()
  internalDescription: string;

  @Prop({ required: true, enum: Object.values(TemplateType) })
  type: TemplateType;

  @Prop({ type: Number })
  recommendedDurationHours: number;

  // --- 🔗 Structural Relationships ---
  // Link to its children (the sections)
  @Prop({
    type: [
      {
        type: MongooseSchema.Types.ObjectId,
        ref: 'TemplateReportSection',
        default: [],
        required: true,
      },
    ],
  })
  sections?: MongooseSchema.Types.ObjectId[];

  @Prop({ default: true })
  is_active: boolean;
}

export type TemplateServiceDocument = TemplateService & Document;
export const TemplateServiceSchema =
  SchemaFactory.createForClass(TemplateService);
