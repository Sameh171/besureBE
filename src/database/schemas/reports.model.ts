import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { ReportSection, ReportSectionSchema } from './report-section.model';

export enum OverallRating {
  EXCELLENT = 'EXCELLENT',
  GOOD = 'GOOD',
  FAIR = 'FAIR',
  POOR = 'POOR',
}

@Schema()
export class Report {
  // One-to-One relationship to Inspection
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Inspection', required: true })
  inspection: MongooseSchema.Types.ObjectId;

  @Prop({ required: true, default: Date.now })
  dateGenerated: Date;

  @Prop({ required: true })
  overallSummary: string;

  @Prop({  enum: Object.values(OverallRating) })
  overallRating: OverallRating;

  @Prop()
  fileUrl: string;

  // Nested one-to-many relationship for sections
  @Prop({ type: [ReportSectionSchema] }) // Embedding ReportSection schemas directly
  sections: ReportSection[];
}

export type ReportDocument = Report & Document;
export const ReportSchema = SchemaFactory.createForClass(Report);