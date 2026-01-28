// create-media.dto.ts
import { IsNotEmpty, IsString, IsEnum, IsUrl } from 'class-validator';
import { MediaType } from 'src/database/schemas/media.models';

export class CreateMediaDto {
  @IsUrl()
  @IsNotEmpty()
  url: string; // URL of the uploaded file (e.g., S3 link)

  @IsString()
  caption?: string;

  @IsEnum(['IMAGE', 'VIDEO'])
  @IsNotEmpty()
  type: MediaType;
}