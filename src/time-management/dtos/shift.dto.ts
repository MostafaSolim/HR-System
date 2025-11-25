import { PunchPolicy } from '../models/enums';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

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