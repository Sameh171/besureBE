// create-property.dto.ts
import { IsNotEmpty, IsString, IsInt, IsEnum, Min, IsPositive } from 'class-validator';
import { PropertyType } from 'src/database/schemas/property.model';


export class CreatePropertyDto {
    @IsString()
    @IsNotEmpty()
    address: string;

    @IsString()
    @IsNotEmpty()
    city: string;

    @IsString()
    @IsNotEmpty()
    zipCode: string;

    @IsInt()
    @Min(1800)
    @IsNotEmpty()
    yearBuilt: number;

    @IsEnum(['HOUSE', 'CONDO', 'COMMERCIAL'])
    @IsNotEmpty()
    type: PropertyType;
    
    // 💡 NEW FIELD: مساحة العقار
    @IsInt()
    @IsPositive()
    @IsNotEmpty()
    size: number; // مساحة العقار (في DTO أرسلته سابقاً كـ string/number، هنا هو number)
}