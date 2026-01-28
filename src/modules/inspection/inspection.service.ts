// src/modules/inspection/inspection.service.ts (COMPLETE AND CORRECTED)

import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Document, Schema, ObjectId } from 'mongoose';

// DTOs
import { CreateInspectionDto } from './dto/create-inspection.dto';
import { UpdateInspectionDto } from './dto/update-inspection.dto';
import { CreateReportDto } from '../reports/dto/create-report.dto';

// External Services
import { ReportsService } from '../reports/reports.service';
import {
  Inspection,
  InspectionDocument,
  InspectionStatus,
  InspectionSchema,
} from 'src/database/schemas/inspection.model';
import { ReportDocument } from 'src/database/schemas/reports.model';
import { UsersService } from '../users/users.service';
import { ServicesService } from '../services/services.service';
import { UserRole } from 'src/common/decorators/roles.decorator';
import { AssignInspectorDto } from './dto/assign-inspection.dto';

const REQUIRED_ROLE: UserRole = UserRole.ENGINEER;

@Injectable()
export class InspectionService {
  constructor(
    // Inject the Inspection Mongoose Model
    @InjectModel(Inspection.name)
    private inspectionModel: Model<InspectionDocument>,
    // Inject the ReportsService to trigger report creation
    private readonly reportsService: ReportsService,
    private readonly usersService: UsersService,
    private readonly servicesService: ServicesService,
  ) {}

  // --------------------------------------------------------------------------
  // ## 1. CORE LOGIC: Create Inspection and Initial Report
  // --------------------------------------------------------------------------

  /**
     * Initiates a new inspection and creates the associated report skeleton 
     * by cloning the specified template structure. 

[Image of the Report Generation Data Flow Diagram]

     */
  async create(
    createInspectionDto: CreateInspectionDto,
    userId: string | undefined,
  ): Promise<Inspection> {
    // هنا: createInspectionDto.service هو معرف الخدمة
    // 1. ✨ جلب بيانات الخدمة للحصول على templateId
    const serviceId = createInspectionDto.service;
    const service =
      await this.servicesService.findOneWithOutPopulate(serviceId); // يجب أن تنفذ findOne في ServicesService

    // 🛑 التحقق من وجود القالب المرفق بالخدمة
    if (!service.templateId) {
      throw new NotFoundException(
        `Service ID ${serviceId} does not have an associated Template ID to create a report structure.`,
      );
    }
    const templateId = service.templateId.toString(); // templateId الآن جاهز

    // 1. Create the Inspection Document
    const initialInspectionData = {
      ...createInspectionDto,
      client: userId,
      status: InspectionStatus.SCHEDULED,
      dateCreated: new Date(),
    };

    const inspection = new this.inspectionModel(initialInspectionData);
    await inspection.save();

    // 2. Prepare DTO for Report Creation
    const reportCreationDto: CreateReportDto = {
      // FIX 1: Assert inspection._id is not unknown and call toString()
      // This tells TS the Mongoose Document ID exists after save.
      inspectionId: (inspection._id as any).toString(),

      // Access the service/template ID and convert to string
      templateId: templateId,

      overallSummary: 'Report skeleton created from template.',
      // FIX 2: Change 'null' to 'undefined' or omit it completely,
      // as DTO fields that allow omission should be undefined, not null.
      overallRating: undefined,
    };

    // 3. Trigger Report Creation (ReportsService handles template cloning)
    const report = await this.reportsService.create(reportCreationDto);

    // 4. Link the generated Report ID back to the Inspection
    inspection.report = (report as unknown as any)
      ._id as Schema.Types.ObjectId;
    await inspection.save();
    if (userId) {
      // CRITICAL FIX: Assert inspection._id as ObjectId here as well
      const inspectionId = (inspection._id as any).toString(); // <-- CORRECTED
      // This method will be implemented in UsersService (next step)

      await this.usersService.addInspectionToUser(userId, inspectionId);
    }
    return inspection;
  }

  // --------------------------------------------------------------------------
  // ## 2. STANDARD CRUD Operations
  // --------------------------------------------------------------------------

