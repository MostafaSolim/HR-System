import {
    ConflictException,
    Injectable,
    NotFoundException, OnModuleInit,
    UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterRequestDto } from './dto/RegisterRequestDto';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {AuthUser, AuthUserDocument, EXAMPLE_AUTH_USERS} from './models/auth-user.schema';
import {SystemRole} from "../employee-profile/enums/employee-profile.enums";

type SignInResponse = {
    access_token: string;
    payload: { userid: Types.ObjectId; role: string };
};

@Injectable()
export class AuthService implements OnModuleInit {
    constructor(
        @InjectModel(AuthUser.name)
        private readonly authUserModel: Model<AuthUserDocument>,
        private readonly jwtService: JwtService,
    ) {}
    

    // Seems vibe-coded... kinda is, but also, kinda partly my idea... trust
    async onModuleInit() {
        const seedEnv = process.env.SEED_EXAMPLE_USERS?.toLowerCase();

        if (seedEnv === 'false') {
            console.log('[Auth] Seeder disabled via SEED_EXAMPLE_USERS=false');
            return;
        }

        if (process.env.NODE_ENV === 'production' && seedEnv !== 'true') {
            console.log('[Auth] Production environment: seeding skipped. Set SEED_EXAMPLE_USERS=true to force.');
            return;
        }

        try {
            await this.seedExampleUsers();
        } catch (err) {
            console.error('[Auth] Seeder failed', err);
        }
    }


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

    private async seedExampleUsers() {
        for (const u of EXAMPLE_AUTH_USERS) {
            const email = (u.email || '').toLowerCase();
            if (!email) continue;
            const exists = await this.authUserModel.findOne({ email });
            if (exists) continue;
            const hashed = await bcrypt.hash(u.password, 10);
            await this.authUserModel.create({
                name: u.name ?? '',
                email,
                password: hashed,
                role: u.role,
            });
        }
        console.warn('[Auth] Example users ensured in DB.');
    }

    async getAllUsers(): Promise<AuthUser[]> {
        return this.authUserModel.find().select('-password').exec();
    }

    async getUserType(role: string) {
        return await this.authUserModel.find({ role }).exec();
    }




}
