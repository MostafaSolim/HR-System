# Authentication System Documentation

## Overview

The authentication system provides secure JWT-based authentication and role-based access control (RBAC) for the HR System. It integrates seamlessly with the existing Employee Profile and Organization Structure modules.

## Architecture

### Module Structure
```
src/auth/
├── auth.module.ts          # Main auth module
├── auth.controller.ts      # Auth endpoints
├── auth.service.ts         # Business logic
├── strategies/
│   └── jwt.strategy.ts     # JWT passport strategy
├── guards/
│   ├── jwt-auth.guard.ts   # JWT authentication guard
│   └── roles.guard.ts      # Role-based access guard
├── decorators/
│   ├── current-user.decorator.ts  # Get current user from request
│   ├── roles.decorator.ts         # Role requirement decorator
│   └── public.decorator.ts        # Mark routes as public
├── dto/
│   ├── register.dto.ts
│   ├── login.dto.ts
│   ├── change-password.dto.ts
│   └── refresh-token.dto.ts
└── interfaces/
    └── jwt-payload.interface.ts
```

## Features

### 1. User Registration
- **Endpoint**: `POST /auth/register`
- **Public**: Yes
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "role": "EMPLOYEE",
    "employeeId": "507f1f77bcf86cd799439011"
  }
  ```
- **Validations**:
  - Email must be valid and unique
  - Password minimum 8 characters
  - Employee must exist
  - Employee cannot have multiple accounts

### 2. User Login
- **Endpoint**: `POST /auth/login`
- **Public**: Yes
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Login successful",
    "data": {
      "user": { ... },
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
  }
  ```

### 3. Token Refresh
- **Endpoint**: `POST /auth/refresh`
- **Public**: Yes (but requires valid refresh token)
- **Body**:
  ```json
  {
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### 4. Get Current User
- **Endpoint**: `GET /auth/me`
- **Protected**: Yes (requires JWT)
- **Headers**: `Authorization: Bearer <accessToken>`

### 5. Change Password
- **Endpoint**: `PATCH /auth/change-password`
- **Protected**: Yes (requires JWT)
- **Body**:
  ```json
  {
    "currentPassword": "oldpassword123",
    "newPassword": "newpassword123"
  }
  ```

## Security Features

### Password Hashing
- Uses **bcrypt** with 10 salt rounds
- Passwords are never stored in plain text
- Passwords are never returned in API responses

### JWT Tokens
- **Access Token**: 
  - Expires in 15 minutes
  - Contains: userId, email, role, employeeId
  - Used for API authentication
  
- **Refresh Token**:
  - Expires in 7 days
  - Used to obtain new access tokens
  - Stored securely on client side

### Token Validation
- JWT strategy validates tokens on each request
- Checks if user exists and is active
- Validates token signature and expiration

## Role-Based Access Control (RBAC)

### Available Roles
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

### Using Guards and Decorators

#### Protect a Route
```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('example')
@UseGuards(JwtAuthGuard)  // Requires authentication
export class ExampleController {
  @Get()
  getData() {
    return { message: 'Protected data' };
  }
}
```

#### Require Specific Roles
```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../shared/schemas/user.schema';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  @Get()
  @Roles(UserRole.SYSTEM_ADMIN, UserRole.HR_ADMIN)
  getAdminData() {
    return { message: 'Admin only data' };
  }
}
```

#### Get Current User
```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';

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
}
```

#### Mark Route as Public
```typescript
import { Controller, Get } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator';

@Controller('public')
export class PublicController {
  @Public()  // Bypasses authentication
  @Get()
  getPublicData() {
    return { message: 'Public data' };
  }
}
```

## Environment Variables

Add these to your `.env` file:

```env
# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production

# MongoDB (already configured)
MONGODB_URI=mongodb://localhost:27017/hr_system
MONGODB_DB_NAME=hr_system
```

## Integration with Existing Modules

### Example: Protecting Organization Structure Routes

```typescript
import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { UserRole } from '../../shared/schemas/user.schema';

@Controller('organization-structure/departments')
@UseGuards(JwtAuthGuard)  // All routes require authentication
export class DepartmentController {
  @Get()
  // All authenticated users can list departments
  findAll() { ... }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.HR_ADMIN, UserRole.SYSTEM_ADMIN)
  // Only HR_ADMIN and SYSTEM_ADMIN can create departments
  create() { ... }
}
```

## Testing

### Register a User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "role": "EMPLOYEE",
    "employeeId": "507f1f77bcf86cd799439011"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Access Protected Route
```bash
curl -X GET http://localhost:3000/auth/me \
  -H "Authorization: Bearer <accessToken>"
```

## Next Steps

1. **Apply Guards to Existing Controllers**: Update Organization Structure and Performance controllers to use authentication
2. **Add Password Reset**: Implement forgot password and reset password functionality
3. **Token Blacklisting**: Add Redis or in-memory cache for token blacklisting on logout
4. **Rate Limiting**: Add rate limiting to login/register endpoints
5. **2FA**: Consider adding two-factor authentication for sensitive roles

## Security Best Practices

1. **Never commit secrets**: Use environment variables for JWT secrets
2. **Use HTTPS**: Always use HTTPS in production
3. **Token Storage**: Store refresh tokens in httpOnly cookies (more secure than localStorage)
4. **Password Policy**: Enforce strong password requirements
5. **Account Lockout**: Implement account lockout after failed login attempts
6. **Audit Logging**: Log all authentication events for security auditing

