import { Injectable, UnauthorizedException, ConflictException, NotFoundException, BadRequestException } from "@nestjs/common";
import { AuthDB } from "./repository/auth.db";
import { LoginUserDto } from "./dto/login-user.dto";
import { CreateUserDto } from "../users/dto/create-user-dto";
import { hashPassword, comparePassword } from "../../common/helpers/bcrypt";
import { OAuth2Client } from "google-auth-library";
import { v4 as uuidv4 } from "uuid";
import { generateTokens, verifyToken } from "../../common/helpers/Token";

@Injectable()
export class AuthService {
    private googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

    constructor(private _authDB: AuthDB) { }

    // ========================
    // Signup
    // ========================
    async signup(createUserDto: CreateUserDto): Promise<any> {
        const existingUser = await this._authDB.findOneUser({ email: createUserDto.email });
        if (existingUser) throw new ConflictException("Email already exists");

        if (createUserDto.password !== createUserDto.confirmPassword) {
            throw new BadRequestException("Password and Confirm Password must match");
        }

        const hashedPassword = await hashPassword(createUserDto.password);

        const createdUser = await this._authDB.createUser({
            ...createUserDto,
            password: hashedPassword,
        });

        const { password, ...userWithoutPassword } = createdUser.toObject();

        return {
            status: "success",
            message: "User signed up successfully",
            data: { user: userWithoutPassword },
        };
    }

    // ========================
    // Login
    // ========================
    async login(loginUserDto: LoginUserDto): Promise<any> {
        const user = await this._authDB.findOneUser({ email: loginUserDto.email });
        if (!user) throw new UnauthorizedException("Invalid credentials");

        const isPasswordValid = await comparePassword(loginUserDto.password, user.password || "");
        if (!isPasswordValid) throw new UnauthorizedException("Invalid credentials");

        const tokens = generateTokens(String(user._id), user.email, user.role);

        const { password, ...userWithoutPassword } = user.toObject();

        return {
            status: "success",
            message: "Login successful",
            data: { user: userWithoutPassword, tokens },
        };
    }

    // ========================
    // Google Login
    // ========================
    async googleLogin(googleToken: string): Promise<any> {
        const ticket = await this.googleClient.verifyIdToken({
            idToken: googleToken,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        if (!payload) throw new UnauthorizedException("Invalid Google token");

        let user = await this._authDB.findOneUser({ email: payload.email });
        if (!user) {
            user = await this._authDB.createUser({
                email: payload.email,
                name: payload.name,
                password: null,
            });
        }

        const { password, ...userWithoutPassword } = user.toObject();

        return { message: "Google login successful", user: userWithoutPassword };
    }

    // ========================
    // Forgot Password
    // ========================
    async forgotPassword(email: string): Promise<any> {
        const user = await this._authDB.findOneUser({ email });
        if (!user) throw new NotFoundException("User not found");

        const resetToken = uuidv4();
        const resetTokenExpiry = Date.now() + 3600000; // 1 hour

        await this._authDB.updateUser({ _id: user._id }, {
            resetPasswordToken: resetToken,
            resetPasswordExpires: resetTokenExpiry,
        });

        // Optionally: send email here with the resetToken

        return { message: "Reset password link sent" };
    }

    // ========================
    // Reset Password
    // ========================
    async resetPassword(token: string, newPassword: string): Promise<any> {
        const user = await this._authDB.findOneUser({ resetPasswordToken: token });
        if (!user) throw new BadRequestException("Invalid or expired token");

        if (!user.resetPasswordExpires || user.resetPasswordExpires < Date.now()) {
            throw new BadRequestException("Token expired");
        }
        const hashedPassword = await hashPassword(newPassword);
        await this._authDB.updateUser({ _id: user._id }, {
            password: hashedPassword,
            resetPasswordToken: null,
            resetPasswordExpires: null,
        });

        return { message: "Password reset successful" };
    }

    // ========================
    // Refresh Token
    // ========================
    async refreshToken(refreshToken: string): Promise<any> {
        const payload = verifyToken(refreshToken);
        if (!payload) throw new UnauthorizedException("Invalid refresh token");

        const tokens = generateTokens(payload.userId, payload.email, payload.role);
        return { message: "Token refreshed", ...tokens };
    }

    // ========================
    // Logout
    // ========================
    async logout(refreshToken: string): Promise<any> {
        // Optional: remove token from storage if stored in DB/Redis
        return { message: "Logged out successfully", refreshToken };
    }
}
