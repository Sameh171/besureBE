import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Inspection } from './inspection.model';
import { Property } from './property.model';
import { Document, Schema as MongooseSchema } from 'mongoose';

export enum UserRole {
  USER = 'user',
  ENGINEER = 'engineer', // This matches your Frontend "engineer" value
  ADMIN = 'admin',
}

// Define the Enum for availability to ensure consistent data
export enum AvailabilityStatus {
  AVAILABLE = 'available',
  BUSY = 'busy',
  ON_LEAVE = 'on_leave',
}

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({
    required: true,
    unique: true,
    match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
  })
  email: string;

  @Prop({
    match: /^\+?\d{7,15}$/,
  })
  phone?: string;

  @Prop()
  password?: string;

  @Prop()
  resetPasswordToken?: string;

  @Prop()
  resetPasswordExpires?: number;

  @Prop({
    type: String,
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @Prop({ default: false })
  is_active: boolean;

  // --- 👷 Engineer Specific Fields ---
  // These are optional (?) because regular 'users' or 'admins' won't have them.

  @Prop({ type: String })
  specializations?: string;

  @Prop({
    type: String,
    enum: AvailabilityStatus,
    default: AvailabilityStatus.AVAILABLE,
  })
  availability_status?: string;

  // Storing as Number is better for sorting (e.g. "Find engineers with > 5 years exp")
  // Even if the frontend sends a string, Mongoose/NestJS can cast it if configured,
  // or you can change this to String if you prefer strict text storage.
  @Prop({ type: Number })
  years_of_experience?: number;

  @Prop({ type: String })
  certification?: string;
  // -----------------------------------

  // Relationships
  // 1. Array of Inspection IDs created by this user
  @Prop({
    type: [{ type: MongooseSchema.Types.ObjectId, ref: Inspection.name }],
    default: [], // Always initialize array fields to an empty array
  })
  inspections: Inspection[];
  @Prop({
    type: [{ type: MongooseSchema.Types.ObjectId, ref: Inspection.name }],
    default: [], // Always initialize array fields to an empty array
  })
  eng_inspections: Inspection[];

  // @Prop({
  //   type: [{ type: MongooseSchema.Types.ObjectId, ref: Property.name }],
  //   default: [],
  // })
  // properties: Property[];
}

export type UserDocument = User & Document;
export const UserSchema = SchemaFactory.createForClass(User);
