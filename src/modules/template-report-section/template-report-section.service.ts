// src/template-report-section/template-report-section.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateTemplateReportSectionDto } from './dto/create-template-report-section.dto';
import { UpdateTemplateReportSectionDto } from './dto/update-template-report-section.dto';
import {
  TemplateReportSection,
  TemplateReportSectionDocument,
} from 'src/database/schemas/TemplateReportSection.model';

@Injectable()
export class TemplateReportSectionService {
  constructor(
    @InjectModel(TemplateReportSection.name)
    private templateReportSectionModel: Model<TemplateReportSectionDocument>,
  ) {}

  /**
   * Creates a new Template Report Section.
   */
  async create(
    createTemplateReportSectionDto: CreateTemplateReportSectionDto,
  ): Promise<TemplateReportSection> {
    const createdSection = new this.templateReportSectionModel(
      createTemplateReportSectionDto,
    );
    return createdSection.save();
  }

  /**
   * Retrieves all Template Sections, populating their direct children (Findings).
   */
  async findAllWithFindings(): Promise<TemplateReportSection[]> {
    return this.templateReportSectionModel
      .find()
      .populate('defaultFindings')
      .exec();
  }

  /**
   * Retrieves a single Template Section by ID, populating its findings.
   */
  async findOne(id: string): Promise<TemplateReportSection> {
    const section = await this.templateReportSectionModel
      .findById(id)
      .populate('defaultFindings')
      .exec();

    if (!section) {
      throw new NotFoundException(
        `TemplateReportSection with ID ${id} not found.`,
      );
    }
    return section;
  }

  /**
   * Updates an existing Template Report Section.
   */
  async update(
    id: string,
    updateTemplateReportSectionDto: UpdateTemplateReportSectionDto,
  ): Promise<TemplateReportSection> {
    const updatedSection = await this.templateReportSectionModel
      .findByIdAndUpdate(id, updateTemplateReportSectionDto, { new: true })
      .populate('defaultFindings')
      .exec();

    if (!updatedSection) {
      throw new NotFoundException(
        `TemplateReportSection with ID ${id} not found.`,
      );
    }
    return updatedSection;
  }

  /**
   * Removes a Template Report Section.
   */
  async remove(id: string): Promise<any> {
    const result = await this.templateReportSectionModel
      .deleteOne({ _id: id })
      .exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(
        `TemplateReportSection with ID ${id} not found.`,
      );
    }
    return { deleted: true, id };
  }
}
