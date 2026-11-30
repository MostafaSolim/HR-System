import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dto/attendance.dto';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { HolidayDocument } from '../models/holiday.schema';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { WorkCalendarService } from './work-calendar.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class WorkCalendarController {
    constructor(private readonly workCalendarService: WorkCalendarService) { }

    @Get('/holidays')
    async getHolidays() {
        return await this.workCalendarService.getHolidays();
    }

    @Get('/holidays/:id')
    async getHolidayById(@Param('id') id: string) {
        return await this.workCalendarService.getHolidayById(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Post('/holidays')
    async createHoliday(@Body() dto: CreateHolidayDTO): Promise<HolidayDocument> {
        return await this.workCalendarService.createHoliday(dto);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/holidays/:id')
    async updateHoliday(
        @Param('id') id: string,
        @Body() dto: UpdateHolidayDTO,
    ) {
        return await this.workCalendarService.updateHoliday(id, dto);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Delete('/holidays/:id')
    async deleteHoliday(@Param('id') id: string) {
        return await this.workCalendarService.deleteHoliday(id);
    }
}
