import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { PropertyService } from './property.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { Request } from 'express';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles, UserRole } from 'src/common/decorators/roles.decorator';

@Controller('property')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PropertyController {
  constructor(private readonly propertyService: PropertyService) {}

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Post()
  create(@Req() req: Request, @Body() dto: CreatePropertyDto) {
    const userId = req?.user?.userId; // works!
    return this.propertyService.create(dto, userId);
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Get()
  findAll() {
    return this.propertyService.findAll();
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.propertyService.findOne(id);
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePropertyDto: UpdatePropertyDto,
  ) {
    return this.propertyService.update(id, updatePropertyDto);
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.propertyService.remove(id);
  }
}
