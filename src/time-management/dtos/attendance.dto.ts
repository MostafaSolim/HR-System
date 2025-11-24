import { HolidayType, PunchPolicy } from '../models/enums';
import { IsBoolean, IsDateString, IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateAttendanceDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsMongoId()
  shiftType: string;

  @IsString()
  @IsNotEmpty()
  startTime: string;     

  @IsString()
  @IsNotEmpty()
  endTime: string;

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

export class UpdateAttendanceDTO extends PartialType(CreateAttendanceDto) {}

export class CreateHolidayDTO {
  @IsEnum(HolidayType)
  type: HolidayType;

  @IsDateString()
  startDate: string; // Dates are typically sent as ISO strings

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

export class UpdateHolidayDTO {
  @IsOptional()
  @IsEnum(HolidayType)
  type?: HolidayType;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}
