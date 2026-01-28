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
import { InspectionService } from './inspection.service';
import { CreateInspectionDto } from './dto/create-inspection.dto';
import { UpdateInspectionDto } from './dto/update-inspection.dto';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { Request } from 'express';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles, UserRole } from 'src/common/decorators/roles.decorator';
import { AssignInspectorDto } from './dto/assign-inspection.dto';
import { InspectionStatus } from 'src/database/schemas/inspection.model';

@Controller('inspection')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InspectionController {
  constructor(private readonly inspectionService: InspectionService) {}

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Post()
  create(
    @Req() req: Request,
    @Body() createInspectionDto: CreateInspectionDto,
  ) {
    return this.inspectionService.create(
      createInspectionDto,
      req?.user?.userId,
    );
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Get()
  findAll() {
    return this.inspectionService.findAll();
  }
  @Roles(UserRole.ADMIN)
  @Get('unassigned')
  findAllUnassignedInspections() {
    return this.inspectionService.findUnassignedInspections();
  }
  @Roles(UserRole.ADMIN)
  @Get('assigned')
  findAssignedInspections() {
    return this.inspectionService.findAssignedInspections();
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.inspectionService.findOne(id);
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateInspectionDto: UpdateInspectionDto,
  ) {
    return this.inspectionService.update(id, updateInspectionDto);
  }
  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Patch('start_inspection/:id')
  startInspection(
    @Param('id') id: string,
    @Body() updateInspectionDto: UpdateInspectionDto,
  ) {
    return this.inspectionService.updateStatus(
      id,
      InspectionStatus.IN_PROGRESS,
    );
  }
  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Patch('finish_inspection/:id')
  finishInspection(
    @Param('id') id: string,
    @Body() updateInspectionDto: UpdateInspectionDto,
  ) {
    return this.inspectionService.updateStatus(id, InspectionStatus.COMPLETED);
  }
  @Roles(UserRole.ADMIN)
  @Patch(':id/assign-inspector')
  assign(
    @Param('id') id: string,
    @Body() updateInspectionDto: AssignInspectorDto,
  ) {
    return this.inspectionService.assignInspector(id, updateInspectionDto);
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.inspectionService.remove(id);
  }
}
