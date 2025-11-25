import {Controller, Get, Req, Post, Put, Delete, Param, Body, UseGuards,} from '@nestjs/common';

import { HolidayDocument } from '../models/holiday.schema';

import { Roles, ShiftManagers } from '../../auth/decorators/roles.decorator';
import { Public } from '../../auth/decorators/public.decorator';
import { AuthGuard } from '../../auth/guards/authentication.guard';
import { authorizationGaurd } from '../../auth/guards/authorization.gaurd';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';
import { AttendanceService } from '../services/attendance.service';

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
    constructor(private readonly attendanceService: AttendanceService) {}

    // =====================================================
    //       Holidays please do not forget!!!!!!
    // =====================================================
    @Public()
    @Get('holidays/is-holiday/:date')
    async check(@Param('date') date: string) {
        return this.attendanceService.isHoliday(new Date(date));
    }
    
    @ShiftManagers()
    @UseGuards(AuthGuard, authorizationGaurd)
    @Post('holidays')
    async createHoliday(@Body() holidayData: CreateHolidayDTO): Promise<HolidayDocument> {
        return await this.attendanceService.createHoliday(holidayData);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd,AuthGuard)
    @Put('holidays/:id')
    async updateHoliday(
    @Param('id') id: string,
    @Body() holidayData: UpdateHolidayDTO
    ): Promise<HolidayDocument | null> {
        return await this.attendanceService.updateHoliday(id, holidayData);
    }



}