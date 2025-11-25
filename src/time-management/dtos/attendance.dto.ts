import { HolidayType, PunchPolicy } from '../models/enums';
import { IsBoolean, IsDateString, IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty } from '@nestjs/swagger';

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
  @ApiProperty()
  @IsEnum(HolidayType)
  type: HolidayType;

  @ApiProperty()
  @IsDateString()
  startDate: string;

  @ApiProperty()
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

export class UpdateHolidayDTO {
  @ApiProperty()
  @IsEnum(HolidayType)
  type: HolidayType;

  @ApiProperty()
  @IsDateString()
  startDate: string;

  @ApiProperty()
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

export class HolidayDto {
  @IsEnum(HolidayType)
  type: HolidayType;

  @IsDateString()
  startDate: string;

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