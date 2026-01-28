// src/template-finding/template-finding.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateTemplateFindingDto } from './dto/create-template-finding.dto';
import { UpdateTemplateFindingDto } from './dto/update-template-finding.dto';

import { TemplateFinding, TemplateFindingDocument } from 'src/database/schemas/TemplateFinding.model';

@Injectable()
export class TemplateFindingService {
    constructor(
        @InjectModel(TemplateFinding.name) private templateFindingModel: Model<TemplateFindingDocument>,
    ) {}

    /**
     * Creates a new reusable Template Finding (Admin action).
     */
    async create(createTemplateFindingDto: CreateTemplateFindingDto): Promise<TemplateFinding> {
        const createdFinding = new this.templateFindingModel(createTemplateFindingDto);
        return createdFinding.save();
    }

    /**
     * Retrieves all Template Findings.
     */
    async findAll(): Promise<TemplateFinding[]> {
        return this.templateFindingModel.find().exec();
    }

    /**
     * Retrieves a single Template Finding by ID.
     */
    async findOne(id: string): Promise<TemplateFinding> {
        const finding = await this.templateFindingModel.findById(id).exec();
        if (!finding) {
            throw new NotFoundException(`TemplateFinding with ID ${id} not found.`);
        }
        return finding;
    }

    /**
     * Updates an existing Template Finding.
     */
    async update(id: string, updateTemplateFindingDto: UpdateTemplateFindingDto): Promise<TemplateFinding> {
        const updatedFinding = await this.templateFindingModel
            .findByIdAndUpdate(id, updateTemplateFindingDto, { new: true })
            .exec();
        
        if (!updatedFinding) {
            throw new NotFoundException(`TemplateFinding with ID ${id} not found.`);
        }
        return updatedFinding;
    }

    /**
     * Removes a Template Finding.
     */
    async remove(id: string): Promise<any> {
        const result = await this.templateFindingModel.deleteOne({ _id: id }).exec();
        if (result.deletedCount === 0) {
            throw new NotFoundException(`TemplateFinding with ID ${id} not found.`);
        }
        return { deleted: true, id };
    }
}