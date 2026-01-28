import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { FindingService } from './finding.service';
import { CreateFindingDto } from './dto/create-finding.dto';
import { UpdateFindingDto } from './dto/update-finding.dto';
import { RolesGuard } from 'src/guards/roles.guard';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { Roles, UserRole } from 'src/common/decorators/roles.decorator';

@Controller('finding')
@UseGuards(JwtAuthGuard, RolesGuard)
export class FindingController {
  constructor(private readonly findingService: FindingService) { }

  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createFindingDto: CreateFindingDto) {
    return this.findingService.create(createFindingDto);
  }

  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.findingService.findAll();
  }

  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.findingService.findOne(id);
  }

  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFindingDto: UpdateFindingDto) {
    return this.findingService.update(id, updateFindingDto);
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.findingService.remove(id);
  }
}
