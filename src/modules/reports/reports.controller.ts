import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
  BadRequestException,
  ValidationPipe,
  SetMetadata,
} from '@nestjs/common';
import { ReportsService } from './reports.service';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { UpdateFindingDto } from '../finding/dto/update-finding.dto';
import { UpdateReportSectionDto } from '../report-section/dto/update-report-section.dto';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles, UserRole } from 'src/common/decorators/roles.decorator';
import { FilesInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage, Multer } from 'multer';

// Helper to rename files to avoid conflicts
const editFileName = (req, file, callback) => {
  // Use current timestamp instead of original name
  const timestamp = Date.now();

  // Keep your random string logic
  const randomName = Array(4)
    .fill(null)
    .map(() => Math.round(Math.random() * 16).toString(16))
    .join('');

  // Result will look like: 1715682931234-a1b2
  callback(null, `${timestamp}-${randomName}`);
};
// تعريف الـ Decorator (عادة يوضع في ملف منفصل ولكن سأضعه هنا للتبسيط)
export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

@Controller('reports')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Roles(UserRole.ADMIN, UserRole.ENGINEER)
  @Post()
  create(@Body() createReportDto: CreateReportDto) {
    return this.reportsService.create(createReportDto);
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER)
  @Get()
  findAll() {
    return this.reportsService.findAll();
  }

  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reportsService.findOne(id);
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReportDto: UpdateReportDto) {
    return this.reportsService.update(id, updateReportDto);
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER)
  @Patch(':reportId/sections/:sectionId')
  async updateSection(
    @Param('reportId') reportId: string,
    @Param('sectionId') sectionId: string,
    @Body() updateSectionDto: UpdateReportSectionDto,
  ) {
    try {
      console.log(updateSectionDto);

      return await this.reportsService.updateEmbeddedSection(
        reportId,
        sectionId,
        updateSectionDto,
      );
    } catch (error) {
      // Forward NotFoundException thrown by the service
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException(
        `Section ${sectionId} not found in Report ${reportId}.`,
      );
    }
  }

  // 1. UPLOAD IMAGE ENDPOINT (POST)
  @Post(':reportId/upload_findings/:findingId')
  @UseInterceptors(
    FilesInterceptor('media', 10, {
      storage: diskStorage({
        destination: './uploads',
        filename: editFileName,
      }),
      fileFilter: (req, file, callback) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
          return callback(
            new BadRequestException('Only image files are allowed!'),
            false,
          );
        }
        callback(null, true);
      },
    }),
  )
  async uploadImages(
    @Param('reportId') reportId: string,
    @Param('findingId') findingId: string,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    return this.reportsService.uploadFindingImage(reportId, findingId, files);
  }

  @Patch(':reportId/findings/:findingId')
  async updateFinding(
    @Param('reportId') reportId: string,
    @Param('findingId') findingId: string,
    @Body() rawBody: any,
  ) {
    let dto: UpdateFindingDto;

    try {
      if (rawBody.media && typeof rawBody.media === 'string') {
        rawBody.media = JSON.parse(rawBody.media);
      }

      const validationPipe = new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      });

      dto = await validationPipe.transform(rawBody, {
        type: 'body',
        metatype: UpdateFindingDto,
      });
    } catch (error) {
      throw new BadRequestException('Invalid data format: ' + error.message);
    }

    try {
      return await this.reportsService.updateEmbeddedFinding(
        reportId,
        findingId,
        dto,
      );
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new BadRequestException(error.message);
    }
  }
  @Roles(UserRole.ADMIN, UserRole.ENGINEER)
  @Delete(':reportId/findings/:findingId/media/:filename')
  async deleteFindingImage(
    @Param('reportId') reportId: string,
    @Param('findingId') findingId: string,
    @Param('filename') filename: string,
  ) {
    return this.reportsService.deleteFindingImage(
      reportId,
      findingId,
      filename,
    );
  }
  @Roles(UserRole.ADMIN, UserRole.ENGINEER)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reportsService.remove(id);
  }
}
