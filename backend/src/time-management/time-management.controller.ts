import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Req, UseGuards } from '@nestjs/common';
import { TimeManagementService } from './time-management.service';
import {
    CreateAttendanceCorrectionRequestDto,
    CreateAttendanceRecordDto,
    CreateHolidayDTO,
    CreateLatenessRuleDto,
    CreatePunchDto,
    CreateTimeExceptionDto,
    UpdateAttendanceCorrectionRequestDto,
    UpdateAttendanceRecordDto,
    UpdateHolidayDTO,
    UpdateLatenessRuleDto,
    UpdateTimeExceptionDto
} from './dto/attendance.dto';
import { ShiftDocument } from './models/shift.schema';
import { CreateShiftDto, CreateShiftTypeDto, UpdateShiftDto, UpdateShiftTypeDto } from './dto/shift.dto';
import { ShiftAssignmentDocument } from './models/shift-assignment.schema';
import {
    CreateShiftAssignmentDtoDepartment,
    CreateShiftAssignmentDtoEmployee,
    CreateShiftAssignmentDtoPosition,
    UpdateShiftAssignmentDtoDepartment,
    UpdateShiftAssignmentDtoEmployee,
    UpdateShiftAssignmentDtoPosition
} from './dto/shiftassignment.dto';
import { ScheduleRuleDocument } from './models/schedule-rule.schema';
import { CreateScheduleRuleDto, UpdateScheduleRuleDto } from './dto/schedule.dto';
import { SystemRole } from '../employee-profile/enums/employee-profile.enums';
import { ShiftTypeDocument } from './models/shift-type.schema';
import { OvertimeRuleDocument } from './models/overtime-rule.schema';
import { CreateNotificationLogDto, CreateOvertimeRuleDto, UpdateNotificationLogDto, UpdateOvertimeRuleDto } from './dto/rules.dto';
import { HolidayDocument } from './models/holiday.schema';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AttendanceRecordDocument } from "./models/attendance-record.schema";
import { TimeExceptionDocument } from './models/time-exception.schema';
import { LatenessRuleDocument } from './models/lateness-rule.schema';
import { AttendanceCorrectionRequestDocument } from './models/attendance-correction-request.schema';
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { Public } from "../auth/decorators/public.decorator";
import { Roles } from "../auth/decorators/roles.decorator";
import { NotificationLogDocument } from './models/notification-log.schema';
import { RolesGuard } from '../auth';

//@ApiBearerAuth()
//@UseGuards(RolesGuard)
@Controller('time-management')
export class TimeManagementController {
    constructor(private readonly timeManagementService: TimeManagementService) { }

    /*@Roles(SystemRole.SYSTEM_ADMIN, HR_Manager)    
    @Post('/permissions')
    async defineTimeManagementPermissions(@Body() dto: { action: string; allowedRoles: string[] }[]) {
        return this.timeManagementService.defineTimeManagementPermissions(dto);
    }*/

