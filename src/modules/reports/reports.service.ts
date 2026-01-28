// src/modules/reports/reports.service.ts (FINAL WORKING CODE)

import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, ObjectId } from 'mongoose';

// Base Models (Ensure these paths are correct for your project)
import { ReportSection } from 'src/database/schemas/report-section.model';
import { Finding } from 'src/database/schemas/finding.model';

// DTOs
import { UpdateReportDto } from './dto/update-report.dto';
import { CreateReportDto } from './dto/create-report.dto';

// External Services and Populated Types
import { TemplateServiceService } from '../template-service/template-service.service';
import { ReportSectionService } from '../report-section/report-section.service';
import { Report, ReportDocument } from 'src/database/schemas/reports.model';
import { PopulatedTemplateService } from 'src/database/schemas/template.model';
import { MediaDto, UpdateFindingDto } from '../finding/dto/update-finding.dto';
import { MediaType } from 'src/database/schemas/media.models';
import * as fs from 'fs';
import { join } from 'path';
import { promisify } from 'util';
const unlinkAsync = promisify(fs.unlink);

// Helper function to build the $set object dynamically (similar to previous solution)
@Injectable()
export class ReportsService {
  constructor(
    // Inject the Report Mongoose Model
    @InjectModel(Report.name) private reportModel: Model<ReportDocument>,
    // Services required for core logic
    private readonly templateServiceService: TemplateServiceService,
    private readonly reportSectionService: ReportSectionService,
  ) {}
  // --- Helper to build dynamic $set object ---
  private buildUpdateSet(dto: Partial<UpdateFindingDto>) {
    const updateSet: { [key: string]: any } = {};

    if (dto.title !== undefined)
      updateSet['sections.$[section].findings.$[finding].title'] = dto.title;
    if (dto.detailedDescription !== undefined)
      updateSet['sections.$[section].findings.$[finding].detailedDescription'] =
        dto.detailedDescription;
    if (dto.severity !== undefined)
      updateSet['sections.$[section].findings.$[finding].severity'] =
        dto.severity;
    if (dto.recommendation !== undefined)
      updateSet['sections.$[section].findings.$[finding].recommendation'] =
        dto.recommendation;
    // Fix: Path was missing 'findings'
    if (dto.media !== undefined && dto.media.length > 0)
      updateSet['sections.$[section].findings.$[finding].media'] = dto.media;

    console.log(dto.media);

    return updateSet;
  }
  // --- 1. CORE LOGIC: Generate Report Skeleton (Cloning the Template) ---

  /**
   * Creates the initial Report document by cloning the template blueprint.
   */
  async create(createReportDto: CreateReportDto): Promise<Report> {
    const inspectionId = createReportDto.inspectionId;
    const serviceTemplateId = createReportDto.templateId;

    // 1. Fetch the complete blueprint structure (deeply populated)
    const blueprint =
      await this.templateServiceService.findOneBlueprint(serviceTemplateId);

    // CRITICAL FIX: Assert the complex populated type to satisfy the compiler (TS2740 fix)
    const populatedBlueprint = blueprint as PopulatedTemplateService;

    if (!populatedBlueprint || !populatedBlueprint.sections) {
      throw new InternalServerErrorException(
        'Could not load service blueprint sections for report generation.',
      );
    }

    // 2. Instantiate (Clone) the Report Sections and Findings
    const reportSections: ReportSection[] = [];

    // FINAL TS2488 FIX: Use Array.isArray() to narrow the type and guarantee iterability
    if (!Array.isArray(populatedBlueprint.sections)) {
      throw new InternalServerErrorException(
        'Report sections were not correctly populated (Expected array).',
      );
    }

    for (const templateSection of populatedBlueprint.sections) {
      // Apply nested type guard for defaultFindings array
      if (
        !templateSection.defaultFindings ||
        !Array.isArray(templateSection.defaultFindings)
      )
        continue;

      // Instantiate the Findings (nested loop)
      const findings: Finding[] = templateSection.defaultFindings.map(
        (templateFinding) =>
          ({
            title: templateFinding.title,
            detailedDescription: templateFinding.detailedDescription,
            severity: templateFinding.defaultSeverity,
            recommendation: templateFinding.defaultRecommendation,
            media: [],
            templateRef: templateFinding._id,
          }) as any,
      );

      // Instantiate the Report Section
      reportSections.push({
        title: templateSection.title,
        inspectorNotes: '',
        findings: findings,
        sortOrder: templateSection.sortOrder,
        templateRef: templateSection._id,
      } as any);
    }

    // 3. Create the final Report document
    const initialReportData = {
      inspection: inspectionId,
      dateGenerated: new Date(),
      overallSummary: createReportDto.overallSummary || 'Report in progress.',
      overallRating: createReportDto.overallRating || null,
    };

    const createdReport = new this.reportModel(initialReportData);
    createdReport.sections = reportSections as any;
    return createdReport.save();
  }

