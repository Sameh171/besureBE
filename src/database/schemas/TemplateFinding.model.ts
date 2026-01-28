// src/template-finding/template-finding.model.ts (FINAL CODE)

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { FindingSeverity } from 'src/database/schemas/finding.model'; // Assuming path
import { TemplateReportSection } from './TemplateReportSection.model';

@Schema({ timestamps: true })
export class TemplateFinding {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  detailedDescription: string;

  @Prop({ required: true, enum: Object.values(FindingSeverity) })
  defaultSeverity: FindingSeverity;

  @Prop({ required: true })
  defaultRecommendation: string;

  // --- 🔗 Structural Relationships ---
  // Link back to the TemplateReportSection parent (Many-to-One)
  // @Prop({
  //   type: MongooseSchema.Types.ObjectId,
  //   ref: 'TemplateReportSection', // <-- USE STRING REF
  // })
  // templateSection: MongooseSchema.Types.ObjectId;
}

export type TemplateFindingDocument = TemplateFinding & Document;
export const TemplateFindingSchema =
  SchemaFactory.createForClass(TemplateFinding);
