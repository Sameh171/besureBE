// src/database/connections/mongo-connection.ts
import { MongooseModuleOptions } from '@nestjs/mongoose';

export const mongoConfig: { uri: string; options: MongooseModuleOptions } = {
  uri: process.env.MONGO_URI || 'mongodb://localhost:27017/be-sure',
  options: {},
};
