import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Service, ServiceDocument } from 'src/database/schemas/services.model';
import { CreateServiceDto } from '../dto/create-service.dto';
import { UpdateServiceDto } from '../dto/update-service.dto';

@Injectable()
export class ServicesRepository {
    constructor(
        @InjectModel(Service.name) private readonly serviceModel: Model<ServiceDocument>,
    ) { }

    async create(data: CreateServiceDto): Promise<Service> {
        const service = new this.serviceModel(data);
        return service.save();
    }

    async findAll(): Promise<Service[]> {
        return this.serviceModel.find().exec();
    }

    async findById(id: string): Promise<Service | null> {
        return this.serviceModel.findById(id).exec();
    }

    async update(id: string, data: UpdateServiceDto): Promise<Service | null> {
        return this.serviceModel.findByIdAndUpdate(id, data, { new: true }).exec();
    }

    async remove(id: string): Promise<Service | null> {
        return this.serviceModel.findByIdAndDelete(id).exec();
    }
}
