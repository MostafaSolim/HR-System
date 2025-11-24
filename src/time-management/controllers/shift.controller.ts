import {Controller, Get, Req, Post, Put, Delete, Param, Body, UseGuards,} from '@nestjs/common';
  
import { ShiftService } from '../services/shift.service';
import { ShiftDTO } from '../dtos/shiftListItemDTO.dto';
import { CreateShiftDto, UpdateShiftDto } from '../dtos/shift.dto';
import { ShiftDocument } from '../models/shift.schema';
  
import { Roles } from '../../auth/decorators/roles.decorator';
import { Public } from '../../auth/decorators/public.decorator';
import { AuthGuard } from '../../auth/guards/authentication.guard';
import { authorizationGaurd } from '../../auth/guards/authorization.gaurd';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
  
/* export enum SystemRole
{ HR_ADMIN = 'HR Admin', SYSTEM_ADMIN = 'System Admin', HR_MANAGER = 'HR Manager',
 HR_EMPLOYEE = 'HR Employee', DEPARTMENT_HEAD = 'department head', DEPARTMENT_EMPLOYEE = 'department employee', PAYROLL_SPECIALIST = 'Payroll Specialist'
 , LEGAL_POLICY_ADMIN = 'Legal & Policy Admin', RECRUITER = 'Recruiter', FINANCE_STAFF = 'Finance Staff', JOB_CANDIDATE = 'Job Candidate', }
 
 As a System Admin/HR Admin,
 I want to assign shifts to employees (individually, by department, or by position)
 
 As an HR Manager/System Admin, I want to define and configure shift types
 (Normal, Split, Overnight, Rotational, etc.) and their corresponding names so that different work arrangements
 are supported consistently.
 
 Shifts must be assigned per employee for a defined term and hold
 statuses (Approved, Cancelled, Entered, Expired, Postponed, Rejected, Submitted).
 Shift schedules must be assignable by Department, Position, or Individual.
 
 As a System Admin/HR Admin, I want to define national holidays, organizational holidays,
 and weekly rest days so that no shifts or attendance penalties are applied during those times.
 
 Shift Configuration & Types Defines and configures standard shift types (Normal, Split, Overnight, Rotational)
 and naming templates that will be used across the organization.
 
 Shift templates are created and stored for use in scheduling; foundational data for later attendance tracking.
 
 Shift Assignment Management Assigns configured shifts to employees (individually, by department, or position).
 
 Updates shift statuses (Approved, Cancelled, Expired).
 
 Employee schedules generated; valid shift assignments created for attendance validation.
 
 Shift Expiry Notification & Renewal Sends notifications when a shift assignment nears expiry,
 prompting renewal or reassignment. Alerts generated for HR; expiring shifts either renewed or archived.
 
 */

@Controller('time-management')
export class ShiftController {
    constructor(private readonly shiftService: ShiftService) {}
    
    @Public()
    @Get()
    async getAllShifts(): Promise<ShiftDTO[]> {
      return await this.shiftService.getAllShifts();
    }
  
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN, SystemRole.HR_MANAGER)
    @Get(':id')
    async getShift(@Param('id') id: string) {
      return await this.shiftService.getShift(id);
    }
  
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN, SystemRole.HR_MANAGER)
    @Get('type/:type')
    async getShiftsByShiftType(@Param('type') type: string) {
      return await this.shiftService.getShiftsByShiftType(type);
    }
  
    @Get('expiring')
    async getAlmostExpiredShifts() {
      return await this.shiftService.getAlmostExpiredShifts(new Date());
    }
  
    @Get('expired')
    async getAllExpiredShifts() {
      return await this.shiftService.getAllExpiredShifts();
    }
  
    @Post()
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN)
    async createShift(@Body() dto: CreateShiftDto): Promise<ShiftDocument> {
      return await this.shiftService.createShift(dto);
    }
  
    @Put(':id')
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN)
    async updateShift(
      @Param('id') id: string,
      @Body() dto: UpdateShiftDto,
    ): Promise<ShiftDocument> {
      return await this.shiftService.updateShift(id, dto);
    }
  
    @Delete(':id')
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN, SystemRole.HR_MANAGER)
    async deleteShift(@Param('id') id: string) {
      return await this.shiftService.deleteShift(id);
    }
}  