import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, NotFoundException } from '@nestjs/common';
import { TimeManagementService } from '../services/time-management.service';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';
import { authorizationGaurd } from '../../auth/guards/authorization.gaurd';
import { AuthGuard } from '../../auth/guards/authentication.guard';
import { Roles, ShiftManagers } from '../../auth/decorators/roles.decorator';
import { Public } from '../../auth/decorators/public.decorator';
import { ShiftDocument } from '../models/shift.schema';
import { CreateShiftDto, UpdateShiftDto, UpdateShiftTypeDto } from '../dtos/shift.dto';
import { ShiftDTO } from '../dtos/shiftListItemDTO.dto';
import { ShiftAssignmentDocument } from '../models/shift-assignment.schema';
import { CreateShiftAssignmentDtoDepartment, CreateShiftAssignmentDtoEmployee, CreateShiftAssignmentDtoPosition, UpdateShiftAssignmentDtoDepartment, UpdateShiftAssignmentDtoEmployee, UpdateShiftAssignmentDtoPosition } from '../dtos/shiftassignment.dto';
import { ScheduleRuleDocument } from '../models/schedule-rule.schema';
import { CreateScheduleRuleDto, UpdateScheduleRuleDto } from '../dtos/schedule.dto';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { ShiftTypeDocument } from '../models/shift-type.schema';
import { OvertimeRuleDocument } from '../models/overtime-rule.schema';
import { CreateOvertimeRuleDto, UpdateOvertimeRuleDto } from '../dtos/rules.dto';

@Controller('time-management')
export class TimeManagementController {
    constructor(private readonly timeManagementService: TimeManagementService) {}
    
    @Get('/holidays')
    async getHolidays() {
        return await this.timeManagementService.getHolidays();
    }

    @Get('/holidays/:id')
    async getHolidayById(@Param('id') id: string) {
        return await this.timeManagementService.getHolidayById(id);
    }

    @ShiftManagers()
    @UseGuards(AuthGuard, authorizationGaurd)
    @Post('/holidays')
    async createHoliday(@Body() dto: CreateHolidayDTO) {
        return await this.timeManagementService.createHoliday(dto);
    }

    @Put('/holidays/:id')
    async updateHoliday(
    @Param('id') id: string,
        @Body() dto: UpdateHolidayDTO,
    ) {
        return await this.timeManagementService.updateHoliday(id, dto);
    }

    @Delete('/holidays/:id')
    async deleteHoliday(@Param('id') id: string) {
        return await this.timeManagementService.deleteHoliday(id);
    }

    //
    //
    //

    @Public()
    @Get('/shifts')
    async getAllShifts(): Promise<ShiftDTO[]> {
    const shifts = await this.timeManagementService.getAllShifts();
        return shifts.map(s => new ShiftDTO(s)); // convert documents → DTOs
    }

    @ShiftManagers()
    @UseGuards(AuthGuard, authorizationGaurd)
    @Get('/shifts/:id')
    async getShift(@Param('id') id: string) {
        return await this.timeManagementService.getShift(id);
    }
  
    @ShiftManagers()
    @UseGuards(AuthGuard, authorizationGaurd)
    @Get('shifts/type/:type')
    async getShiftsByShiftType(@Param('type') type: string) {
        return await this.timeManagementService.getShiftsByShiftType(type);
    }
  
    @ShiftManagers()
    @UseGuards(AuthGuard, authorizationGaurd)
    @Post('/shifts')
    async createShift(@Body() dto: CreateShiftDto): Promise<ShiftDocument> {
        return await this.timeManagementService.createShift(dto);
    }
  
    @ShiftManagers()
    @UseGuards(AuthGuard, authorizationGaurd)
    @Put('shifts/:id')
    async updateShift(
    @Param('id') id: string,
    @Body() dto: UpdateShiftDto,
    ): Promise<ShiftDocument | null> {
        return await this.timeManagementService.updateShift(id, dto);
    }


    @ShiftManagers()    
    @UseGuards(AuthGuard, authorizationGaurd)
    @Delete('shifts/:id')
    async deleteShift(@Param('id') id: string):Promise<ShiftDocument | null> {
        return await this.timeManagementService.deleteShift(id);
    }

