import {
  IsString,
  IsEmail,
  MinLength,
  IsOptional,
  IsEnum,
  IsDateString,
} from 'class-validator';
import {
  Gender,
  MaritalStatus,
  EmployeeStatus,
  CandidateStatus,
} from '../../employee-profile/enums/employee-profile.enums';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export type UserType = 'employee' | 'candidate';

export class RegisterDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'Mostafa' })
  @IsString()
  firstName: string;

  @ApiPropertyOptional({ example: 'Ihab' })
  @IsOptional()
  @IsString()
  middleName?: string;

  @ApiProperty({ example: 'Soliman' })
  @IsString()
  lastName: string;

  @ApiProperty({ example: '29801011234567' })
  @IsString()
  nationalId: string;

  @ApiPropertyOptional({ enum: Gender, example: 'MALE' })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @ApiPropertyOptional({ enum: MaritalStatus, example: 'SINGLE' })
  @IsOptional()
  @IsEnum(MaritalStatus)
  maritalStatus?: MaritalStatus;

  @ApiPropertyOptional({ example: '1999-05-03' })
  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @ApiPropertyOptional({ example: '01012345678' })
  @IsOptional()
  @IsString()
  mobilePhone?: string;

  // User type - determines if registering as Employee or Candidate
  @ApiPropertyOptional({enum: ['employee', 'candidate'],type: String,description: 'Register as employee or candidate',})
  @IsOptional()
  @IsEnum(['employee', 'candidate'])
  userType?: UserType;

  // Employee-specific fields
  @ApiPropertyOptional({ example: 'EMP-00123' })
  @IsOptional()
  @IsString()
  employeeNumber?: string; // If provided, will be used; otherwise auto-generated

  @ApiPropertyOptional({ example: '2024-01-15' })
  @IsOptional()
  @IsDateString()
  dateOfHire?: string; // Required for employees

  @ApiPropertyOptional({ example: 'employee@company.com' })
  @IsOptional()
  @IsString()
  workEmail?: string; // For employees

  @ApiPropertyOptional({ enum: EmployeeStatus })
  @IsOptional()
  @IsEnum(EmployeeStatus)
  status?: EmployeeStatus; // For employees

  // Candidate-specific fields
  @ApiPropertyOptional({ example: 'CAND-00456' })
  @IsOptional()
  @IsString()
  candidateNumber?: string; // If provided, will be used; otherwise auto-generated

  @ApiPropertyOptional({ example: '2024-01-10' })
  @IsOptional()
  @IsDateString()
  applicationDate?: string; // For candidates

  @ApiProperty({ enum: CandidateStatus })
  @IsOptional()
  @IsEnum(CandidateStatus)
  candidateStatus?: CandidateStatus; // For candidates
}