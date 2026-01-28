import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ReportSectionService } from './report-section.service';
import { CreateReportSectionDto } from './dto/create-report-section.dto';
import { UpdateReportSectionDto } from './dto/update-report-section.dto';
import { RolesGuard } from 'src/guards/roles.guard';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { Roles, UserRole } from 'src/common/decorators/roles.decorator';

@Controller('report-section')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReportSectionController {
  constructor(private readonly reportSectionService: ReportSectionService) {}
  
  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createReportSectionDto: CreateReportSectionDto) {
    return this.reportSectionService.create(createReportSectionDto);
  }

  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.reportSectionService.findAll();
  }

  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reportSectionService.findOne(id);
  }

  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReportSectionDto: UpdateReportSectionDto) {
    return this.reportSectionService.update(id, updateReportSectionDto);
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reportSectionService.remove(id);
  }
}
