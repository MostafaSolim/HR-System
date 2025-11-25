import { PunchPolicy, ShiftAssignmentStatus } from '../models/enums';
import {
  IsBoolean,
  isDate,
  IsDateString,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsDate,
  isEnum,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Types } from 'mongoose';

export class CreateShiftDto {
  @ApiProperty({ description: 'Shift name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Shift type (ObjectId)' })
  @IsMongoId()
  shiftType: string;

  @ApiProperty({ description: 'Start time (HH:mm)' })
  @IsString()
  @IsNotEmpty()
  startTime: string;

  @ApiProperty({ description: 'End time (HH:mm)' })
  @IsString()
  @IsNotEmpty()
  endTime: string;

  @ApiPropertyOptional({ enum: PunchPolicy })
  @IsEnum(PunchPolicy)
  @IsOptional()
  punchPolicy?: PunchPolicy;

  @ApiPropertyOptional({ description: 'Grace minutes allowed for check-in' })
  @IsNumber()
  @IsOptional()
  graceInMinutes?: number;

  @ApiPropertyOptional({ description: 'Grace minutes allowed for check-out' })
  @IsNumber()
  @IsOptional()
  graceOutMinutes?: number;

  @ApiPropertyOptional({ description: 'If true, overtime requires approval' })
  @IsBoolean()
  @IsOptional()
  requiresApprovalForOvertime?: boolean;

  @ApiPropertyOptional({ description: 'Whether shift is active' })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}

export class UpdateShiftDto {
  @ApiProperty({ description: 'Shift name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Shift type (ObjectId)' })
  @IsMongoId()
  shiftType: string;

  @ApiProperty({ description: 'Start time (HH:mm)' })
  @IsString()
  @IsNotEmpty()
  startTime: string;

  @ApiProperty({ description: 'End time (HH:mm)' })
  @IsString()
  @IsNotEmpty()
  endTime: string;

  @ApiPropertyOptional({ enum: PunchPolicy })
  @IsEnum(PunchPolicy)
  @IsOptional()
  punchPolicy?: PunchPolicy;

  @ApiPropertyOptional({ description: 'Grace minutes allowed for check-in' })
  @IsNumber()
  @IsOptional()
  graceInMinutes?: number;

  @ApiPropertyOptional({ description: 'Grace minutes allowed for check-out' })
  @IsNumber()
  @IsOptional()
  graceOutMinutes?: number;

  @ApiPropertyOptional({ description: 'If true, overtime requires approval' })
  @IsBoolean()
  @IsOptional()
  requiresApprovalForOvertime?: boolean;

  @ApiPropertyOptional({ description: 'Whether shift is active' })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
export class UpdateShiftAssignmentDto {
  @ApiPropertyOptional({ description: 'Employee ID' })
  @IsMongoId()
  @IsOptional()
  employeeId?: string;

  @ApiPropertyOptional({ description: 'Department ID' })
  @IsMongoId()
  @IsOptional()
  departmentId?: string;

  @ApiPropertyOptional({ description: 'Position ID' })
  @IsMongoId()
  @IsOptional()
  positionId?: string;

  @ApiPropertyOptional({ description: 'Shift ID' })
  @IsMongoId()
  @IsOptional()
  shiftId?: string;

  @ApiPropertyOptional({ description: 'Shift ID' })
  @IsMongoId()
  @IsOptional()
  ruleId?: string;

  @ApiProperty()
  @IsDate()
  startDate: Date;

  @ApiProperty()
  @IsDate()
  @IsOptional()
  endDate?: Date;

  @ApiProperty()
  @IsEnum(ShiftAssignmentStatus)
  @IsOptional()
  status: ShiftAssignmentStatus;
}