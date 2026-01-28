import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true, _id: false }) // 💡 تم تعطيل _id هنا لتكون Sub-document
export class ServiceFeature {
  // Corresponds to the 'text' of the feature (Arabic/Default)
  @Prop({ required: true, trim: true })
  text: string;

  // 💡 إضافة: الحقل المقابل للترجمة الإنجليزية
  @Prop({ required: false, trim: true })
  textEn: string; // NEW: Added for English translation

  // Corresponds to whether the feature is included
  @Prop({ required: true, default: true })
  included: boolean;
}
// Get the Mongoose schema object for the sub-document
const ServiceFeatureSchema = SchemaFactory.createForClass(ServiceFeature);

@Schema({ timestamps: true })
export class Service extends Document {
  // --- حقول الترجمة والعرض ---
  
  @Prop({ required: true })
  title: string; // Default/Arabic title
  // 💡 إضافة: حقل الترجمة الإنجليزية لـ title
  @Prop({ required: false })
  titleEn: string; // NEW: Added for English translation

  // 💡 إضافة: حقول subtitle (عناوين فرعية)
  @Prop({ required: false })
  subtitle: string; // NEW: Added for subtitle (Arabic/Default)
  @Prop({ required: false })
  subtitleEn: string; // NEW: Added for English subtitle

  @Prop({ required: true })
  description: string;
  // 💡 إضافة: حقل الترجمة الإنجليزية لـ description
  @Prop({ required: false })
  descriptionEn: string; // NEW: Added for English translation
  
  @Prop({ required: true })
  serviceType: string;

  @Prop({ default: null })
  price: number;

  // 💡 إضافة: حقول العملة والفترة
  @Prop({ default: 'EGP' })
  currency: string; // NEW: Added for currency (Arabic/Default)
  @Prop({ required: false })
  currencyEn: string; // NEW: Added for English currency (e.g., 'LE' or 'EGP')

  @Prop({ default: 'لكل متر' })
  period: string; // NEW: Added for period (Arabic/Default)
  @Prop({ required: false })
  periodEn: string; // NEW: Added for English period (e.g., '/m²')
  
  // 💡 إضافة: حقل الأيقونة وشعبية الخدمة
  @Prop({ required: false })
  icon: string; // NEW: Added for icon display
  @Prop({ default: false })
  popular: boolean; // NEW: Added to mark popular services
  
  // 💡 إضافة: حقول تفاصيل الخدمة (مثل ميزات إضافية)
  @Prop({ type: [String], default: [] })
  details: string[]; // NEW: Added for additional details (Arabic/Default)
  @Prop({ type: [String], default: [] })
  detailsEn: string[]; // NEW: Added for English details
  
  // 💡 إضافة: حقول استخدامات الخدمة (Use Cases)
  @Prop({ type: [String], default: [] })
  useCases: string[]; // NEW: Added for use cases (Arabic/Default)
  @Prop({ type: [String], default: [] })
  useCasesEn: string[]; // NEW: Added for English use cases

  // 💡 إضافة: حقول وقت التسليم
  @Prop({ required: false })
  deliveryTime: string; // NEW: Added for delivery time (Arabic/Default)
  @Prop({ required: false })
  deliveryTimeEn: string; // NEW: Added for English delivery time

  // --- الحقول الأصلية والمهمة ---

  // ✨ NEW FIELD: Features Array
  @Prop({ type: [ServiceFeatureSchema] })
  features: ServiceFeature[];

  @Prop({ default: false})
  is_active: boolean;

  // --- الحقول المتبقية (تركت كما هي) ---
  @Prop({ default: null })
  location: string;

  @Prop({ default: [] })
  images: string[];

  @Prop({ default: null })
  additionalInfo: string;

  @Prop({ default: null })
  minArea: number;
  @Prop({ default: null })
  maxArea: number;

  @Prop({ default: null })
  roomsCount: number;

  @Prop({ default: 'pending' })
  status: string;

  @Prop({ default: 'normal' })
  priority: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'TemplateService', required: true })
  templateId: MongooseSchema.Types.ObjectId;

}

export type ServiceDocument = Service & Document;
export const ServiceSchema = SchemaFactory.createForClass(Service);