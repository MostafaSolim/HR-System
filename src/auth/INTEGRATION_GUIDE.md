# Authentication Module - Integration Guide

## Overview

This authentication module provides a complete JWT-based authentication system with role-based access control (RBAC) for NestJS applications. It includes register, login, token refresh, password change, and guard decorators for protecting routes.

## Prerequisites

**Important:** The model answer provides `UserProfileBase` (in `user-schema.ts`) which is for employee profile data. Authentication requires a **separate User schema** that you need to create.

Your subsystem must have a User schema for authentication. Create it at `src/shared/schemas/user.schema.ts` with:
- `email` (string, unique, required)
- `passwordHash` (string, required)
- `role` (SystemRole enum from employee-profile enums, required)
- `employeeId` (ObjectId reference to EmployeeProfile, required)
- `isActive` (boolean, default true)
- `lastLogin` (Date, optional)
- `passwordResetToken` (string, optional)
- `passwordResetExpires` (Date, optional)

See `USER_SCHEMA_TEMPLATE.ts` in the auth folder for a complete example.

## Quick Integration

### Step 1: Install Dependencies

```bash
npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt @types/passport-jwt @types/bcrypt
```

### Step 2: Copy Auth Module

Copy the entire `auth` folder from this branch to your subsystem's `src` directory.

### Step 3: Create User Schema for Authentication

**Important:** The model answer's `user-schema.ts` contains `UserProfileBase` (for employee profiles), but authentication needs a separate `User` schema.

1. **Create the User schema** at `src/shared/schemas/user.schema.ts`:
   - Use the template from `USER_SCHEMA_TEMPLATE.ts` in the auth folder
   - Make sure it uses `SystemRole` from your employee-profile enums
   - The schema should have: email, passwordHash, role (SystemRole), employeeId, isActive, lastLogin

2. **Update imports** (if your User schema is in a different location):

In `src/auth/auth.module.ts`:
```typescript
// Update to point to your User schema:
import { User, UserSchema } from '../shared/schemas/user.schema';
```

In `src/auth/auth.service.ts`:
```typescript
// Update to point to your User schema:
import { User, UserDocument } from '../shared/schemas/user.schema';
```

**Note:** The auth module uses `SystemRole` (not UserRole), so your User schema must use `SystemRole` from your employee-profile enums.

### Step 4: Import AuthModule

In your `app.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    AuthModule,
    // ... your other modules
  ],
})
export class AppModule {}
```

### Step 5: Configure Environment Variables

Add to your `.env` file:

```env
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
```

### Step 6: Use Guards in Your Controllers

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, RolesGuard, Roles, CurrentUser } from './auth';
import { UserRole } from './path/to/your/user.schema';

@Controller('your-module')
@UseGuards(JwtAuthGuard) // Protect all routes
export class YourController {
  @Get()
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYEE, UserRole.HR_ADMIN)
  getData(@CurrentUser() user) {
    return { message: 'Protected data', userId: user.sub };
  }
}
```

## Available Exports

Import everything from `./auth`:

```typescript
// Guards
import { JwtAuthGuard, RolesGuard } from './auth';

// Decorators
import { CurrentUser, Roles, Public } from './auth';

// DTOs
import { RegisterDto, LoginDto, ChangePasswordDto, RefreshTokenDto } from './auth';

// Interfaces
import { JwtPayload } from './auth';

// Module
import { AuthModule } from './auth';
```

## Authentication Endpoints

All endpoints are prefixed with `/api/auth` (or your API prefix):

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | No | Register new user |
| POST | `/login` | No | Login and get tokens |
| POST | `/refresh` | No | Refresh access token |
| GET | `/me` | Yes | Get current user |
| PATCH | `/change-password` | Yes | Change password |

## Using Guards

### Protect a Single Route

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth';

@Controller('example')
export class ExampleController {
  @Get()
  @UseGuards(JwtAuthGuard)
  getProtectedData() {
    return { message: 'This requires authentication' };
  }
}
```

### Protect Entire Controller

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, Public } from './auth';

@Controller('example')
@UseGuards(JwtAuthGuard) // All routes require auth
export class ExampleController {
  @Get()
  getData() {
    return { message: 'Protected' };
  }
  
  @Get('public')
  @Public() // Override to make this route public
  getPublicData() {
    return { message: 'Public' };
  }
}
```

### Role-Based Access Control

```typescript
import { Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, RolesGuard, Roles } from './auth';
import { UserRole } from './path/to/your/user.schema';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  @Post()
  @Roles(UserRole.SYSTEM_ADMIN, UserRole.HR_ADMIN)
  createAdminData() {
    return { message: 'Admin only' };
  }
  
  @Get()
  @Roles(UserRole.EMPLOYEE, UserRole.DEPARTMENT_MANAGER, UserRole.HR_ADMIN)
  getData() {
    return { message: 'Multiple roles allowed' };
  }
}
```

### Get Current User

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, CurrentUser } from './auth';
import { JwtPayload } from './auth';

@Controller('profile')
@UseGuards(JwtAuthGuard)
export class ProfileController {
  @Get()
  getProfile(@CurrentUser() user: JwtPayload) {
    return {
      userId: user.sub,
      email: user.email,
      role: user.role,
      employeeId: user.employeeId,
    };
  }
  
  // Get specific field
  @Get('id')
  getUserId(@CurrentUser('sub') userId: string) {
    return { userId };
  }
}
```

