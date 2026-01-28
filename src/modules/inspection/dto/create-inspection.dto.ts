// book-inspection.dto.ts
import { IsNotEmpty, IsMongoId, IsDateString, IsString, IsNumber, ValidateNested, IsOptional, IsEmail, IsPhoneNumber } from 'class-validator';
import { Type } from 'class-transformer';
import { CreatePropertyDto } from '../../property/dto/create-property.dto'; 

export class CreateInspectionDto {
    // 1. Client Information (Used to populate Inspection Schema fields)
    // 💡 ملاحظة: يُفضل أخذ الـ client ID من الـ Request (JWT) وليس من الـ Body
    @IsString()
    @IsNotEmpty()
    customer_name: string;
    
    @IsEmail()
    @IsNotEmpty()
    customer_email: string;
    
    @IsString() // قد تحتاج إلى تحديث لـ IsPhoneNumber إذا كان هناك تنسيق دولي
    @IsNotEmpty()
    customer_phone: string;

    // 2. Property Details (Nested DTO to create the Property)
    // 💡 نستخدم ValidateNested و Type للتحقق من الـ DTO الداخلي
    @Type(() => CreatePropertyDto)
    @ValidateNested()
    property_details: CreatePropertyDto; // يجب أن يكون مطابقاً للهيكل المرسل من الواجهة الأمامية

    // 3. Inspection Details
    @IsString()
    @IsNotEmpty()
    @IsMongoId()
    service: string; // Service ID (required for price calculation)

    @IsDateString()
    @IsNotEmpty()
    inspection_date: string; // التاريخ (yyyy-MM-dd)

    @IsString()
    @IsNotEmpty()
    timeSlot: string; // الفترة الزمنية (e.g., "09:00 - 11:00")

    @IsNumber()
    @IsNotEmpty()
    service_price: number; // السعر المحسوب من الواجهة الأمامية (يجب التحقق منه في الـ Backend)
    
    @IsString()
    @IsOptional()
    notes?: string;
    
    // حالة الدفع، Status، وما إلى ذلك يمكن تعيينها كـ Default في الخدمة
}