// src/finding/finding.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFindingDto } from './dto/create-finding.dto';
import { UpdateFindingDto } from './dto/update-finding.dto';
// NOTE: We do not inject the Mongoose Model here because 'Finding' is an embedded sub-document.

@Injectable()
export class FindingService {
    // We are not injecting a Mongoose Model here because 'Finding' is an embedded sub-document.
    // All database persistence must be handled by the parent model's service (ReportsService).

    /**
     * Creates a new Finding DTO/Object.
     * This is typically used by the ReportsService to build the array of findings for a section.
     */
    create(createFindingDto: CreateFindingDto): CreateFindingDto {
        // In a real application, this is where you might add business logic, 
        // such as normalizing image URLs or validating specific findings against regulations.
        return createFindingDto; 
    }

    /**
     * Retrieves all findings. 
     * NOTE: This would require querying all Report documents, which is inefficient. 
     * Best practice is to query findings only via their parent Report/ReportSection.
     */
    findAll() {
        // Implementation omitted: Generally avoid querying embedded documents globally.
        return 'Not implemented: Findings are embedded. Query via the ReportsService.';
    }

    /**
     * Retrieves a single finding.
     * NOTE: This would require a complex query across all reports.
     */
    findOne(id: string) {
        // Implementation omitted: You would need the parent Report ID to find a specific finding ID.
        return `Not implemented: Finding with ID ${id} must be queried via its parent Report.`;
    }

    /**
     * Updates an existing finding.
     * NOTE: This update must happen by modifying and saving the parent Report document.
     */
    update(id: string, updateFindingDto: UpdateFindingDto) {
        // Implementation omitted: Updates should be handled by the ReportsService.update method.
        return `Not implemented: Update Finding with ID ${id} should be done through the ReportsService update method.`;
    }

    /**
     * Removes a finding.
     * NOTE: Removal must happen by removing the item from the ReportSection array and saving the parent Report.
     */
    remove(id: string) {
        // Implementation omitted: Removal should be handled by the ReportsService update method.
        return `Not implemented: Removal of Finding with ID ${id} should be done through the ReportsService update method.`;
    }

    // --- UTILITY METHOD EXAMPLE ---

    /**
     * Utility method to validate if a finding is compliant based on its severity.
     */
    validateFindingCompliance(finding: CreateFindingDto | UpdateFindingDto): boolean {
        // if (finding.severity === 'SAFETY_HAZARD') {
        //     // Business logic: Safety hazards require at least two media items.
        //     return finding.media.length >= 2; 
        // }
        return true;
    }
}