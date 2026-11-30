import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { CreateTimeExceptionDto, UpdateTimeExceptionDto } from '../dto/attendance.dto';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { ApiBearerAuth } from '@nestjs/swagger';
import { TimeExceptionDocument } from '../models/time-exception.schema';
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { TimeExceptionsService } from './time-exceptions.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class TimeExceptionsController {
    constructor(private readonly timeExceptionsService: TimeExceptionsService) { }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('/timeException')
    async getAllTimeException(): Promise<TimeExceptionDocument[]> {
        return await this.timeExceptionsService.getAllTimeException();
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('timeException/:id')
    async getTimeException(@Param('id') id: string): Promise<TimeExceptionDocument> {
        return await this.timeExceptionsService.getTimeException(id)
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Put('timeException/:id')
    async updateTimeException(@Param('id') id: string, @Body() data: UpdateTimeExceptionDto): Promise<TimeExceptionDocument> {
        return await this.timeExceptionsService.updateTimeException(id, data);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('timeException')
    async createTimeException(@Body() data: CreateTimeExceptionDto): Promise<TimeExceptionDocument> {
        const n = await this.timeExceptionsService.createTimeException(data);
        return n
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Delete('timeException/:id')
    async deleteTimeException(@Param('id') id: string): Promise<TimeExceptionDocument> {
        return await this.timeExceptionsService.deleteTimeException(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('timeException/:id/approve')
    async approveTimeException(@Param('id') id: string): Promise<TimeExceptionDocument> {
        return await this.timeExceptionsService.approveTimeException(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('timeException/:id/reject')
    async rejectTimeException(
        @Param('id') id: string,
        @Body('reason') reason?: string
    ): Promise<TimeExceptionDocument> {
        return await this.timeExceptionsService.rejectTimeException(id, reason);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('employees/:employeeId/lateness-history')
    async getEmployeeLatenessHistory(@Param('employeeId') employeeId: string) {
        return await this.timeExceptionsService.getEmployeeLatenessHistory(employeeId);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('reports/repeated-lateness')
    async getRepeatedLatenessReport() {
        return await this.timeExceptionsService.getRepeatedLatenessReport();
    }

    @Post('/cleanup-exceptions')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    async cleanupAllExceptions(): Promise<{ success: boolean; count: number }> {
        const count = await this.timeExceptionsService.cleanupObsoleteExceptions();
        return { success: true, count };
    }
}
