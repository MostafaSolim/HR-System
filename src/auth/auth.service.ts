import {
    ConflictException,
    Injectable,
    NotFoundException,
    UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterRequestDto } from './dto/RegisterRequestDto';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AuthUser, AuthUserDocument } from './models/auth-user.schema';

type SignInResponse = {
    access_token: string;
    payload: { userid: Types.ObjectId; role: string };
};

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(AuthUser.name)
        private readonly authUserModel: Model<AuthUserDocument>,
        private readonly jwtService: JwtService,
    ) {}

    async register(user: RegisterRequestDto): Promise<string> {
        const existingUser = await this.authUserModel.findOne({ email: user.email });
        if (existingUser) {
            throw new ConflictException('email already exists');
        }

        const hashedPassword = await bcrypt.hash(user.password, 10);

        await this.authUserModel.create({
            ...user,
            password: hashedPassword,
            role: user.role ?? 'Employee',
        });

        return 'registered successfully';
    }

    async signIn(email: string, password: string): Promise<SignInResponse> {
        const user = await this.authUserModel.findOne({ email });
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = { userid: user._id, role: user.role };

        // 🔥 FIXED: Token now lasts 7 days, same as cookie
        const token = await this.jwtService.signAsync(payload, {
            expiresIn: '7d',
            secret: process.env.JWT_SECRET,
        });

        return {
            access_token: token,
            payload,
        };
    }

    async ensureAdminUser(options?: {
        email?: string;
        password?: string;
        role?: string;
    }) {
        const email = options?.email ?? 'hradmin@example.com';
        const password = options?.password ?? 'ChangeMe123!';
        const role = options?.role ?? 'HR_ADMIN';

        const existing = await this.authUserModel.findOne({ email });
        if (existing) {
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await this.authUserModel.create({
            email,
            password: hashedPassword,
            name: 'Default HR Admin',
            role,
        });

        console.warn(
            `[Auth] Seeded default admin user (${email}) with role ${role}. Please change the password immediately.`,
        );
    }
}
