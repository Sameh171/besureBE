// src/modules/property/property.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

// Models & Types (Ensure these imports match your file paths)


// DTOs
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { Property, PropertyDocument } from 'src/database/schemas/property.model';

@Injectable()
export class PropertyService {
  constructor(
    // Inject the Property Mongoose Model
    @InjectModel(Property.name) private propertyModel: Model<PropertyDocument>,
  ) {}

  // --------------------------------------------------------------------------
  // ## CRUD Operations
  // --------------------------------------------------------------------------

  /**
   * Creates a new property record.
   */
  async create(createPropertyDto: CreatePropertyDto, userId: string | undefined): Promise<Property> {
  const createdProperty = new this.propertyModel({
    ...createPropertyDto,
    client: userId,     // 👈 auto assign
  });
    return createdProperty.save();
  }

  /**
   * Retrieves all properties, populating related data (e.g., owner).
   */
  async findAll(): Promise<Property[]> {
    // Example of populating an owner/client reference if defined in your schema
    return (
      this.propertyModel
        .find()
        // .populate('ownerId') // Uncomment if you have an owner reference
        .exec()
    );
  }

  /**
   * Retrieves a single property by ID.
   */
  async findOne(id: string): Promise<Property> {
    // NOTE: ID parameter must be a string for Mongoose (ObjectId), not number.
    const property = await this.propertyModel
      .findById(id)
      // .populate('ownerId') // Uncomment if you have an owner reference
      .exec();

    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found.`);
    }
    return property;
  }

  /**
   * Updates an existing property record.
   */
  async update(
    id: string,
    updatePropertyDto: UpdatePropertyDto,
  ): Promise<Property> {
    // NOTE: ID parameter must be a string.
    const updatedProperty = await this.propertyModel
      .findByIdAndUpdate(
        id,
        updatePropertyDto,
        { new: true }, // Returns the updated document
      )
      .exec();

    if (!updatedProperty) {
      throw new NotFoundException(`Property with ID ${id} not found.`);
    }
    return updatedProperty;
  }

  /**
   * Removes a property record.
   */
  async remove(id: string): Promise<any> {
    // NOTE: ID parameter must be a string.
    const result = await this.propertyModel.findByIdAndDelete(id).exec();

    if (!result) {
      throw new NotFoundException(`Property with ID ${id} not found.`);
    }
    return { message: 'Property successfully removed.' };
  }
}
