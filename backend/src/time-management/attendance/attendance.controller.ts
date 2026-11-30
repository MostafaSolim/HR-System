import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Req, UseGuards } from '@nestjs/common';
import { CreateAttendanceRecordDto, CreatePunchDto, UpdateAttendanceRecordDto } from '../dto/attendance.dto';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AttendanceRecordDocument } from "../models/attendance-record.schema";
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { PunchType } from '../enums';
import { AttendanceService } from './attendance.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class AttendanceController {
    constructor(private readonly attendanceService: AttendanceService) { }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('/attendance')
    async getAllAttendance(): Promise<AttendanceRecordDocument[]> {
        return await this.attendanceService.getAllAttendance();
    }

    @Post('attendance/me/punch')
    async clockInOrOut(@Req() req, @Body('type') type: PunchType): Promise<AttendanceRecordDocument> {
        return this.attendanceService.clockInOrOut(req.user.userid, type);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('attendance/:id')
    async getAttendance(@Param('id') id: string): Promise<AttendanceRecordDocument> {
        return await this.attendanceService.getAttendance(id)
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Put('attendance/:id')
    async updateAttendance(@Param('id') id: string, @Body() data: UpdateAttendanceRecordDto): Promise<AttendanceRecordDocument> {
        return await this.attendanceService.updateAttendance(id, data);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('attendance')
    async createAttendance(@Body() data: CreateAttendanceRecordDto): Promise<AttendanceRecordDocument> {
        console.log('Received data:', data); // ADD THIS
        console.log('Employee ID:', data?.employeeId);
        const n = await this.attendanceService.createAttendance(data);
        return n
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Delete('attendance/:id')
    async deleteAttendance(@Param('id') id: string): Promise<AttendanceRecordDocument> {
        return await this.attendanceService.deleteAttendance(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Patch('attendance/:id/punch')
    async addPunch(
        @Param('id') id: string,
        @Body() data: CreatePunchDto,
    ): Promise<AttendanceRecordDocument> {
        return this.attendanceService.addPunchToAttendance(id, data);
    }
}
