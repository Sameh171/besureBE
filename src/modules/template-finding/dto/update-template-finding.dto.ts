import { PartialType } from '@nestjs/mapped-types';
import { CreateTemplateFindingDto } from './create-template-finding.dto';

export class UpdateTemplateFindingDto extends PartialType(CreateTemplateFindingDto) {}
