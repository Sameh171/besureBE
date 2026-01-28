import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './auth.service';
import { AuthDB } from './repository/auth.db';
import { User, UserSchema } from 'src/database/schemas/user.model';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    ],
    controllers: [AuthController],
    providers: [
        AuthService,
        AuthDB
    ],
    exports: [AuthDB, AuthService],
})
export class AuthModule { }
