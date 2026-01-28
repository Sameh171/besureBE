// update-inspection-status.dto.ts
import { IsNotEmpty, IsEnum, IsOptional, isMongoId } from 'class-validator';
import { InspectionStatus } from 'src/database/schemas/inspection.model';

export class UpdateInspectionDto {
  @IsEnum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELED'])
  @IsOptional()
  status: InspectionStatus;

  @IsOptional()
  inspector: string; // Inspector ID (ObjectId)
}
