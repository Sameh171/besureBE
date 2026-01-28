// src/finding/finding.model.ts (UPDATED)

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Media, MediaSchema } from './media.models';

export enum FindingSeverity {
  WITHOUT_DAMAGES = 'WITHOUT_DAMAGES',
  MINOR = 'MINOR',
  MAJOR = 'MAJOR',
  SAFETY_HAZARD = 'SAFETY_HAZARD',
}

@Schema()
export class Finding extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  detailedDescription: string; // <-- Engineer updates this field (starts with template data)

  @Prop({ required: true, enum: Object.values(FindingSeverity) })
  severity: FindingSeverity; // <-- Engineer updates this field

  @Prop({ required: true })
  recommendation: string; // <-- Engineer updates this field

  // Nested one-to-many relationship for media
  @Prop({ type: [MediaSchema], default: [] })
  media: Media[]; // Now stores an array of Media objects

  // Relationship back to ReportSection (Many-to-One)
  // @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'ReportSection' })
  // reportSection: MongooseSchema.Types.ObjectId;

  // ✨ NEW FIELD: Reference to the Admin-defined TemplateFinding
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'TemplateFinding' })
  templateRef?: MongooseSchema.Types.ObjectId; // Optional, as the finding might be custom/ad-hoc
}
export const FindingSchema = SchemaFactory.createForClass(Finding);

// Export the Document interface for better typing in services
export type FindingDocument = Finding & Document;
