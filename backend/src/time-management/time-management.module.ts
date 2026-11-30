import { Module, forwardRef } from '@nestjs/common';
import { TimeManagementService } from './time-management.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import { PayrollConfigurationModule } from '../payroll-configuration/payroll-configuration.module';
import {
  NotificationLogSchema,
  NotificationLog,
} from './models/notification-log.schema';
import {
  AttendanceCorrectionRequestSchema,
  AttendanceCorrectionRequest,
} from './models/attendance-correction-request.schema';
import { ShiftTypeSchema, ShiftType } from './models/shift-type.schema';
import {
  ScheduleRuleSchema,
  ScheduleRule,
} from './models/schedule-rule.schema';
import {
  AttendanceRecordSchema,
  AttendanceRecord,
} from './models/attendance-record.schema';
import {
  TimeExceptionSchema,
  TimeException,
} from './models/time-exception.schema';
import {
  OvertimeRuleSchema,
  OvertimeRule,
} from './models/overtime-rule.schema';
import { ShiftSchema, Shift } from './models/shift.schema';
import {
  ShiftAssignmentSchema,
  ShiftAssignment,
} from './models/shift-assignment.schema';
import {
  LatenessRule,
  latenessRuleSchema,
} from './models/lateness-rule.schema';
import { HolidaySchema, Holiday } from './models/holiday.schema';
import { EmployeeSystemRole, EmployeeSystemRoleSchema } from '../employee-profile/models/employee-system-role.schema';

import { EmployeeProfile, EmployeeProfileSchema } from '../employee-profile/models/employee-profile.schema';
import { LeaveRequest, LeaveRequestSchema } from '../leaves/models/leave-request.schema';

import { ShiftsService } from './shifts/shifts.service';
import { ShiftsController } from './shifts/shifts.controller';
import { ShiftAssignmentsService } from './shift-assignments/shift-assignments.service';
import { ShiftAssignmentsController } from './shift-assignments/shift-assignments.controller';
import { WorkCalendarService } from './work-calendar/work-calendar.service';
import { WorkCalendarController } from './work-calendar/work-calendar.controller';
import { ScheduleRulesService } from './schedule-rules/schedule-rules.service';
import { ScheduleRulesController } from './schedule-rules/schedule-rules.controller';
import { ShiftTypesService } from './shift-types/shift-types.service';
import { ShiftTypesController } from './shift-types/shift-types.controller';
import { OvertimeService } from './overtime/overtime.service';
import { OvertimeController } from './overtime/overtime.controller';
import { LatenessRulesService } from './lateness-rules/lateness-rules.service';
import { LatenessRulesController } from './lateness-rules/lateness-rules.controller';
import { AttendanceService } from './attendance/attendance.service';
import { AttendanceController } from './attendance/attendance.controller';
import { TimeExceptionsService } from './time-exceptions/time-exceptions.service';
import { TimeExceptionsController } from './time-exceptions/time-exceptions.controller';
import { AttendanceCorrectionsService } from './attendance-corrections/attendance-corrections.service';
import { AttendanceCorrectionsController } from './attendance-corrections/attendance-corrections.controller';
import { NotificationsService } from './notifications/notifications.service';
import { NotificationsController } from './notifications/notifications.controller';

@Module({
  imports: [
    forwardRef(() => AuthModule),
    PayrollConfigurationModule,
    MongooseModule.forFeature([
      { name: NotificationLog.name, schema: NotificationLogSchema },
      {
        name: AttendanceCorrectionRequest.name,
        schema: AttendanceCorrectionRequestSchema,
      },
      { name: ShiftType.name, schema: ShiftTypeSchema },
      { name: ScheduleRule.name, schema: ScheduleRuleSchema },
      { name: AttendanceRecord.name, schema: AttendanceRecordSchema },
      { name: TimeException.name, schema: TimeExceptionSchema },
      { name: OvertimeRule.name, schema: OvertimeRuleSchema },
      { name: Shift.name, schema: ShiftSchema },
      { name: ShiftAssignment.name, schema: ShiftAssignmentSchema },
      { name: LatenessRule.name, schema: latenessRuleSchema },
      { name: Holiday.name, schema: HolidaySchema },
      { name: EmployeeProfile.name, schema: EmployeeProfileSchema },
      { name: LeaveRequest.name, schema: LeaveRequestSchema },
      { name: EmployeeSystemRole.name, schema: EmployeeSystemRoleSchema },
    ]),
  ],
  controllers: [
    ShiftsController,
    ShiftAssignmentsController,
    WorkCalendarController,
    ScheduleRulesController,
    ShiftTypesController,
    OvertimeController,
    LatenessRulesController,
    AttendanceController,
    TimeExceptionsController,
    AttendanceCorrectionsController,
    NotificationsController,
  ],
  providers: [
    TimeManagementService,
    ShiftsService,
    ShiftAssignmentsService,
    WorkCalendarService,
    ScheduleRulesService,
    ShiftTypesService,
    OvertimeService,
    LatenessRulesService,
    AttendanceService,
    TimeExceptionsService,
    AttendanceCorrectionsService,
    NotificationsService,
  ],
  exports: [TimeManagementService],
})
export class TimeManagementModule { }
