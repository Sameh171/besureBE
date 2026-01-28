import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { TemplateFindingService } from './template-finding.service';
import { CreateTemplateFindingDto } from './dto/create-template-finding.dto';
import { UpdateTemplateFindingDto } from './dto/update-template-finding.dto';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles, UserRole } from 'src/common/decorators/roles.decorator';

@Controller('template-finding')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TemplateFindingController {
  constructor(private readonly templateFindingService: TemplateFindingService) {}

  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createTemplateFindingDto: CreateTemplateFindingDto) {
    return this.templateFindingService.create(createTemplateFindingDto);
  }

  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.templateFindingService.findAll();
  }

  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.templateFindingService.findOne(id);
  }

  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTemplateFindingDto: UpdateTemplateFindingDto) {
    return this.templateFindingService.update(id, updateTemplateFindingDto);
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.templateFindingService.remove(id);
  }
}
