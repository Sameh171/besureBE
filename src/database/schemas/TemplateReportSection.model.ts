// src/template-report-section/template-report-section.model.ts (FINAL CODE)

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class TemplateReportSection {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop()
  inspectorInstruction: string;

  @Prop({ type: Number, required: true })
  sortOrder: number;

  // --- 🔗 Structural Relationships ---
  // Link to the TemplateService parent (Many-to-One)
  // @Prop({
  //   type: MongooseSchema.Types.ObjectId,
  //   ref: 'TemplateService', // <-- USE STRING REF
  //   required: true,
  // })
  // templateService: MongooseSchema.Types.ObjectId; // Link to its children (the specific template findings)

  @Prop({
    type: [{ type: MongooseSchema.Types.ObjectId, ref: 'TemplateFinding' }],
  })
  defaultFindings?: MongooseSchema.Types.ObjectId[];
}

export type TemplateReportSectionDocument = TemplateReportSection & Document;
export const TemplateReportSectionSchema = SchemaFactory.createForClass(
  TemplateReportSection,
);