  async findAll(): Promise<Inspection[]> {
    // Populate inspector and property references
    return this.inspectionModel
      .find()
      .populate('client')
      .populate('property_details')
      .populate('inspector')
      .populate('report')
      .populate('service')
      .exec();
  }
  async findAssignedInspections(): Promise<Inspection[]> {
    // شرط الاستعلام (Query):
    // ابحث عن المستندات التي فيها حقل 'inspector' موجود وقيمته ليست فارغة
    return this.inspectionModel
      .find({
        inspector: { $exists: true, $ne: null },
      })
      .populate('client')
      .populate('property_details')
      .populate('inspector') // جلب بيانات المفتش المعين
      .populate('report')
      .populate('service')
      .exec();
  }

  async findUnassignedInspections(): Promise<Inspection[]> {
    // شرط الاستعلام (Query):
    // ابحث عن المستندات التي فيها حقل 'inspector' إما مفقود أو قيمته فارغة (null).
    return this.inspectionModel
      .find({
        $or: [{ inspector: { $exists: false } }, { inspector: null }],
      })
      .populate('client')
      .populate('property_details')
      .populate('service')
      .exec();
  }
  async findOne(id: string): Promise<Inspection> {
    const inspection = await this.inspectionModel
      .findById(id)
      .populate('client')
      .populate('property_details')
      .populate('inspector')
      .populate('report')
      .populate('service')
      .exec();

    if (!inspection) {
      throw new NotFoundException(`Inspection with ID ${id} not found.`);
    }
    return inspection;
  }

  /**
   * Handles general updates to the inspection record.
   */
  async update(
    id: string,
    updateInspectionDto: UpdateInspectionDto,
  ): Promise<Inspection> {
    const updatedInspection = await this.inspectionModel
      .findByIdAndUpdate(id, updateInspectionDto, { new: true })
      .populate('client')
      .populate('property_details')
      .populate('inspector')
      .populate('report')
      .populate('service')
      .exec();

    if (!updatedInspection) {
      throw new NotFoundException(`Inspection with ID ${id} not found.`);
    }
    return updatedInspection;
  }

  async remove(id: string): Promise<any> {
    const result = await this.inspectionModel.findByIdAndDelete(id).exec();

    if (!result) {
      throw new NotFoundException(`Inspection with ID ${id} not found.`);
    }
    return { message: 'Inspection successfully removed.' };
  }

  // --------------------------------------------------------------------------
  // ## 3. HELPER LOGIC (Status Management)
  // --------------------------------------------------------------------------

  /**
   * Helper method called by ReportsService after a report is finalized
   * to update the inspection status.
   */
  async updateStatus(
    id: string,
    status: InspectionStatus,
  ): Promise<Inspection> {
    const inspection = await this.inspectionModel.findById(id).exec();

    if (!inspection) {
      throw new NotFoundException(`Inspection with ID ${id} not found.`);
    }

    inspection.status = status;
    return inspection.save();
  }

  async assignInspector(
    inspectionId: string,
    assignData: AssignInspectorDto,
  ): Promise<Inspection> {
    const { inspectorId, status, notes } = assignData; // 1. ✨ التحقق من وجود المستخدم ودوره (المهندس)
    console.log(assignData);

    const user = await this.usersService.findOne(inspectorId);

    if (!user) {
      throw new NotFoundException(`User with ID ${inspectorId} not found.`);
    } // 🛑 التحقق من الدور (Role Check)

    if (user.role !== REQUIRED_ROLE) {
      throw new ForbiddenException(
        `User ID ${inspectorId} is not authorized to be an inspector. Required role: ${REQUIRED_ROLE}.`,
      );
    } // ---------------------------------------------------------------------
    // 2. إعداد بيانات التحديث
    const updateFields: any = {
      // الحقل الإلزامي: تعيين المفتش
      inspector: inspectorId,

      assigned_at: new Date(),
    }; // إضافة الحقول الاختيارية إذا كانت موجودة

    if (status) {
      updateFields.status = status;
    }
    if (notes !== undefined) {
      updateFields.notes = notes;
    } // ---------------------------------------------------------------------
    // 3. تنفيذ التحديث على مستند الفحص في قاعدة البيانات
    const updatedInspection = await this.inspectionModel
      .findByIdAndUpdate(inspectionId, updateFields, { new: true })
      .exec();

    if (!updatedInspection) {
      throw new NotFoundException(
        `Inspection with ID ${inspectionId} not found.`,
      );
    } // 4. تحديث سجل المستخدم لربط الفحص الجديد

    await this.usersService.addInspectionToEng(inspectorId, inspectionId); // 5. إرجاع الفحص المحدث

    return this.findOne(inspectionId);
  }
}
