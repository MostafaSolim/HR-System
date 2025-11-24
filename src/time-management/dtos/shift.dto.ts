import { PunchPolicy } from '../models/enums';
import { IsBoolean, IsDateString, IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateShiftDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsMongoId()
  shiftType: string;

  @IsString()
  @IsNotEmpty()
  startTime: string;     // HH:mm format

  @IsString()
  @IsNotEmpty()
  endTime: string;       // HH:mm format

  @IsEnum(PunchPolicy)
  @IsOptional()
  punchPolicy?: PunchPolicy;

  @IsNumber()
  @IsOptional()
  graceInMinutes?: number;

  @IsNumber()
  @IsOptional()
  graceOutMinutes?: number;

  @IsBoolean()
  @IsOptional()
  requiresApprovalForOvertime?: boolean;

  @IsBoolean()
  @IsOptional()
  active?: boolean;
}

export class UpdateShiftDto extends PartialType(CreateShiftDto) {}

