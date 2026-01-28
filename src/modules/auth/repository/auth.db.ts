// auth.db.ts
import { Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User, UserDocument } from "src/database/schemas/user.model";

@Injectable()
export class AuthDB {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>
  ) { }

  async findOneUser(filter: any) {
    return this.userModel.findOne(filter);
  }

  async createUser(data: any) {
    return this.userModel.create(data);
  }

  async updateUser(filter: any, update: any) {
    return this.userModel.findOneAndUpdate(filter, update, { new: true });
  }
}
