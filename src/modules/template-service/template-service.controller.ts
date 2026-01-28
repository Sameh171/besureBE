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
import { TemplateServiceService } from './template-service.service';
import { CreateTemplateServiceDto } from './dto/create-template-service.dto';
import { UpdateTemplateServiceDto } from './dto/update-template-service.dto';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles, UserRole } from 'src/common/decorators/roles.decorator';

@Controller('template-service')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TemplateServiceController {
  constructor(
    private readonly templateServiceService: TemplateServiceService,
  ) {}

  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createTemplateServiceDto: CreateTemplateServiceDto) {
    return this.templateServiceService.create(createTemplateServiceDto);
  }

  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.templateServiceService.findAll();
  }

  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.templateServiceService.findOneBlueprint(id);
  }

  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateTemplateServiceDto: UpdateTemplateServiceDto,
  ) {
    return this.templateServiceService.update(id, updateTemplateServiceDto);
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.templateServiceService.remove(id);
  }
}
