import { IsEmail, IsString, MinLength, IsEnum, IsMongoId, IsOptional } from 'class-validator';
import {SystemRole} from "../../employee-profile/enums/employee-profile.enums";
// IMPORTANT: Import SystemRole from your employee-profile enums
// Example: import { SystemRole } from '../employee-profile/enums/employee-profile.enums';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;

  @IsEnum(SystemRole)
  role: SystemRole;

  @IsMongoId()
  employeeId: string;

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;
}

