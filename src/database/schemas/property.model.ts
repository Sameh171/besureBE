// property/property.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export enum PropertyType {
    HOUSE = 'HOUSE',
    CONDO = 'CONDO',
    COMMERCIAL = 'COMMERCIAL',
}

@Schema()
export class Property {
    @Prop({ required: true })
    address: string;

    @Prop({ required: true })
    city: string;

    @Prop({ required: true })
    zipCode: string;

    @Prop({ required: true })
    yearBuilt: number;

    // 💡 التعديل الجديد: إضافة حقل size (مساحة العقار)
    @Prop({ required: true, type: Number })
    size: number; // بالوحدات المربعة (م2 أو قدم2)

    @Prop({ required: true, enum: Object.values(PropertyType) })
    type: PropertyType;

    // Relationship to Client User (Many-to-One)
    // @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
    // client: MongooseSchema.Types.ObjectId;

    // Relationship to Inspections (One-to-Many via array of IDs)
    // @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'Inspection' }] })
    // inspections: MongooseSchema.Types.ObjectId[];
}

export type PropertyDocument = Property & Document;
export const PropertySchema = SchemaFactory.createForClass(Property);