  // --- 2. ENGINEER SUBMISSION LOGIC (Update) ---
  // 1. FILE UPLOAD LOGIC
  // Inside ReportsService
  async uploadFindingImage(
    reportId: string,
    findingId: string,
    files: Array<Express.Multer.File>,
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException('No files uploaded');
    }

    // 1. Create new Media Objects
    const newMediaDtos: MediaDto[] = files.map((file) => ({
      url: `/uploads/${file.filename}`,
      caption: file.originalname,
      type: MediaType.IMAGE,
    }));

    // --- CRITICAL FIX: Fetch and combine in one transactional step ---

    // Find the Report and pull the existing media array
    const report = await this.reportModel.findById(reportId).exec();
    if (!report)
      throw new NotFoundException(`Report with ID ${reportId} not found.`);

    let existingMedia: MediaDto[] = [];
    let findingFound = false;

    // A. Locate the finding and its existing media
    for (const section of report.sections) {
      const finding = section.findings.find(
        (f: any) => f._id.toString() === findingId,
      );
      if (finding) {
        // Use .toObject() for clean, safe data manipulation
        const findingObj = (finding as any).toObject
          ? (finding as any).toObject()
          : finding;
        existingMedia = findingObj.media || [];
        findingFound = true;
        break;
      }
    }

    if (!findingFound) {
      throw new NotFoundException(
        `Finding with ID ${findingId} not found in Report ${reportId}.`,
      );
    }

    // B. Combine existing media with new uploads
    const finalMedia = [...existingMedia, ...newMediaDtos];

    // C. Update ONLY the media field atomically using the dedicated service method
    try {
      // Use the PARTIAL DTO here
      await this.updateEmbeddedFinding(
        reportId,
        findingId,
        { media: finalMedia }, // Pass the full, merged array
      );
    } catch (error) {
      throw new BadRequestException(
        'Failed to update finding media in database.',
      );
    }

