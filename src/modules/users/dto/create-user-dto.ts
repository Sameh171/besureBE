import {
  IsEmail,
  IsString,
  MinLength,
  Matches,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsBoolean,
  ValidateIf, // 👈 Import for conditional validation
  IsNumber, // 👈 Import for years_of_experience
} from 'class-validator';
import { UserRole, AvailabilityStatus } from 'src/database/schemas/user.model'; // 👈 Assuming AvailabilityStatus is exported here now
import { Match } from 'src/modules/auth/dto/match.decorator';

export class CreateUserDto {
  // --- 1. General User Fields (Required for all creation) ---

  @IsString({ message: 'Username must be a string' })
  @IsNotEmpty({ message: 'Username is required' })
  name: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  @Matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, {
    message:
      'Email must contain only English letters, numbers, and valid symbols',
  })
  email: string;

  // Note: Phone is currently required. If it should be optional, use @IsOptional().
  @IsString({ message: 'Phone number must be a string' })
  @Matches(/^[0-9]{10,15}$/, {
    message:
      'Phone number must contain only digits and be 10 to 15 characters long',
  })
  @IsNotEmpty({ message: 'Phone number is required' })
  phone: string;

  @IsString({ message: 'Password must be a string' })
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  @IsNotEmpty({ message: 'Password is required' })
  password: string;

  @IsString({ message: 'Confirm password must be a string' })
  @MinLength(6, {
    message: 'Confirm password must be at least 6 characters long',
  })
  @IsNotEmpty({ message: 'Confirm password is required' })
  @Match('password', { message: 'Passwords do not match' })
  confirmPassword: string;

  @IsEnum(UserRole, { message: 'Invalid role value' })
  @IsOptional()
  role: UserRole = UserRole.USER; // Set a default value

  @IsOptional()
  @IsBoolean()
  is_active?: boolean;

  // --- 2. Engineer Specific Fields (Conditionally Required) ---

  /**
   * Specializations (Required only if role is ENGINEER/engineer)
   */
  @ValidateIf((o) => o.role === UserRole.ENGINEER)
  @IsString({ message: 'Specializations must be a string' })
  @IsNotEmpty({ message: 'Specializations are required for engineers' })
  specializations?: string;

  /**
   * Availability Status (Required only if role is ENGINEER/engineer)
   */
  @ValidateIf((o) => o.role === UserRole.ENGINEER)
  @IsEnum(AvailabilityStatus, { message: 'Invalid availability status' })
  @IsNotEmpty({ message: 'Availability status is required for engineers' })
  availability_status?: AvailabilityStatus;

  /**
   * Years of Experience (Optional for engineers, but if provided, must be a number)
   */
  @ValidateIf((o) => o.role === UserRole.ENGINEER)
  @IsOptional()
  @IsNumber({}, { message: 'Years of experience must be a number' })
  years_of_experience?: number;

  /**
   * Certification (Optional for engineers)
   */
  @IsOptional()
  @IsString({ message: 'Certification must be a string' })
  certification?: string;
}
