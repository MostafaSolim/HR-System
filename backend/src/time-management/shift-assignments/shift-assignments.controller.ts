import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import { ShiftAssignmentDocument } from '../models/shift-assignment.schema';
import { CreateShiftAssignmentDtoDepartment, CreateShiftAssignmentDtoEmployee, CreateShiftAssignmentDtoPosition, UpdateShiftAssignmentDtoDepartment, UpdateShiftAssignmentDtoEmployee, UpdateShiftAssignmentDtoPosition } from '../dto/shiftassignment.dto';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { ShiftAssignmentsService } from './shift-assignments.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class ShiftAssignmentsController {
    constructor(private readonly shiftAssignmentsService: ShiftAssignmentsService) { }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('/shift-assignments/employee/:id')
    async getShiftAssignmentByEmployee(@Param('id') id: string): Promise<ShiftAssignmentDocument[]> {
        return await this.shiftAssignmentsService.getShiftAssignmentByEmployee(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('/shift-assignments/position/:id')
    async getShiftAssignmentByPosition(@Param('id') id: string): Promise<ShiftAssignmentDocument[]> {
        return await this.shiftAssignmentsService.getShiftAssignmentByPosition(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('/shift-assignments/department/:id')
    async getShiftAssignmentByDepartment(@Param('id') id: string): Promise<ShiftAssignmentDocument[]> {
        return await this.shiftAssignmentsService.getShiftAssignmentByDepartment(id)
    }

    @Get('/shift-assignments/department')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    getAllByDepartment(): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentsService.findAllByDepartment();
    }

    @Get('/shift-assignments/employee')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    getAllByEmployee(): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentsService.findAllByEmployee();
    }

    @Get('/shift-assignments/position')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    getAllByPosition(): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentsService.findAllByPosition();
    }

    @Get('/shift-assignments')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    getAllShiftAssignments(): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentsService.findAllShiftAssignments();
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/:id')
    async cancelShiftAssignment(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.shiftAssignmentsService.cancelShiftAssignment(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/:id')
    async approveShiftAssignment(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.shiftAssignmentsService.approveShiftAssignment(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/employee/:id')
    async updateShiftAssignmentByEmployee(@Param('id') id: string, @Body() data: UpdateShiftAssignmentDtoEmployee): Promise<ShiftAssignmentDocument[]> {
        return await this.shiftAssignmentsService.updateShiftAssignmentByEmployee(id, data);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/position/:id')
    async updateShiftAssignmentByPosition(@Param('id') id: string, @Body() data: UpdateShiftAssignmentDtoPosition): Promise<ShiftAssignmentDocument[]> {
        return await this.shiftAssignmentsService.updateShiftAssignmentByPosition(id, data);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/department/:id')
    async updateShiftAssignmentByDepartment(@Param('id') id: string, @Body() data: UpdateShiftAssignmentDtoDepartment): Promise<ShiftAssignmentDocument[]> {
        return await this.shiftAssignmentsService.updateShiftAssignmentByDepartment(id, data);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Delete('/shift-assignments/employee/:id')
    async deleteShiftAssignmentByEmployee(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.shiftAssignmentsService.deleteShiftAssignmentByEmployee(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Delete('/shift-assignments/position/:id')
    async deleteShiftAssignmentByPosition(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.shiftAssignmentsService.deleteShiftAssignmentByPosition(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Delete('/shift-assignments/department/:id')
    async deleteShiftAssignmentByDepartment(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.shiftAssignmentsService.deleteShiftAssignmentByDepartment(id);
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Post('/shift-assignments/employee')
    async createShiftAssignmentByEmployee(@Body() dto: CreateShiftAssignmentDtoEmployee): Promise<ShiftAssignmentDocument> {
        const newShiftAssignment = await this.shiftAssignmentsService.createShiftAssignmentByEmployee(dto);
        return newShiftAssignment
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Post('/shift-assignments/position')
    async createShiftAssignmentByPosition(@Body() dto: CreateShiftAssignmentDtoPosition): Promise<ShiftAssignmentDocument> {
        const newShiftAssignment = await this.shiftAssignmentsService.createShiftAssignmentByPosition(dto);
        return newShiftAssignment
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Post('/shift-assignments/department')
    async createShiftAssignmentByDepartment(@Body() dto: CreateShiftAssignmentDtoDepartment): Promise<ShiftAssignmentDocument> {
        const newShiftAssignment = await this.shiftAssignmentsService.createShiftAssignmentByDepartment(dto);
        return newShiftAssignment
    }

    @Get('employees/me/schedule')
    getEmployeeSchedule(@Req() req, @Query('from') from: string, @Query('to') to: string) {
        return this.shiftAssignmentsService.getEmployeeSchedule(req.user.userid, from, to);
    }
}
