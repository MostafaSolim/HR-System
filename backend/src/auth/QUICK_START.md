# Authentication System - Quick Start Guide

## What's Included

A complete JWT-based authentication system with:
- User registration
- User login with JWT tokens
- Token refresh mechanism
- Password hashing (bcrypt)
- Role-based access control (RBAC)
- JWT guards and decorators
- Change password functionality
- Current user decorator

## Quick Setup

### 1. Environment Variables

Create or update `.env` file:

```env
# JWT Secrets (CHANGE THESE IN PRODUCTION!)
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production-min-32-chars

# MongoDB
MONGODB_URI=mongodb://localhost:27017/hr_system
MONGODB_DB_NAME=hr_system

# Server
PORT=3001
API_PREFIX=api
```

### 2. Update User Schema Import

Before using the auth module, update the User schema import in:
- `src/auth/auth.module.ts`
- `src/auth/auth.service.ts`

Change the import to point to your model answer User schema:

```typescript
// Change from:
import { User, UserSchema } from '../shared/schemas/user.schema';

// To:
import { User, UserSchema } from '../path/to/your/user.schema';
```

### 3. Test the Authentication

#### Register a User
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123",
    "role": "SYSTEM_ADMIN",
    "employeeId": "507f1f77bcf86cd799439011"
  }'
```

Note: You need a valid `employeeId` from your EmployeeProfile collection.

#### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

Response:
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

#### Use Access Token
```bash
curl -X GET http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer <accessToken>"
```

## How to Use in Your Controllers

### Example 1: Protect Entire Controller
```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth';

@Controller('example')
@UseGuards(JwtAuthGuard)  // All routes require authentication
export class ExampleController {
  @Get()
  getData() {
    return { message: 'Protected data' };
  }
}
```

### Example 2: Require Specific Roles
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
}
```

### Example 3: Get Current User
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
    };
  }
}
```

### Example 4: Public Route
```typescript
import { Controller, Get } from '@nestjs/common';
import { Public } from './auth';

@Controller('public')
export class PublicController {
  @Public()  // No authentication required
  @Get()
  getPublicData() {
    return { message: 'Public data' };
  }
}
```

## Available Roles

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

## API Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login and get tokens |
| POST | `/api/auth/refresh` | No | Refresh access token |
| GET | `/api/auth/me` | Yes | Get current user |
| PATCH | `/api/auth/change-password` | Yes | Change password |

## Next Steps

1. Apply Guards: Update your existing controllers to use `@UseGuards(JwtAuthGuard)`
2. Add Role Guards: Use `@Roles()` decorator for role-based access
3. Test Integration: Test authentication with your frontend
4. Production Setup: Change JWT secrets in production environment

## Important Notes

- JWT Secrets: Must be at least 32 characters long in production
- Token Expiry: Access tokens expire in 15 minutes, refresh tokens in 7 days
- Password Policy: Minimum 8 characters (can be enhanced)
- Employee Link: Users must be linked to an existing EmployeeProfile
- User Schema: You must use the User schema from model answer schemas

## Related Files

- Full documentation: `AUTH_SYSTEM_DOCUMENTATION.md`
- Integration guide: `INTEGRATION_GUIDE.md`
- Auth module: `src/auth/auth.module.ts`
- Auth service: `src/auth/auth.service.ts`
- Auth controller: `src/auth/auth.controller.ts`
