// src/report-section/report-section.model.ts (No structural changes needed, just referencing the updated FindingSchema)

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Finding, FindingSchema } from './finding.model';

// report-section.interface.ts
@Schema()
export class ReportSection extends Document {
    @Prop({ required: true })
    title: string;

    @Prop()
    inspectorNotes: string;

    // Nested one-to-many relationship for findings
    @Prop({ type: [FindingSchema], default: [] }) // This now uses the updated FindingSchema
    findings: Finding[];

    // Relationship back to Report (Many-to-One)
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Report' })
    report: MongooseSchema.Types.ObjectId;

    // ✨ NEW FIELD: Reference to the blueprint it was created from
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'TemplateReportSection' })
    templateRef?: MongooseSchema.Types.ObjectId;
}

export const ReportSectionSchema = SchemaFactory.createForClass(ReportSection);

// Export the Document interface for better typing in services
export type ReportSectionDocument = ReportSection & Document;