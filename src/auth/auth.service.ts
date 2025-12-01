import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import {User, UserDocument} from "./USER_SCHEMA_TEMPLATE";

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  /**
   * Register a new user
   */
  async register(registerDto: RegisterDto): Promise<{ user: User; accessToken: string; refreshToken: string }> {
    // Check if user already exists
    const existingUser = await this.userModel.findOne({ email: registerDto.email.toLowerCase() }).exec();
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Check if employee already has a user account
    const existingEmployeeUser = await this.userModel.findOne({ employeeId: registerDto.employeeId }).exec();
    if (existingEmployeeUser) {
      throw new ConflictException('Employee already has a user account');
    }

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(registerDto.password, saltRounds);

    // Create user
    const user = new this.userModel({
      email: registerDto.email.toLowerCase(),
      passwordHash,
      role: registerDto.role,
      employeeId: registerDto.employeeId,
      isActive: true,
    });

    await user.save();

    // Generate tokens
    const tokens = await this.generateTokens(user);

    const userObj = user.toObject();
    delete (userObj as any).passwordHash;
    return {
      user: userObj,
      ...tokens,
    };
  }

  /**
   * Login user
   */
  async login(loginDto: LoginDto): Promise<{ user: User; accessToken: string; refreshToken: string }> {
    // Find user by email
    const user = await this.userModel
      .findOne({ email: loginDto.email.toLowerCase() })
      .populate('employeeId', 'employeeNumber firstName lastName workEmail')
      .exec();

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check if user is active
    if (!user.isActive) {
      throw new UnauthorizedException('Account is inactive');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate tokens
    const tokens = await this.generateTokens(user);

    const userObj = user.toObject();
    delete (userObj as any).passwordHash;
    return {
      user: userObj,
      ...tokens,
    };
  }

  /**
   * Validate user (used by JWT strategy)
   */
  async validateUser(userId: string): Promise<UserDocument | null> {
    const user = await this.userModel.findById(userId).exec();
    return user && user.isActive ? user : null;
  }

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string): Promise<{ accessToken: string }> {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET') || 'your-refresh-secret-key-change-in-production',
      });

      const user = await this.userModel.findById(payload.sub).exec();
      if (!user || !user.isActive) {
        throw new UnauthorizedException('User not found or inactive');
      }

      const accessToken = await this.generateAccessToken(user);
      return { accessToken };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  /**
   * Change user password
   */
  async changePassword(userId: string, changePasswordDto: ChangePasswordDto): Promise<{ message: string }> {
    const user = await this.userModel.findById(userId).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(changePasswordDto.currentPassword, user.passwordHash);
    if (!isPasswordValid) {
      throw new BadRequestException('Current password is incorrect');
    }

    // Hash new password
    const saltRounds = 10;
    user.passwordHash = await bcrypt.hash(changePasswordDto.newPassword, saltRounds);
    await user.save();

    return { message: 'Password changed successfully' };
  }

  /**
   * Generate access and refresh tokens
   */
  private async generateTokens(user: UserDocument): Promise<{ accessToken: string; refreshToken: string }> {
    const payload: JwtPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
      employeeId: user.employeeId.toString(),
    };

    const accessToken = await this.generateAccessToken(user);
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_REFRESH_SECRET') || 'your-refresh-secret-key-change-in-production',
      expiresIn: '7d',
    });

    return { accessToken, refreshToken };
  }

  /**
   * Generate access token only
   */
  private async generateAccessToken(user: UserDocument): Promise<string> {
    const payload: JwtPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
      employeeId: user.employeeId.toString(),
    };

    return this.jwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_SECRET') || 'your-secret-key-change-in-production',
      expiresIn: '15m',
    });
  }
}

