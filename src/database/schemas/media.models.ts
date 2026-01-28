import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export enum MediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
}

@Schema()
export class Media {
  @Prop({ required: true })
  url: string;

  @Prop()
  caption: string;

  @Prop({ required: true, enum: Object.values(MediaType) })
  type: MediaType;

  // // Relationship back to Finding (Many-to-One)
  // @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Finding' })
  // finding: MongooseSchema.Types.ObjectId;
}

export type MediaDocument = Media & Document;
export const MediaSchema = SchemaFactory.createForClass(Media);