// inspection/inspection.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Property, PropertySchema } from './property.model';

export enum InspectionStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELED = 'CANCELED',
}

@Schema({ timestamps: true }) // إضافة timestamps لتسجيل وقت الإنشاء والتحديث
export class Inspection {
  // 💡 التعديلات الجديدة: بيانات العميل المأخوذة من الـ Token/Context
  // يتم تخزينها هنا لتكون جزءاً من سجل الحجز التاريخي
  @Prop({ required: true })
  customer_name: string;

  @Prop({ required: true })
  customer_email: string;

  @Prop({ required: true })
  customer_phone: string;

  // 💡 التعديلات الجديدة: تفاصيل الموعد والسعر
  @Prop({
    enum: Object.values(InspectionStatus),
    default: InspectionStatus.SCHEDULED,
  })
  status: InspectionStatus;

  @Prop({ required: true })
  inspection_date: Date;

  @Prop({ required: true })
  timeSlot: string; // ✨ NEW FIELD: لإضافة فترة زمنية محددة للحجز (مثل "09:00 - 11:00")

  @Prop({ required: true, type: Number })
  service_price: number; // ✨ NEW FIELD: السعر المحسوب

  @Prop({ required: false })
  notes: string; // ✨ NEW FIELD: الملاحظات

  @Prop({ required: false })
  assigned_at: Date; // ✨ NEW FIELD: الملاحظات

  // 💡 العلاقات (المفاتيح الأجنبية)
  @Prop({ type: PropertySchema, default: {} })
  property_details: Property;

  // Relationship to Client User (Many-to-One)
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  client: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', default: null })
  inspector: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Report', default: null })
  report: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Service', required: true })
  service: MongooseSchema.Types.ObjectId;
}

export type InspectionDocument = Inspection & Document;
export const InspectionSchema = SchemaFactory.createForClass(Inspection);
