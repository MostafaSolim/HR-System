import { Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import { CreateAttendanceCorrectionRequestDto, UpdateAttendanceCorrectionRequestDto } from '../dto/attendance.dto';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AttendanceCorrectionRequestDocument } from '../models/attendance-correction-request.schema';
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { AttendanceCorrectionsService } from './attendance-corrections.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class AttendanceCorrectionsController {
    constructor(private readonly attendanceCorrectionsService: AttendanceCorrectionsService) { }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('/attendanceCorrection')
    async getAllAttendanceCorrection(): Promise<AttendanceCorrectionRequestDocument[]> {
        return await this.attendanceCorrectionsService.getAllAttendanceCorrection();
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('attendanceCorrection/:id')
    async getAttendanceCorrection(@Param('id') id: string): Promise<AttendanceCorrectionRequestDocument> {
        return await this.attendanceCorrectionsService.getAttendanceCorrection(id)
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('attendanceCorrection/:id')
    async updateAttendanceCorrection(@Param('id') id: string, @Body() data: UpdateAttendanceCorrectionRequestDto): Promise<AttendanceCorrectionRequestDocument> {
        return await this.attendanceCorrectionsService.updateAttendanceCorrection(id, data);
    }

    @Post('attendanceCorrection')
    async createAttendanceCorrection(@Req() req, @Body() dto: CreateAttendanceCorrectionRequestDto): Promise<AttendanceCorrectionRequestDocument> {
        const id = req?.user?.id || dto.employeeId;
        return this.attendanceCorrectionsService.createAttendanceCorrection(id, dto);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Delete('attendanceCorrection/:id')
    async deleteAttendanceCorrection(@Param('id') id: string): Promise<AttendanceCorrectionRequestDocument> {
        return await this.attendanceCorrectionsService.deleteAttendanceCorrection(id);
    }

    @Roles(SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD, SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('attendanceCorrections/pending')
    getPending() {
        return this.attendanceCorrectionsService.getPendingCorrectionsForManager();
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('attendanceCorrections/approve/:id')
    async approveCorrectionRequest(@Param('id') id: string): Promise<AttendanceCorrectionRequestDocument> {
        return await this.attendanceCorrectionsService.approveCorrectionRequest(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('attendanceCorrections/reject/:id')
    async rejectCorrectionRequest(@Param('id') id: string): Promise<AttendanceCorrectionRequestDocument> {
        return await this.attendanceCorrectionsService.rejectCorrectionRequest(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Post('/escalate-pending-requests')
    async escalatePendingRequests(): Promise<{ escalatedCount: number }> {
        return await this.attendanceCorrectionsService.autoEscalateRequests();
    }

    @Post('attendanceCorrection/submit')
    async submitAttendanceCorrection(@Body() data: CreateAttendanceCorrectionRequestDto, @Req() req): Promise<AttendanceCorrectionRequestDocument> {
        const employeeId = req?.user?.id || data.employeeId;
        return await this.attendanceCorrectionsService.submitAttendanceCorrection(employeeId, data);
    }
}