    @Get('shifts/expiring')
    async getAlmostExpiredShifts():Promise<ShiftDocument[] | null> {
        return await this.timeManagementService.getAlmostExpiredShifts(new Date());
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd,AuthGuard)
    @Get('shifts/expired')
    async getAllExpiredShifts():Promise<ShiftDocument[] | null> {
        return await this.timeManagementService.getAllExpiredShifts();
    }

    //
    //
    //

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Get('/shift-type')
    async getAllShiftTypes():Promise<ShiftTypeDocument[] | null> {
        return await this.timeManagementService.getAllShiftTypes();
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Get('/shift-type/:id')
    async getShiftType(@Param('id') id:string,@Body()data: UpdateShiftTypeDto): Promise<ShiftTypeDocument | null> {
        return await this.timeManagementService.getShiftType(id);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Post('/shift-type')
    async createShiftType(@Body() dto: CreateShiftDto): Promise<ShiftTypeDocument | null> {
        return await this.timeManagementService.createShiftType(dto);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Put('/shift-type/:id')
    async updateShiftType(@Param('id') id:string,@Body()data: UpdateShiftTypeDto): Promise<ShiftTypeDocument | null> {
        return await this.timeManagementService.updateShiftType(id,data);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Delete('/shift-type/:id')
    async deleteShiftType(@Param('id') id:string):Promise<ShiftTypeDocument | null> {
        return await this.timeManagementService.deleteShiftType(id);
    }

    //As a System Admin/HR Admin
    // I want to assign shifts to employees (individually, by department, or by position)
    // and manage their statuses (Approved, Cancelled, Expired, etc.) so that work schedules are properly maintained and updated.
  
    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Get('/shift-assignments/employee/:id')
    async getShiftByEmployee(@Param('id') id:string):Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.getShiftByEmployee(id);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Get('/shift-assignments/position/:id')
    async getShiftByPosition(@Param('id') id:string):Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.getShiftByPosition(id);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Get('/shift-assignments/department/:id')
    async getShiftByDepartment(@Param('id') id:string):Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.getShiftByDepartment(id)
    }

    //
    //
    //

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Put('/shift-assignments/employee/:id')
    async updateShiftByEmployee(@Param('id') id:string,@Body()data: UpdateShiftAssignmentDtoEmployee):Promise<ShiftAssignmentDocument | null>{
        return await this.timeManagementService.updateShiftByEmployee(id,data);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Put('/shift-assignments/position/:id')
    async updateShiftByPosition(@Param('id') id:string,@Body()data: UpdateShiftAssignmentDtoPosition):Promise<ShiftAssignmentDocument | null>{
        return await this.timeManagementService.updateShiftByPosition(id,data);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Put('/shift-assignments/department/:id')
    async updateShiftByDepartment(@Param('id') id:string,@Body()data: UpdateShiftAssignmentDtoDepartment):Promise<ShiftAssignmentDocument | null>{
        return await this.timeManagementService.updateShiftByDepartment(id,data);
    }

    //
    //
    //

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Delete('/shift-assignments/employee/:id')
    async deleteShiftByEmployee(@Param('id') id:string):Promise<ShiftAssignmentDocument | null>{
        return await this.timeManagementService.deleteShiftByEmployee(id);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Delete('/shift-assignments/position/:id')
    async deleteShiftByPosition(@Param('id') id:string):Promise<ShiftAssignmentDocument | null>{
        return await this.timeManagementService.deleteShiftByPosition(id);
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Delete('/shift-assignments/department/:id')
    async deleteShiftByDepartment(@Param('id') id:string):Promise<ShiftAssignmentDocument | null>{
        return await this.timeManagementService.deleteShiftByDepartment(id);
    }

    //
    //
    //

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Post('/shift-assignments/employee')
    async createShiftByEmployee(@Body()shiftData: CreateShiftAssignmentDtoEmployee):Promise<ShiftAssignmentDocument> {
        const newShiftAssignment = await this.timeManagementService.createShiftByEmployee(shiftData);
        return newShiftAssignment as ShiftAssignmentDocument
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Post('/shift-assignments/position')
    async createShiftByPosition(@Body()shiftData: CreateShiftAssignmentDtoPosition):Promise<ShiftAssignmentDocument> {
        const newShiftAssignment = await this.timeManagementService.createShiftByPosition(shiftData);
        return newShiftAssignment as ShiftAssignmentDocument
    }

    @ShiftManagers()
    @UseGuards(authorizationGaurd, AuthGuard)
    @Post('/shift-assignments/department')
    async createShiftByDepartment(@Body()shiftData: CreateShiftAssignmentDtoDepartment):Promise<ShiftAssignmentDocument> {
        const newShiftAssignment = await this.timeManagementService.createShiftByDepartment(shiftData);
        return newShiftAssignment as ShiftAssignmentDocument
    }

    // I want to define flexible and custom scheduling rules
    // (e.g., flex-in/flex-out hours, custom weekly patterns like 4 days on/3 off)
    // so that the organization can accommodate diverse work styles.

    @Roles(SystemRole.HR_MANAGER)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Get()
    async getAllSchedule():Promise<ScheduleRuleDocument[]> {
        return await this.timeManagementService.getAllSchedule()
    }

    @Roles(SystemRole.HR_MANAGER)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Get('schedule/:id')
    async getSchedule(@Param('id') id:string):Promise<ScheduleRuleDocument | null> {
        return await this.timeManagementService.getSchedule(id)
    }

    @Roles(SystemRole.HR_MANAGER)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Put('schedule/:id')
    async updateSchedule(@Param('id') id:string,@Body()data: UpdateScheduleRuleDto):Promise<ScheduleRuleDocument | null> {
        return await this.timeManagementService.updateSchedule(id,data);
    }

    @Roles(SystemRole.HR_MANAGER)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Delete('schedule/:id')
    async deleteSchedule(@Param('id') id:string):Promise<ScheduleRuleDocument | null>{
        return await this.timeManagementService.deleteSchedule(id);
    }

    // As an HR Manager
    // I want attendance and time management data synchronized with payroll and leave modules to maintain consistent records.

    //As an HR or Payroll Officer
    // I want to view and export overtime and exception attendance reports
    // so that payroll and compliance checks are accurate.

    @Roles(SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Get('/overtime-rules')
    async getAllOvertimeRule() :Promise<OvertimeRuleDocument[]>{
        return await this.timeManagementService.getAllOvertimeRule();
    }

    @Roles(SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Get('schedule/:id')
    async getOvertimeRule(@Param('id') id:string):Promise<OvertimeRuleDocument | null> {
        return await this.timeManagementService.getOvertimeRule(id)
    }

    @Roles(SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Put('schedule/:id')
    async updateOvertimeRule(@Param('id') id:string,@Body()data: UpdateOvertimeRuleDto):Promise<OvertimeRuleDocument | null> {
        return await this.timeManagementService.updateOvertimeRule(id,data);
    }

    @Roles(SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Post('schedule')
    async createOvertimeRule(@Body()data: CreateOvertimeRuleDto):Promise<OvertimeRuleDocument | null> {
        const n = await this.timeManagementService.createOvertimeRule(data);
        return n
    }

    @Roles(SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST)
    @UseGuards(AuthGuard, authorizationGaurd)
    @Delete('schedule/:id')
    async deleteOvertimeRule(@Param('id') id:string) : Promise<OvertimeRuleDocument | null> {
        return await this.timeManagementService.deleteOvertimeRule(id);
    }

    //As a System Admin/HR Admin
    // I want leave or time requests to escalate automatically
    // if not reviewed before the monthly payroll cut-off date so that payroll processing is not delayed.
    @Roles(SystemRole.HR_ADMIN,SystemRole.SYSTEM_ADMIN)
    @UseGuards(authorizationGaurd, AuthGuard)
    @Post('/escalate-pending-requests')
    async escalatePendingRequests() : Promise<{message:string}> {
        return await this.timeManagementService.escalatePendingRequests();
    }

    //

}
