// src/report-section/report-section.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateReportSectionDto } from './dto/create-report-section.dto';
import { UpdateReportSectionDto } from './dto/update-report-section.dto';
import { ReportSection } from 'src/database/schemas/report-section.model'; // Assuming correct path
import { FindingService } from '../finding/finding.service';
// Inject the FindingService for nested logic

@Injectable()
export class ReportSectionService {
    constructor(
        private readonly findingService: FindingService, // To handle nested Finding logic
    ) {}

    /**
     * Used internally by ReportsService to clone a template section into a new ReportSection object.
     */
    create(createReportSectionDto: CreateReportSectionDto): ReportSection {
        // NOTE: This assumes CreateReportSectionDto is structured exactly like the ReportSection model
        // (including nested findings). You might use this to prepare an ad-hoc section.
        return createReportSectionDto as any;
    }

    /**
     * Logic to validate and transform an array of sections before a final report submission.
     * This is the main utility method for the ReportsService.
     */
    validateAndTransformSections(sections: UpdateReportSectionDto[]): UpdateReportSectionDto[] {
        // Example logic: Ensure all nested findings are compliant before saving the report.
        for (const section of sections) {
            if (section.findings) {
                for (const finding of section.findings) {
                    // Use the FindingService for granular validation
                    const isValid = this.findingService.validateFindingCompliance(finding);
                    if (!isValid) {
                        throw new Error(`Finding ${finding._id} in section ${section.title} is not compliant.`);
                    }
                }
            }
        }
        // If all logic passes, return the clean, validated array
        return sections;
    }

    // --- Database-Related Methods (Not Implemented) ---

    // NOTE: These methods are omitted because ReportSections are embedded.
    // They must be accessed via the parent Report document.

    findAll() {
        return 'Not implemented: ReportSections are embedded. Query via the ReportsService.';
    }

    findOne(id: string) {
        return `Not implemented: ReportSection with ID ${id} must be queried via its parent Report.`;
    }

    update(id: string, updateReportSectionDto: UpdateReportSectionDto) {
        return `Not implemented: Update ReportSection with ID ${id} must be done through the ReportsService update method.`;
    }

    remove(id: string) {
        return `Not implemented: Removal of ReportSection with ID ${id} must be done through the ReportsService update method.`;
    }
}