import { Controller, Get } from '@nestjs/common';
import { ShiftService } from './shift.service';
import { ShiftDTO } from './shift.dto';

/*
As a System Admin/HR Admin,
I want to assign shifts to employees (individually, by department, or by position)
and manage their statuses (Approved, Cancelled, Expired, etc.) so that work schedules are properly maintained and updated.

As an HR Manager/System Admin,
I want to define and configure shift types (Normal, Split, Overnight, Rotational, etc.)
and their corresponding names so that different work arrangements are supported consistently.

Shifts must be assigned per employee for a defined term and hold statuses (Approved, Cancelled, Entered, Expired, Postponed, Rejected, Submitted).

Shift schedules must be assignable by Department, Position, or Individual.

As a System Admin/HR Admin, I want to define national holidays, organizational holidays, and weekly rest days so that no shifts or attendance penalties are applied during those times.

1: Shift Configuration & Types Defines and configures standard shift types (Normal, Split, Overnight, Rotational) and naming templates that will be used across the organization.

Shift templates are created and stored for use in scheduling; foundational data for later attendance tracking.

2: Shift Assignment Management Assigns configured shifts to employees (individually, by department, or position). Updates shift statuses (Approved, Cancelled, Expired).

Employee schedules generated; valid shift assignments created for attendance validation.

4: Shift Expiry Notification & Renewal Sends notifications when a shift assignment nears expiry, prompting renewal or reassignment.
Alerts generated for HR; expiring shifts either renewed or archived.



*/

@Controller('time-management')
export class ShiftController {
    constructor(private readonly shiftService: ShiftService) {}

    @Get()
    async getAllShifts(): Promise<ShiftDTO[]> {
        return this.shiftService.getAllShifts();
    }

    @Get('id')
    async getShift(){

    }

    @Get()
    async getShiftsByShiftType(){
        return this.shiftService.getShiftsByShiftType();
    }


}
