// src/template-service/template-service.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateTemplateServiceDto } from './dto/create-template-service.dto';
import { UpdateTemplateServiceDto } from './dto/update-template-service.dto';
import {
  TemplateService,
  TemplateServiceDocument,
} from 'src/database/schemas/TemplateService.model';

@Injectable()
export class TemplateServiceService {
  constructor(
    @InjectModel(TemplateService.name)
    private templateServiceModel: Model<TemplateServiceDocument>,
  ) {}

  /**
   * Creates a new Template Service blueprint (Admin action).
   */
  async create(
    createTemplateServiceDto: CreateTemplateServiceDto,
  ): Promise<TemplateService> {
    const createdService = new this.templateServiceModel(
      createTemplateServiceDto,
    );
    return createdService.save();
  }

  /**
   * Retrieves the entire blueprint structure for a service using nested population.
   * This method is crucial for report generation.
   */
  async findOneBlueprint(id: string): Promise<TemplateService> {
    const service = await this.templateServiceModel
      .findById(id)
      .populate({
        path: 'sections', // 1. Populate the TemplateReportSections
        populate: {
          path: 'defaultFindings', // 2. Populate the TemplateFindings within each section
        },
      })
      .exec(); //

    if (!service) {
      throw new NotFoundException(`TemplateService with ID ${id} not found.`);
    }
    return service;
  }

  /**
   * Retrieves all Template Services (simple listing).
   */
  async findAll(): Promise<TemplateService[]> {
    const service = await this.templateServiceModel
      .find()
      .populate({
        path: 'sections', // 1. Populate the TemplateReportSections
        populate: {
          path: 'defaultFindings', // 2. Populate the TemplateFindings within each section
        },
      })
      .exec(); //

    if (!service) {
      throw new NotFoundException(`there is TemplateService.`);
    }
    return service;
  }

  /**
   * Updates an existing Template Service.
   */
  async update(
    id: string,
    updateTemplateServiceDto: UpdateTemplateServiceDto,
  ): Promise<TemplateService> {
    const updatedService = await this.templateServiceModel
      .findByIdAndUpdate(id, updateTemplateServiceDto, { new: true })
      .populate({
        path: 'sections', // 1. Populate the TemplateReportSections
        populate: {
          path: 'defaultFindings', // 2. Populate the TemplateFindings within each section
        },
      })
      .exec();

    if (!updatedService) {
      throw new NotFoundException(`TemplateService with ID ${id} not found.`);
    }
    return updatedService;
  }

  /**
   * Removes a Template Service.
   */
  async remove(id: string): Promise<any> {
    const result = await this.templateServiceModel
      .deleteOne({ _id: id })
      .exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`TemplateService with ID ${id} not found.`);
    }
    return { deleted: true, id };
  }
}
