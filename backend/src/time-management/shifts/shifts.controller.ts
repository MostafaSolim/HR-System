import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { ShiftDocument } from '../models/shift.schema';
import { CreateShiftDto, UpdateShiftDto } from '../dto/shift.dto';
import { ShiftAssignmentDocument } from '../models/shift-assignment.schema';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { ShiftsService } from './shifts.service';
import { ShiftAssignmentsService } from '../shift-assignments/shift-assignments.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class ShiftsController {
    constructor(
        private readonly shiftsService: ShiftsService,
        private readonly shiftAssignmentsService: ShiftAssignmentsService,
    ) { }

    @Get('/shifts')
    async getAllShifts(): Promise<ShiftDocument[]> {
        return await this.shiftsService.getAllShifts();
    }

    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER)
    @Post('/shifts')
    async createShift(@Body() dto: CreateShiftDto): Promise<ShiftDocument> {
        return await this.shiftsService.createShift(dto);
    }

    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER)
    @Put('shifts/:id')
    async updateShift(
        @Param('id') id: string,
        @Body() dto: UpdateShiftDto,
    ): Promise<ShiftDocument> {
        return await this.shiftsService.updateShift(id, dto);
    }

    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER)
    @Delete('shifts/:id')
    async deleteShift(@Param('id') id: string): Promise<ShiftDocument> {
        return await this.shiftsService.deleteShift(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Get('shifts/expiring')
    async getAlmostExpiredShifts(): Promise<any> {
        return this.shiftAssignmentsService.getAlmostExpiredShifts(new Date());
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Get('shifts/expired')
    async getAllExpiredShifts(): Promise<ShiftAssignmentDocument[]> {
        return await this.shiftAssignmentsService.getAllExpiredShifts();
    }

    @Get('/shifts/:id')
    async getShift(@Param('id') id: string) {
        return await this.shiftsService.getShift(id);
    }
}
