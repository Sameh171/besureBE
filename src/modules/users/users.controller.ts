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
  Put,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles, UserRole } from 'src/common/decorators/roles.decorator';
import { ChangePasswordDto } from './dto/ChangePasswordDto.dto';

interface JwtPayload {
  id: string; // The user ID
  email: string; // User's email
  // ... any other fields you include in your token
}
interface RequestWithUser extends Request {
  user: JwtPayload; // Now TypeScript knows 'user' exists and its structure
}
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Roles(UserRole.ADMIN, UserRole.USER, UserRole.ENGINEER)
  @Get()
  findAll() {
    return this.usersService.findAll();
  }
  @Roles(UserRole.ADMIN)
  @Get('/engineers')
  findAllEngineers() {
    return this.usersService.findEngineers();
  }

  @Roles(UserRole.ADMIN, UserRole.USER, UserRole.ENGINEER)
  @Get('/one/:id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Roles(UserRole.ADMIN, UserRole.USER, UserRole.ENGINEER)
  @Get('me')
  async getMe(@Req() req: RequestWithUser) {
    // 👈 Use @Req() to get the request object
    // The JwtAuthGuard and JwtStrategy placed the validated payload here: req.user
    // 1. Get the user payload (e.g., { id: '...', email: '...' })
    const userPayload = req.user as any;

    // 2. Extract the ID and call the service
    return this.usersService.findOne(userPayload.userId);
  }

  @Roles(UserRole.ADMIN, UserRole.ENGINEER, UserRole.USER)
  @Patch('me')
  update(@Req() req: any, @Body() updateUserDto: UpdateUserDto) {
    const userId = req.user.userId;
    return this.usersService.update(userId, updateUserDto);
  }
  @Put('me/password')
  async changePassword(
    @Req() req: any,
    @Body() changePasswordDto: ChangePasswordDto,
  ) {
    const userId = req.user.userId; // استخراج المعرف من التوكن
    return this.usersService.updatePassword(userId, changePasswordDto.password);
  }
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