### Public Routes

```typescript
import { Controller, Get } from '@nestjs/common';
import { Public } from './auth';

@Controller('public')
export class PublicController {
  @Public()
  @Get()
  getPublicData() {
    return { message: 'No authentication required' };
  }
}
```

## Available Roles

The UserRole enum should match your model answer schema:

```typescript
enum UserRole {
  EMPLOYEE = 'EMPLOYEE',
  HR_MANAGER = 'HR_MANAGER',
  HR_ADMIN = 'HR_ADMIN',
  DEPARTMENT_MANAGER = 'DEPARTMENT_MANAGER',
  PAYROLL_SPECIALIST = 'PAYROLL_SPECIALIST',
  PAYROLL_MANAGER = 'PAYROLL_MANAGER',
  FINANCE_STAFF = 'FINANCE_STAFF',
  SYSTEM_ADMIN = 'SYSTEM_ADMIN',
  LEGAL_ADMIN = 'LEGAL_ADMIN',
}
```

## Complete Example

```typescript
import { Controller, Get, Post, UseGuards, Body } from '@nestjs/common';
import { 
  JwtAuthGuard, 
  RolesGuard, 
  Roles, 
  CurrentUser, 
  Public 
} from './auth';
import { UserRole } from './path/to/your/user.schema';
import { JwtPayload } from './auth';

@Controller('employees')
@UseGuards(JwtAuthGuard) // All routes require authentication
export class EmployeeController {
  
  // Public route (no auth)
  @Public()
  @Get('public-info')
  getPublicInfo() {
    return { message: 'Public employee info' };
  }
  
  // Any authenticated user
  @Get()
  getAllEmployees() {
    return { employees: [] };
  }
  
  // Specific roles only
  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.HR_ADMIN, UserRole.SYSTEM_ADMIN)
  createEmployee(@Body() data: any) {
    return { message: 'Employee created' };
  }
  
  // Get current user's data
  @Get('my-profile')
  getMyProfile(@CurrentUser() user: JwtPayload) {
    return {
      userId: user.sub,
      email: user.email,
      role: user.role,
    };
  }
  
  // Department managers can view their team
  @Get('team')
  @UseGuards(RolesGuard)
  @Roles(UserRole.DEPARTMENT_MANAGER, UserRole.HR_ADMIN)
  getTeam(@CurrentUser() user: JwtPayload) {
    return { 
      message: 'Team data',
      managerId: user.sub 
    };
  }
}
```

## Token Usage

### Frontend Integration

```typescript
// Login
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});
const { accessToken, refreshToken } = await response.json();

// Store tokens (use httpOnly cookies in production)
localStorage.setItem('accessToken', accessToken);
localStorage.setItem('refreshToken', refreshToken);

// Use token in requests
const data = await fetch('/api/employees', {
  headers: {
    'Authorization': `Bearer ${accessToken}`,
  },
});

// Refresh token when access token expires
const refreshResponse = await fetch('/api/auth/refresh', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ refreshToken }),
});
const { accessToken: newAccessToken } = await refreshResponse.json();
```

## Configuration

### Environment Variables

```env
# Required
JWT_SECRET=your-secret-key-min-32-characters
JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-characters

# Optional (with defaults)
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
```

### Module Configuration

The `AuthModule` automatically configures:
- JWT module with secret from environment
- Passport JWT strategy
- User model from your schema

## Security Best Practices

1. Never expose JWT secrets in code or version control
2. Use HTTPS in production
3. Store refresh tokens in httpOnly cookies (more secure)
4. Implement rate limiting on login/register endpoints
5. Validate tokens on every request (already handled)
6. Check user active status (already handled)

## Testing

### Testing Protected Routes

```typescript
import { Test } from '@nestjs/testing';
import { JwtAuthGuard } from './auth';

// Mock the guard in tests
const mockJwtAuthGuard = {
  canActivate: jest.fn(() => true),
};

// In your test setup
const module = await Test.createTestingModule({
  controllers: [YourController],
})
  .overrideGuard(JwtAuthGuard)
  .useValue(mockJwtAuthGuard)
  .compile();
```

## Support

For questions or issues:
1. Check the full documentation: `AUTH_SYSTEM_DOCUMENTATION.md`
2. Review examples in this guide
3. Check the source code in `src/auth/`

## Dependencies

The auth module requires:
- `@nestjs/jwt`
- `@nestjs/passport`
- `passport`
- `passport-jwt`
- `bcrypt`
- `@types/passport-jwt`
- `@types/bcrypt`

All are automatically installed when you install the auth module dependencies.
