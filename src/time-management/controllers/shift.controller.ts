import {Controller, Get, Req, Post, Put, Delete, Param, Body, UseGuards,} from '@nestjs/common';
  
import { ShiftService } from '../services/shift.service';
import { ShiftDTO } from '../dtos/shiftListItemDTO.dto';
import { CreateShiftDto, UpdateShiftDto } from '../dtos/shift.dto';
import { ShiftDocument } from '../models/shift.schema';
  
import { Roles, ShiftManagers } from '../../auth/decorators/roles.decorator';
import { Public } from '../../auth/decorators/public.decorator';
import { AuthGuard } from '../../auth/guards/authentication.guard';
import { authorizationGaurd } from '../../auth/guards/authorization.gaurd';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { HolidayDocument } from '../models/holiday.schema';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';
  
/* SystemRole
HR_ADMIN
SYSTEM_ADMIN

LEGAL_POLICY_ADMIN

HR_MANAGER
HR_EMPLOYEE
RECRUITER

DEPARTMENT_HEAD
DEPARTMENT_EMPLOYEE

PAYROLL_SPECIALIST
FINANCE_STAFF

JOB_CANDIDATE

As a System Admin/HR Admin,
I want to assign shifts to employees (individually, by department, or by position)

As an HR Manager/System Admin, I want to define and configure shift types
(Normal, Split, Overnight, Rotational, etc.) and their corresponding names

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
  @Get('shifts')
  async getAllShifts(): Promise<ShiftDTO[]> {
  const shifts = await this.shiftService.getAllShifts();
  return shifts.map(s => new ShiftDTO(s)); // convert documents → DTOs
}

  
  
  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Get('shifts/:id')
  async getShift(@Param('id') id: string) {
    return await this.shiftService.getShift(id);
  }
  
  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Get('shifts/type/:type')
  async getShiftsByShiftType(@Param('type') type: string) {
    return await this.shiftService.getShiftsByShiftType(type);
  }
  
  @Get('shifts/expiring')
  async getAlmostExpiredShifts() {
    return await this.shiftService.getAlmostExpiredShifts(new Date());
  }

  @Get('shifts/expired')
  async getAllExpiredShifts() {
    return await this.shiftService.getAllExpiredShifts();
  }
  
  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Post('shifts')
  async createShift(@Body() dto: CreateShiftDto): Promise<ShiftDocument> {
    return await this.shiftService.createShift(dto);
  }
  
  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Put('shifts/:id')
  async updateShift(
    @Param('id') id: string,
  @Body() dto: UpdateShiftDto,
  ): Promise<ShiftDocument | null> {
    return await this.shiftService.updateShift(id, dto);
  }


  @ShiftManagers()    
  @UseGuards(AuthGuard, authorizationGaurd)
  @Delete('shifts/:id')
  async deleteShift(@Param('id') id: string) {
    return await this.shiftService.deleteShift(id);
  }
}