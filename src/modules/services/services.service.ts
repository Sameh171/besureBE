// src/services/services.service.ts (UPDATED)

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { Service, ServiceDocument } from 'src/database/schemas/services.model';

@Injectable()
export class ServicesService {
    constructor(
        @InjectModel(Service.name) private serviceModel: Model<ServiceDocument>,
    ) { }

    async create(createServiceDto: CreateServiceDto): Promise<Service> {
        // Validation of the 'template' ID should be added here in a real application.
        const createdService = new this.serviceModel(createServiceDto);
        return await createdService.save();
    }

    /**
     * Retrieves all services, populating the template reference.
     */
    async findAll(): Promise<Service[]> {
        // Populate the 'template' field to get the blueprint details
        const service = await this.serviceModel.find().populate({path:"templateId",populate:{path:"sections",populate:{path:"defaultFindings"}}}).exec();
        
        if (!service) {
            throw new NotFoundException(`There Is No Services`);
        }
        return service;    }

    /**
     * Retrieves a single service by ID, populating the template reference.
     */
    async findOne(id: string): Promise<Service> {
        const service = await this.serviceModel.findById(id).populate({path:"templateId",populate:{path:"sections",populate:{path:"defaultFindings"}}}).exec();
        
        if (!service) {
            throw new NotFoundException(`Service with id ${id} not found`);
        }
        return service;
    }
        async findOneWithOutPopulate(id: string): Promise<Service> {
        const service = await this.serviceModel.findById(id).exec();
        
        if (!service) {
            throw new NotFoundException(`Service with id ${id} not found`);
        }
        return service;
    }

    async update(id: string, updateServiceDto: UpdateServiceDto): Promise<Service> {
        const updatedService = await this.serviceModel
            .findByIdAndUpdate(id, updateServiceDto, { new: true })
            .populate({path:"templateId",populate:{path:"sections",populate:{path:"defaultFindings"}}})
            .exec();
            
        if (!updatedService) {
            throw new NotFoundException(`Service with id ${id} not found`);
        }
        return updatedService;
    }

    async remove(id: string): Promise<{ message: string }> {
        const deletedService = await this.serviceModel.findByIdAndDelete(id).exec();
        
        // Note: For production, consider checking if any Inspections reference this Service 
        // before allowing deletion, or implement soft delete.
        if (!deletedService) {
            throw new NotFoundException(`Service with id ${id} not found`);
        }
        return { message: 'Service deleted successfully' };
    }
}