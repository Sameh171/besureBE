import { PartialType } from '@nestjs/mapped-types';
import { CreateTemplateServiceDto } from './create-template-service.dto';

export class UpdateTemplateServiceDto extends PartialType(CreateTemplateServiceDto) {}
