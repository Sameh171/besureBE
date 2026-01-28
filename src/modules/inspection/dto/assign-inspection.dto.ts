// في ملف مثل src/modules/inspection/dto/assign-inspector.dto.ts

import { IsDateString, IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { InspectionStatus } from 'src/database/schemas/inspection.model'; // تأكد من المسار الصحيح

export class AssignInspectorDto {
  @IsMongoId({ message: 'inspectorId يجب أن يكون معرّف MongoId صالحًا.' })
  inspectorId: string;

  @IsOptional()
  @IsString({ message: 'الحالة يجب أن تكون سلسلة نصية.' })
  status?: InspectionStatus; // استخدم نوع حالة الفحص

  @IsOptional()
  @IsString({ message: 'الملاحظات يجب أن تكون سلسلة نصية.' })
  notes?: string;

}
