import { IsString, IsOptional, IsDate, IsEnum } from 'class-validator';
import { Types } from 'mongoose';
import {
  ContractType,
  EmployeeStatus,
  WorkType,
} from '../enums/employee-profile.enums';
import { AppraisalRatingScaleType } from '../../performance/enums/performance.enums';
import { PartialType } from '@nestjs/mapped-types';


export class CreateEmployeeProfileDto {
    @IsString()
    employeeNumber: string;
    
    @IsDate()
    dateOfHire: Date;
    
    @IsOptional()
    @IsString()
    workEmail?: string;
    
    @IsOptional()
    @IsString()
    biography?: string;
    
    @IsOptional()
    @IsDate()
    contractStartDate?: Date;
    
    @IsOptional()
    @IsDate()
    contractEndDate?: Date;
    
    @IsOptional()
    @IsEnum(ContractType)
    contractType?: ContractType;
    
    @IsOptional()
    @IsEnum(WorkType)
    workType?: WorkType;
    
    @IsEnum(EmployeeStatus)
    @IsOptional()
    status?: EmployeeStatus;
    
    @IsOptional()
    @IsDate()
    statusEffectiveFrom?: Date;
    
    @IsOptional()
    primaryPositionId?: Types.ObjectId;
    
    @IsOptional()
    primaryDepartmentId?: Types.ObjectId;
    
    @IsOptional()
    supervisorPositionId?: Types.ObjectId;
    
    @IsOptional()
    payGradeId?: Types.ObjectId;
    
    @IsOptional()
    lastAppraisalRecordId?: Types.ObjectId;
    
    @IsOptional()
    lastAppraisalCycleId?: Types.ObjectId;
    
    @IsOptional()
    lastAppraisalTemplateId?: Types.ObjectId;
    
    @IsOptional()
    @IsDate()
    lastAppraisalDate?: Date;
    
    @IsOptional()
    lastAppraisalScore?: number;
    
    @IsOptional()
    @IsString()
    lastAppraisalRatingLabel?: string;
    
    @IsOptional()
    @IsEnum(AppraisalRatingScaleType)
    lastAppraisalScaleType?: AppraisalRatingScaleType;
    
    @IsOptional()
    @IsString()
    lastDevelopmentPlanSummary?: string;    
}

export class UpdateEmployeeProfileDto extends PartialType(CreateEmployeeProfileDto) {}