    //As a System Admin/HR Admin
    // I want to assign shifts to employees (individually, by department, or by position)
    // and manage their statuses (Approved, Cancelled, Expired, etc.) so that work schedules are properly maintained and updated.

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('/shift-assignments/employee/:id')
    async getShiftAssignmentByEmployee(@Param('id') id: string): Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.getShiftAssignmentByEmployee(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('/shift-assignments/position/:id')
    async getShiftAssignmentByPosition(@Param('id') id: string): Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.getShiftAssignmentByPosition(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('/shift-assignments/department/:id')
    async getShiftAssignmentByDepartment(@Param('id') id: string): Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.getShiftAssignmentByDepartment(id)
    }

    //
    //
    //


    @Get('/shift-assignments/department')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    getAllByDepartment(): Promise<ShiftAssignmentDocument[]> {
        return this.timeManagementService.findAllByDepartment();
    }

    @Get('/shift-assignments/employee')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    getAllByEmployee(): Promise<ShiftAssignmentDocument[]> {
        return this.timeManagementService.findAllByEmployee();
    }

    @Get('/shift-assignments/position')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    getAllByPosition(): Promise<ShiftAssignmentDocument[]> {
        return this.timeManagementService.findAllByPosition();
    }

    @Public()
    @Get('/shift-assignments')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    getAllShiftAssignments(): Promise<ShiftAssignmentDocument[]> {
        return this.timeManagementService.findAllShiftAssignments();
    }


    //
    //
    //

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/:id')
    async cancelShiftAssignment(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.timeManagementService.cancelShiftAssignment(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/:id')
    async approveShiftAssignment(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.timeManagementService.approveShiftAssignment(id);
    }

    //
    //
    //

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/employee/:id')
    async updateShiftAssignmentByEmployee(@Param('id') id: string, @Body() data: UpdateShiftAssignmentDtoEmployee): Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.updateShiftAssignmentByEmployee(id, data);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/position/:id')
    async updateShiftAssignmentByPosition(@Param('id') id: string, @Body() data: UpdateShiftAssignmentDtoPosition): Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.updateShiftAssignmentByPosition(id, data);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/shift-assignments/department/:id')
    async updateShiftAssignmentByDepartment(@Param('id') id: string, @Body() data: UpdateShiftAssignmentDtoDepartment): Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.updateShiftAssignmentByDepartment(id, data);
    }

    //
    //
    //

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Delete('/shift-assignments/employee/:id')
    async deleteShiftAssignmentByEmployee(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.timeManagementService.deleteShiftAssignmentByEmployee(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Delete('/shift-assignments/position/:id')
    async deleteShiftAssignmentByPosition(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.timeManagementService.deleteShiftAssignmentByPosition(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Delete('/shift-assignments/department/:id')
    async deleteShiftAssignmentByDepartment(@Param('id') id: string): Promise<ShiftAssignmentDocument> {
        return await this.timeManagementService.deleteShiftAssignmentByDepartment(id);
    }

    //
    //
    //

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Post('/shift-assignments/employee')
    async createShiftAssignmentByEmployee(@Body() dto: CreateShiftAssignmentDtoEmployee): Promise<ShiftAssignmentDocument> {
        const newShiftAssignment = await this.timeManagementService.createShiftAssignmentByEmployee(dto);
        return newShiftAssignment
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Post('/shift-assignments/position')
    async createShiftAssignmentByPosition(@Body() dto: CreateShiftAssignmentDtoPosition): Promise<ShiftAssignmentDocument> {
        const newShiftAssignment = await this.timeManagementService.createShiftAssignmentByPosition(dto);
        return newShiftAssignment
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Post('/shift-assignments/department')
    async createShiftAssignmentByDepartment(@Body() dto: CreateShiftAssignmentDtoDepartment): Promise<ShiftAssignmentDocument> {
        const newShiftAssignment = await this.timeManagementService.createShiftAssignmentByDepartment(dto);
        return newShiftAssignment
    }

    //
    //
    //

    @Public()
    @Get('/holidays')
    async getHolidays() {
        return await this.timeManagementService.getHolidays();
    }

    @Public()
    @Get('/holidays/:id')
    async getHolidayById(@Param('id') id: string) {
        return await this.timeManagementService.getHolidayById(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Post('/holidays')
    async createHoliday(@Body() dto: CreateHolidayDTO): Promise<HolidayDocument> {
        return await this.timeManagementService.createHoliday(dto);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('/holidays/:id')
    async updateHoliday(
        @Param('id') id: string,
        @Body() dto: UpdateHolidayDTO,
    ) {
        return await this.timeManagementService.updateHoliday(id, dto);
    }
    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Delete('/holidays/:id')
    async deleteHoliday(@Param('id') id: string) {
        return await this.timeManagementService.deleteHoliday(id);
    }

    //
    //
    //

    @Public()
    @Get('/shifts')
    async getAllShifts(): Promise<ShiftDocument[]> {
        return await this.timeManagementService.getAllShifts();
    }

    @Public()
    @Get('/shifts/:id')
    async getShift(@Param('id') id: string) {
        return await this.timeManagementService.getShift(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Post('/shifts')
    async createShift(@Body() dto: CreateShiftDto): Promise<ShiftDocument> {
        return await this.timeManagementService.createShift(dto);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Put('shifts/:id')
    async updateShift(
        @Param('id') id: string,
        @Body() dto: UpdateShiftDto,
    ): Promise<ShiftDocument> {
        return await this.timeManagementService.updateShift(id, dto);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Delete('shifts/:id')
    async deleteShift(@Param('id') id: string): Promise<ShiftDocument> {
        return await this.timeManagementService.deleteShift(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Get('shifts/expiring')
    async getAlmostExpiredShifts(): Promise<any> {
        return this.timeManagementService.getAlmostExpiredShifts(new Date());
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Get('shifts/expired')
    async getAllExpiredShifts(): Promise<ShiftAssignmentDocument[]> {
        return await this.timeManagementService.getAllExpiredShifts();
    }

    //
    //
    //

    @Public()
    @Get('/shift-type')
    async getAllShiftTypes(): Promise<ShiftTypeDocument[]> {
        return await this.timeManagementService.getAllShiftTypes();
    }

    @Public()
    @Get('/shift-type/:id')
    async getShiftType(@Param('id') id: string): Promise<ShiftTypeDocument> {
        return await this.timeManagementService.getShiftType(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Post('/shift-type')
    async createShiftType(@Body() dto: CreateShiftTypeDto): Promise<ShiftTypeDocument> {
        return await this.timeManagementService.createShiftType(dto);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Put('/shift-type/:id')
    async updateShiftType(@Param('id') id: string, @Body() data: UpdateShiftTypeDto): Promise<ShiftTypeDocument> {
        return await this.timeManagementService.updateShiftType(id, data);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Delete('/shift-type/:id')
    async deleteShiftType(@Param('id') id: string): Promise<ShiftTypeDocument> {
        return await this.timeManagementService.deleteShiftType(id);
    }

    // I want to define flexible and custom scheduling rules
    // (e.g., flex-in/flex-out hours, custom weekly patterns like 4 days on/3 off)
    // so that the organization can accommodate diverse work styles.

    @Public()
    @Get('schedule')
    async getAllSchedule(): Promise<ScheduleRuleDocument[]> {
        return await this.timeManagementService.getAllSchedule()
    }

    @Public() @Roles(SystemRole.HR_MANAGER)
    @Get('schedule/:id')
    async getSchedule(@Param('id') id: string): Promise<ScheduleRuleDocument> {
        return await this.timeManagementService.getSchedule(id)
    }

    @Public() @Roles(SystemRole.HR_MANAGER)
    @Roles(SystemRole.HR_MANAGER, SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Put('schedule/:id')
    async updateSchedule(@Param('id') id: string, @Body() data: UpdateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        return await this.timeManagementService.updateSchedule(id, data);
    }

    @Public() @Roles(SystemRole.HR_MANAGER)
    @Roles(SystemRole.HR_MANAGER, SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Post('schedule')
    async createSchedule(@Body() data: CreateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        return await this.timeManagementService.createSchedule(data);
    }

    @Public()
    @Roles(SystemRole.HR_MANAGER, SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Delete('schedule/:id')
    async deleteSchedule(@Param('id') id: string): Promise<ScheduleRuleDocument> {
        return await this.timeManagementService.deleteSchedule(id);
    }

    //
    //
    //

    @Public() @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST, SystemRole.DEPARTMENT_HEAD)
    @Get('/overtime')
    async getAllOvertimeRule(): Promise<OvertimeRuleDocument[]> {
        return await this.timeManagementService.getAllOvertimeRule();
    }

    @Public() @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST, SystemRole.DEPARTMENT_HEAD)
    @Get('overtime/:id')
    async getOvertimeRule(@Param('id') id: string): Promise<OvertimeRuleDocument> {
        return await this.timeManagementService.getOvertimeRule(id)
    }

    @Public() @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST)
    @Put('overtime/:id')
    async updateOvertimeRule(@Param('id') id: string, @Body() data: UpdateOvertimeRuleDto): Promise<OvertimeRuleDocument> {
        return await this.timeManagementService.updateOvertimeRule(id, data);
    }

    @Public() @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST)
    @Post('overtime')
    async createOvertimeRule(@Body() data: CreateOvertimeRuleDto): Promise<OvertimeRuleDocument> {
        const n = await this.timeManagementService.createOvertimeRule(data);
        return n
    }

    @Public() @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST)
    @Delete('overtime/:id')
    async deleteOvertimeRule(@Param('id') id: string): Promise<OvertimeRuleDocument> {
        return await this.timeManagementService.deleteOvertimeRule(id);
    }

    //
    //
    //

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('/attendance')
    async getAllAttendance(): Promise<AttendanceRecordDocument[]> {
        return await this.timeManagementService.getAllAttendance();
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('attendance/:id')
    async getAttendance(@Param('id') id: string): Promise<AttendanceRecordDocument> {
        return await this.timeManagementService.getAttendance(id)
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Put('attendance/:id')
    async updateAttendance(@Param('id') id: string, @Body() data: UpdateAttendanceRecordDto): Promise<AttendanceRecordDocument> {
        return await this.timeManagementService.updateAttendance(id, data);
    }

    @Public()
    //@Roles(SystemRole.HR_ADMIN,SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER,SystemRole.DEPARTMENT_HEAD)
    @Post('attendance')
    async createAttendance(@Body() data: CreateAttendanceRecordDto): Promise<AttendanceRecordDocument> {
        console.log('Received data:', data); // ADD THIS
        console.log('Employee ID:', data?.employeeId);
        const n = await this.timeManagementService.createAttendance(data);
        return n
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Delete('attendance/:id')
    async deleteAttendance(@Param('id') id: string): Promise<AttendanceRecordDocument> {
        return await this.timeManagementService.deleteAttendance(id);
    }

    //
    //
    //

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD) @Get('/lateness')
    async getAllLateness(): Promise<LatenessRuleDocument[]> {
        return await this.timeManagementService.getAllLateness();
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD) @Get('lateness/:id')
    async getLateness(@Param('id') id: string): Promise<LatenessRuleDocument> {
        return await this.timeManagementService.getLateness(id)
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Put('lateness/:id')
    async updateLateness(@Param('id') id: string, @Body() data: UpdateLatenessRuleDto): Promise<LatenessRuleDocument> {
        return await this.timeManagementService.updateLateness(id, data);
    }

    @Public()
    @Post('lateness')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    async createLateness(@Body() data: CreateLatenessRuleDto): Promise<LatenessRuleDocument> {
        const n = await this.timeManagementService.createLateness(data);
        return n
    }

    @Public()
    @Delete('lateness/:id')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    async deleteLateness(@Param('id') id: string): Promise<LatenessRuleDocument> {
        return await this.timeManagementService.deleteLateness(id);
    }

    //
    //
    //

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('/timeException')
    async getAllTimeException(): Promise<TimeExceptionDocument[]> {
        return await this.timeManagementService.getAllTimeException();
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('timeException/:id')
    async getTimeException(@Param('id') id: string): Promise<TimeExceptionDocument> {
        return await this.timeManagementService.getTimeException(id)
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Put('timeException/:id')
    async updateTimeException(@Param('id') id: string, @Body() data: UpdateTimeExceptionDto): Promise<TimeExceptionDocument> {
        return await this.timeManagementService.updateTimeException(id, data);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('timeException')
    async createTimeException(@Body() data: CreateTimeExceptionDto): Promise<TimeExceptionDocument> {
        const n = await this.timeManagementService.createTimeException(data);
        return n
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Delete('timeException/:id')
    async deleteTimeException(@Param('id') id: string): Promise<TimeExceptionDocument> {
        return await this.timeManagementService.deleteTimeException(id);
    }

    // US 14: Time Exception Approval Workflow
    // As a Line Manager/HR Admin, I want to review, approve, or reject attendance-related requests

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('timeException/:id/approve')
    async approveTimeException(@Param('id') id: string): Promise<TimeExceptionDocument> {
        return await this.timeManagementService.approveTimeException(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('timeException/:id/reject')
    async rejectTimeException(
        @Param('id') id: string,
        @Body('reason') reason?: string
    ): Promise<TimeExceptionDocument> {
        return await this.timeManagementService.rejectTimeException(id, reason);
    }

    //
    //
    //

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('/attendanceCorrection')
    async getAllAttendanceCorrection(): Promise<AttendanceCorrectionRequestDocument[]> {
        return await this.timeManagementService.getAllAttendanceCorrection();
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('attendanceCorrection/:id')
    async getAttendanceCorrection(@Param('id') id: string): Promise<AttendanceCorrectionRequestDocument> {
        return await this.timeManagementService.getAttendanceCorrection(id)
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Put('attendanceCorrection/:id')
    async updateAttendanceCorrection(@Param('id') id: string, @Body() data: UpdateAttendanceCorrectionRequestDto): Promise<AttendanceCorrectionRequestDocument> {
        return await this.timeManagementService.updateAttendanceCorrection(id, data);
    }

    @Public()
    @Post('attendanceCorrection')
    async createAttendanceCorrection(@Req() req, @Body() dto: CreateAttendanceCorrectionRequestDto): Promise<AttendanceCorrectionRequestDocument> {
        const id = req?.user?.id || dto.employeeId;
        return this.timeManagementService.createAttendanceCorrection(id, dto);
    }


    @Public()
    @Delete('attendanceCorrection/:id')
    async deleteAttendanceCorrection(@Param('id') id: string): Promise<AttendanceCorrectionRequestDocument> {
        return await this.timeManagementService.deleteAttendanceCorrection(id);
    }

    //
    //
    //

    @Roles(SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD, SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    @Get('attendanceCorrections/pending')
    getPending() {
        return this.timeManagementService.getPendingCorrectionsForManager();
    }

    // US 6, US 13: Attendance Correction Approval
    // As a Line Manager, I want to review and approve/reject correction requests

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('attendanceCorrections/approve/:id')
    async approveCorrectionRequest(@Param('id') id: string): Promise<AttendanceCorrectionRequestDocument> {
        return await this.timeManagementService.approveCorrectionRequest(id);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Post('attendanceCorrections/reject/:id')
    async rejectCorrectionRequest(@Param('id') id: string): Promise<AttendanceCorrectionRequestDocument> {
        return await this.timeManagementService.rejectCorrectionRequest(id);
    }

    // US 12: Repeated Lateness Handling
    // As an HR Admin/Manager, I want the system to flag repeated lateness for disciplinary tracking

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('employees/:employeeId/lateness-history')
    async getEmployeeLatenessHistory(@Param('employeeId') employeeId: string) {
        return await this.timeManagementService.getEmployeeLatenessHistory(employeeId);
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Get('reports/repeated-lateness')
    async getRepeatedLatenessReport() {
        return await this.timeManagementService.getRepeatedLatenessReport();
    }

    //
    //
    //

    @Public()
    @Get('/notification')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    async getAllNotification(): Promise<NotificationLogDocument[]> {
        return await this.timeManagementService.getAllNotification();
    }

    @Public()
    @Get('notification/:id')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    async getNotification(@Param('id') id: string): Promise<NotificationLogDocument> {
        return await this.timeManagementService.getNotification(id)
    }

    @Public()
    @Put('notification/:id')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    async updateNotification(@Param('id') id: string, @Body() data: UpdateNotificationLogDto): Promise<NotificationLogDocument> {
        return await this.timeManagementService.updateNotification(id, data);
    }

    @Public()
    @Post('notification')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    async createNotification(@Body() data: CreateNotificationLogDto): Promise<NotificationLogDocument> {
        const n = await this.timeManagementService.createNotification(data);
        return n
    }

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Delete('notification/:id')
    async deleteNotification(@Param('id') id: string): Promise<NotificationLogDocument> {
        return await this.timeManagementService.deleteNotification(id);
    }

    //As a System Admin/HR Admin
    // I want leave or time requests to escalate automatically
    // if not reviewed before the monthly payroll cut-off date so that payroll processing is not delayed.

    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Post('/escalate-pending-requests')
    async escalatePendingRequests(): Promise<{ escalatedCount: number }> {
        return await this.timeManagementService.autoEscalateRequests();
    }

    //
    //
    //



    //
    //
    //


    @Public()
    @Post('attendanceCorrection/submit')
    async submitAttendanceCorrection(@Body() data: CreateAttendanceCorrectionRequestDto, @Req() req): Promise<AttendanceCorrectionRequestDocument> {
        const employeeId = req?.user?.id || data.employeeId;
        return await this.timeManagementService.submitAttendanceCorrection(employeeId, data);
    }

    //
    //
    //


    @Public()
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD)
    @Patch('attendance/:id/punch')
    async addPunch(
        @Param('id') id: string,
        @Body() data: CreatePunchDto,
    ): Promise<AttendanceRecordDocument> {
        return this.timeManagementService.addPunchToAttendance(id, data);
    }

    //
    //
    //

    @Post('/cleanup-exceptions')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN)
    async cleanupAllExceptions(): Promise<{ success: boolean; count: number }> {
        const count = await this.timeManagementService.cleanupObsoleteExceptions();
        return { success: true, count };
    }
}