    // Return the newly uploaded URLs for frontend confirmation
    return {
      message: 'Files uploaded successfully',
      urls: newMediaDtos,
    };
  }

  // 2. EMBEDDED UPDATE LOGIC
  async updateEmbeddedFinding(
    reportId: string,
    findingId: string,
    updateFindingDto: Partial<UpdateFindingDto>,
  ): Promise<Finding> {
    const updateSet = this.buildUpdateSet(updateFindingDto);

    if (Object.keys(updateSet).length === 0) {
      // If nothing to update, just return the existing finding (or throw error)
      // For now, let's just proceed to fetch and return.
    }

    const updateResult: any = await this.reportModel
      .findOneAndUpdate(
        { _id: reportId },
        { $set: updateSet },
        {
          arrayFilters: [
            { 'section.findings': { $elemMatch: { _id: findingId } } },
            { 'finding._id': findingId },
          ],
          new: true,
        },
      )
      .exec();

    if (!updateResult) {
      throw new NotFoundException(`Report or Finding not found during update.`);
    }

    // Extract and return the specific finding
    for (const section of updateResult.sections) {
      const updatedFinding = section.findings.find(
        (f: any) => f._id.toString() === findingId,
      );

      if (updatedFinding) return updatedFinding;
    }

    throw new InternalServerErrorException(
      'Finding updated but not found in response.',
    );
  }
  /**
   * Updates an existing Report Section within the Report document.
   * Updates only fields specific to the section (e.g., inspectorNotes).
   */
  async updateEmbeddedSection(
    reportId: string,
    sectionId: string,
    updateSectionDto: any, // Use UpdateSectionDto here
  ): Promise<ReportSection> {
    const updateResult = await this.reportModel
      .findOneAndUpdate(
        { _id: reportId },
        {
          // Use $set with the positional operator $[]
          $set: {
            'sections.$[section].title': updateSectionDto.title, // e.g., if title changes
            'sections.$[section].inspectorNotes':
              updateSectionDto.inspectorNotes,
            // Add all section-level fields here
          },
        },
        {
          // CRITICAL: Define the variable used in the $set path
          arrayFilters: [
            // Find the section by its ID
            { 'section._id': sectionId },
          ],
          new: true, // Return the updated document
        },
      )
      .exec();

    if (!updateResult) {
      throw new NotFoundException(
        `Report with ID ${reportId} or Section with ID ${sectionId} not found.`,
      );
    }

    type ReportSectionWithId = Omit<ReportSection, '_id'> & { _id: ObjectId };

    // ... (after the findOneAndUpdate call)

    if (!updateResult) {
      throw new NotFoundException(
        `Report with ID ${reportId} or Section with ID ${sectionId} not found.`,
      );
    }

    // Use the find method to locate the updated section
    const updatedSection = updateResult.sections.find((s) => {
      // CRITICAL FIX: Assert the element 's' to our specialized local type.
      const section = s as any;

      // Now TypeScript recognizes section._id as an ObjectId, allowing .toString()
      return section._id.toString() === sectionId;
    });

    // Now check if the result of the find operation is valid
    if (!updatedSection) {
      throw new InternalServerErrorException(
        'Section updated but could not be located in the response.',
      );
    }

    if (!updatedSection) {
      throw new InternalServerErrorException(
        'Section updated but could not be located in the response.',
      );
    }

    return updatedSection;
  }
  /**
   * Handles the final submission or update of the report data by the engineer.
   */
  async update(
    reportId: string,
    updateReportDto: UpdateReportDto,
  ): Promise<Report> {
    // NOTE: reportId must be a string
    const report = await this.reportModel.findById(reportId).exec();

    if (!report) {
      throw new NotFoundException(`Report with ID ${reportId} not found.`);
    }

    // Delegate validation/transformation of embedded arrays (sections/findings)
    const validatedSections =
      this.reportSectionService.validateAndTransformSections(
        updateReportDto.sections,
      );

    // Apply top-level updates.
    report.overallSummary = updateReportDto.overallSummary;
    report.overallRating = updateReportDto.overallRating;

    // Overwrite embedded sections array
    report.sections = validatedSections as any;

    const updatedReport = await report.save();
    return updatedReport;
  }

  // --- 3. STANDARD READ & DELETE OPERATIONS ---

  async findAll(): Promise<Report[]> {
    return this.reportModel
      .find()
      .populate({
        path: 'inspection',
        populate: {
          path: 'inspector',
        },
      })
      .exec();
  }

  async findOne(id: string): Promise<Report> {
    // Parameter 'id' must be a string (Mongoose ID)
    const report = await this.reportModel
      .findById(id)
      .populate({
        path: 'inspection',
        populate: [
          {
            path: 'inspector',
          },
          {
            path: 'service',
          },
          {
            path: 'report',
          },
          {
            path: 'client',
          },
        ],
      })
      .exec();

    if (!report) throw new NotFoundException(`Report with id ${id} not found`);
    return report;
  }

  async deleteFindingImage(
    reportId: string,
    findingId: string,
    filename: string,
  ) {
    // 1. Fetch the report to find the existing media array
    const report = await this.reportModel.findById(reportId).exec();
    if (!report) throw new NotFoundException(`Report ${reportId} not found`);

    let targetFinding: any = null;
    let sectionId: string = '';

    // 2. Locate the finding and the specific media item
    for (const section of report.sections) {
      const finding = section.findings.find(
        (f: any) => f._id.toString() === findingId,
      );
      if (finding) {
        targetFinding = finding;
        sectionId = (section as any)._id.toString();
        break;
      }
    }

    if (!targetFinding) {
      throw new NotFoundException(`Finding ${findingId} not found in report.`);
    }

    // 3. Filter the media array (remove the object that matches the filename)
    // We check if the URL contains the filename
    const initialCount = targetFinding.media.length;
    const updatedMedia = targetFinding.media.filter(
      (m: MediaDto) => !m.url.includes(filename),
    );

    if (updatedMedia.length === initialCount) {
      throw new NotFoundException(
        `Image ${filename} not found in this finding.`,
      );
    }

    // 4. Update the database using your existing updateEmbeddedFinding logic
    // This ensures consistency across your service
    await this.updateEmbeddedFinding(reportId, findingId, {
      media: updatedMedia,
    });

    // 5. Delete the physical file from the disk
    // Adjust the path based on your 'uploads' folder location relative to this file
    const filePath = join(process.cwd(), 'uploads', filename);

    try {
      if (fs.existsSync(filePath)) {
        await unlinkAsync(filePath);
      }
    } catch (err) {
      // Log error but don't fail the response since DB is already updated
      console.error(`File deletion failed for: ${filePath}`, err);
    }

    return {
      success: true,
      message: 'Image deleted successfully',
    };
  }
  async remove(id: string): Promise<any> {
    // Parameter 'id' must be a string (Mongoose ID)
    const deletedReport = await this.reportModel.findByIdAndDelete(id).exec();
    if (!deletedReport)
      throw new NotFoundException(`Report with id ${id} not found`);
    return { message: 'Report deleted successfully' };
  }
}
