// users.repository.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../../database/schemas/user.model';

@Injectable()
export class UsersRepository {
    constructor(
        @InjectModel(User.name)
        private readonly userModel: Model<UserDocument>,
    ) { }

    create(data: Partial<User>): Promise<User> {
        const user = new this.userModel(data);
        return user.save();
    }

    findAll(): Promise<User[]> {
        return this.userModel.find().exec();
    }

    findEngineers(): Promise<User[]> {
        return this.userModel.find({ role: 'engineer' }).exec();
    }

    findById(id: string): Promise<User | null> {
        return this.userModel.findById(id).exec();
    }

    findByIdWithRelations(id: string): Promise<User | null> {
        return this.userModel
            .findById(id)
            .populate({
                path: 'inspections',
                populate: { path: 'report' },
            })
            .populate({
                path: 'eng_inspections',
                populate: [
                    {
                        path: 'service',
                        populate: {
                            path: 'templateId',
                            populate: {
                                path: 'sections',
                                populate: { path: 'defaultFindings' },
                            },
                        },
                    },
                    { path: 'report' },
                ],
            })
            .exec();
    }

    updateById(id: string, data: Partial<User>): Promise<User | null> {
        return this.userModel
            .findByIdAndUpdate(id, data, { new: true })
            .exec();
    }

    deleteById(id: string): Promise<{ deletedCount?: number }> {
        return this.userModel.deleteOne({ _id: id }).exec();
    }

    addInspection(
        userId: string,
        inspectionId: string,
        field: 'inspections' | 'eng_inspections',
    ): Promise<User | null> {
        return this.userModel
            .findByIdAndUpdate(
                userId,
                { $addToSet: { [field]: inspectionId } },
                { new: true },
            )
            .exec();
    }
}
