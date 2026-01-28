// users.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from '../../database/schemas/user.model';
import { UsersRepository } from './users.db';
import { hashPassword } from 'src/common/helpers/bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepo: UsersRepository) {}

  async create(dto: CreateUserDto): Promise<User> {
    return this.usersRepo.create(dto);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepo.findAll();
  }

  async findEngineers(): Promise<User[]> {
    return this.usersRepo.findEngineers();
  }

  async findOne(id: string): Promise<User> {
    const user = await this.usersRepo.findByIdWithRelations(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    console.log(id);
    console.log(dto);

    const user = await this.usersRepo.updateById(id, dto);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }
  async updatePassword(
    id: string,
    newPassword: string,
  ): Promise<{ message: string }> {
    const hashedPassword = await hashPassword(newPassword);

    // 2. تحديث الحقل في قاعدة البيانات
    const user = await this.usersRepo.updateById(id, {
      password: hashedPassword,
    });

    if (!user) {
      throw new NotFoundException('المستخدم غير موجود');
    }

    return { message: 'تم تغيير كلمة المرور بنجاح' };
  }

  async remove(id: string): Promise<{ message: string }> {
    const result = await this.usersRepo.deleteById(id);
    if (!result.deletedCount) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return { message: `User with ID ${id} deleted successfully` };
  }

  async addInspectionToUser(
    userId: string,
    inspectionId: string,
  ): Promise<User> {
    const user = await this.usersRepo.addInspection(
      userId,
      inspectionId,
      'inspections',
    );

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return user;
  }

  async addInspectionToEng(
    userId: string,
    inspectionId: string,
  ): Promise<User> {
    const user = await this.usersRepo.addInspection(
      userId,
      inspectionId,
      'eng_inspections',
    );

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return user;
  }
}
