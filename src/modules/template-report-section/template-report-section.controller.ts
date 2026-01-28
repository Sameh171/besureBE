import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { TemplateReportSectionService } from './template-report-section.service';
import { CreateTemplateReportSectionDto } from './dto/create-template-report-section.dto';
import { UpdateTemplateReportSectionDto } from './dto/update-template-report-section.dto';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles, UserRole } from 'src/common/decorators/roles.decorator';

@Controller('template-report-section')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TemplateReportSectionController {
  constructor(
    private readonly templateReportSectionService: TemplateReportSectionService,
  ) {}

  @Roles(UserRole.ADMIN)
  @Post()
  create(
    @Body() createTemplateReportSectionDto: CreateTemplateReportSectionDto,
  ) {
    return this.templateReportSectionService.create(
      createTemplateReportSectionDto,
    );
  }

  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.templateReportSectionService.findAllWithFindings();
  }

  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.templateReportSectionService.findOne(id);
  }

  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateTemplateReportSectionDto: UpdateTemplateReportSectionDto,
  ) {
    return this.templateReportSectionService.update(
      id,
      updateTemplateReportSectionDto,
    );
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.templateReportSectionService.remove(id);
  }
}
