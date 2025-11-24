import {Controller, Get, Req, Post, Put, Delete, Param, Body, UseGuards,} from '@nestjs/common';
  
import { ShiftService } from '../services/shift.service';
import { ShiftDTO } from '../dtos/shiftListItemDTO.dto';
import { CreateShiftDto, UpdateShiftDto } from '../dtos/shift.dto';
import { HolidayDocument } from '../models/holiday.schema';

import { Roles } from '../../auth/decorators/roles.decorator';
import { Public } from '../../auth/decorators/public.decorator';
import { AuthGuard } from '../../auth/guards/authentication.guard';
import { authorizationGaurd } from '../../auth/guards/authorization.gaurd';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { HolidayService } from '../services/holiday.service';
import { CreateHolidayDTO } from '../dtos/attendance.dto';


/*
attendance correction
attendance record
holiday
lateness
overtime
schedule
time exception

HOLIDAY:
As a System Admin/HR Admin,
I want to define national holidays, organizational holidays, and weekly rest days
so that no shifts or attendance penalties are applied during those times.

Vacation packages, national holidays, organizational holidays, and weekly rest days must be linked to shift schedules.

Defines national holidays, organizational holidays, and weekly rest days to suppress penalties.

Holiday master list created; integrated into shift and attendance checks.
*/

@Controller('time-management')
export class AttendanceController {
    constructor(private readonly holidayService: HolidayService) {}

    @Public()
    @Get('is-holiday/:date')
    async check(@Param('date') date: string) {
        return this.holidayService.isHoliday(new Date(date));
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.HR_MANAGER)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Post()
    async createHoliday(@Body() holidayData: CreateHolidayDTO): Promise<HolidayDocument> {
        return await this.holidayService.create(holidayData);
    }
}