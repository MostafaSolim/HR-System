/**
 * Authentication Module - Exportable Package
 * 
 * This module provides JWT-based authentication and role-based access control
 * that can be integrated into any NestJS application.
 * 
 * @module AuthModule
 */

// Guards
export { JwtAuthGuard } from './guards/jwt-auth.guard';
export { RolesGuard } from './guards/roles.guard';

// Decorators
export { CurrentUser } from './decorators/current-user.decorator';
export { Roles } from './decorators/roles.decorator';
export { Public } from './decorators/public.decorator';

// DTOs
export { RegisterDto } from './dto/register.dto';
export { LoginDto } from './dto/login.dto';
export { ChangePasswordDto } from './dto/change-password.dto';
export { RefreshTokenDto } from './dto/refresh-token.dto';

// Interfaces
export type { JwtPayload } from './interfaces/jwt-payload.interface';

// Module
export { AuthModule } from './auth.module';

// Service (for advanced use cases)
export { AuthService } from './auth.service';

// Strategy (for advanced use cases)
export { JwtStrategy } from './strategies/jwt.strategy';

