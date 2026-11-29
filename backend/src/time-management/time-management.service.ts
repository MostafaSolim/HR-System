import { BadRequestException, Injectable, NotFoundException, forwardRef, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { EmployeeProfile, EmployeeProfileDocument } from '../employee-profile/models/employee-profile.schema';
import { LeaveRequest, LeaveRequestDocument } from '../leaves/models/leave-request.schema';
import { LeaveStatus } from '../leaves/enums/leave-status.enum';
import { Holiday, HolidayDocument } from './models/holiday.schema';
import { AttendanceCorrectionReviewDto, CreateAttendanceCorrectionRequestDto, CreateAttendanceRecordDto, CreateHolidayDTO, CreateLatenessRuleDto, CreatePunchDto, CreateTimeExceptionDto, PunchDto, UpdateAttendanceCorrectionRequestDto, UpdateAttendanceRecordDto, UpdateHolidayDTO, UpdateLatenessRuleDto, UpdateTimeExceptionDto } from './dto/attendance.dto';
import { CreateShiftDto, CreateShiftTypeDto, UpdateShiftDto, UpdateShiftTypeDto } from './dto/shift.dto';
import { Shift, ShiftDocument } from './models/shift.schema';
import { ShiftAssignment, ShiftAssignmentDocument } from './models/shift-assignment.schema';
import { CreateShiftAssignmentDtoDepartment, CreateShiftAssignmentDtoEmployee, CreateShiftAssignmentDtoPosition, UpdateShiftAssignmentDtoDepartment, UpdateShiftAssignmentDtoEmployee, UpdateShiftAssignmentDtoPosition } from './dto/shiftassignment.dto';
import { CreateScheduleRuleDto, UpdateScheduleRuleDto } from './dto/schedule.dto';
import { ScheduleRule, ScheduleRuleDocument } from './models/schedule-rule.schema';
import { ShiftType, ShiftTypeDocument } from './models/shift-type.schema';
import { OvertimeRule, OvertimeRuleDocument } from './models/overtime-rule.schema';
import { CorrectionRequestStatus, PunchType, ShiftAssignmentStatus, TimeExceptionStatus, TimeExceptionType } from './enums';
import { CreateNotificationLogDto, CreateOvertimeRuleDto, UpdateNotificationLogDto, UpdateOvertimeRuleDto } from './dto/rules.dto';
import { AttendanceRecord, AttendanceRecordDocument, Punch } from "./models/attendance-record.schema";
import { TimeException, TimeExceptionDocument } from './models/time-exception.schema';
import { LatenessRule, LatenessRuleDocument } from './models/lateness-rule.schema';
import { AttendanceCorrectionRequest, AttendanceCorrectionRequestDocument } from './models/attendance-correction-request.schema';
import { NotificationLog, NotificationLogDocument } from './models/notification-log.schema';
import { PayrollConfigurationService } from '../payroll-configuration/payroll-configuration.service';

import { runTimeManagementSeeder } from './seed';
import { EmployeeSystemRole, EmployeeSystemRoleDocument } from '../employee-profile/models/employee-system-role.schema';
import { SystemRole } from '../employee-profile/enums/employee-profile.enums';

export function isWeekend(date: Date): boolean {
    const day = date.getDay(); // 0 = Sunday, 6 = Saturday, 1 = Monday... fahem?
    return day === 0 || day === 6;
}

export function isHoliday(date: Date, holidays: Date[]): boolean {
    return holidays.some(h => h.toDateString() === date.toDateString());
}

const overtimeRulesConfig = {
    'Standard Overtime': { multiplier: 1.5, minHours: 8, maxHours: 12 },
    'Weekend Overtime': { multiplier: 2, minHours: 0, maxHours: 16 },
    'Holiday Overtime': { multiplier: 3, minHours: 0, maxHours: 24 },
};

function buildDateFromTime(timeStr: string, date: Date): Date {
    const [hours, minutes] = timeStr.split(':').map(Number);

    const d = new Date(date);
    d.setHours(hours);
    d.setMinutes(minutes);
    d.setSeconds(0);
    d.setMilliseconds(0);
    return d;
}

function calculateLateness(punchIn: Date, shiftStart: Date, totalGrace: number): number {
    const graceEnd = new Date(shiftStart.getTime() + totalGrace * 60000);
    if (punchIn <= graceEnd)
        return 0;

    return Math.floor((punchIn.getTime() - graceEnd.getTime()) / 60000);
}


function detectMissedPunch(punches: PunchDto[]): { missed: boolean, reason: string } {
    if (!punches || punches.length === 0) {
        return { missed: true, reason: 'No punches for this day' };
    }

    const hasIn = punches.some(p => p.type === 'IN');
    const hasOut = punches.some(p => p.type === 'OUT');

    if (!hasIn && !hasOut) {
        return { missed: true, reason: 'Missing IN and OUT punches' };
    }
    if (!hasIn) {
        return { missed: true, reason: 'Missing IN punch' };
    }
    if (!hasOut) {
        return { missed: true, reason: 'Missing OUT punch' };
    }

    return { missed: false, reason: '' };
}

export function calculateOvertime(rule: OvertimeRuleDocument, date: Date, hoursWorked: number, holidays: Date[] = [],): number {
    if (!rule.active || !rule.approved) return 0;

    let multiplier = 1.0;
    let minHours = 0;

    switch (rule.name) {
        case 'Standard OT':
            multiplier = 1.5;
            minHours = 8;
            break;

        case 'Weekend OT':
            if (!isWeekend(date)) return 0;
            multiplier = 2;
            minHours = 0;
            break;

        case 'Holiday OT':
            if (!isHoliday(date, holidays)) return 0;
            multiplier = 3;
            minHours = 0;
            break;

        case 'Pre-approved OT':
            multiplier = 1.5;
            minHours = 0;
            break;

        default:
            return 0;
    }

    if (hoursWorked <= minHours) return 0;

    return (hoursWorked - minHours) * multiplier;
}

function combine(date: Date, time: string): Date {
    const [h, m] = time.split(':').map(Number);
    const d = new Date(date);
    d.setHours(h, m, 0, 0);
    return d;
}

function validateScheduleRulePattern(pattern: string) {

}

function roundTime(date: Date, intervalMinutes: number, mode: 'nearest' | 'ceil' | 'floor'): Date {
    const ms = intervalMinutes * 60 * 1000;
    const timestamp = date.getTime();

    let r: number;

    if (mode === 'nearest') { r = Math.round(timestamp / ms) * ms; }
    else if (mode === 'ceil') { r = Math.ceil(timestamp / ms) * ms; }
    else { r = Math.floor(timestamp / ms) * ms; }

    return new Date(r);
}

function shiftTimeToDate(punchDate: Date, timeStr: string): Date {
    const [hours, minutes] = timeStr.split(":").map(Number);
    const d = new Date(punchDate);
    d.setHours(hours, minutes, 0, 0);
    return d;
}

function isInGraceIn(punch: Punch, shiftStart: Date, snap: number): boolean {
    const punchTime = punch.time.getTime();
    const startTime = shiftStart.getTime();
    // Snap if within 'snap' mins before or 'snap' mins after
    return punch.type === PunchType.IN &&
        punchTime >= startTime - snap * 60_000 &&
        punchTime <= startTime + snap * 60_000;
}

function isInGraceOut(punch: Punch, shiftEnd: Date, snapOut: number): boolean {
    const punchTime = punch.time.getTime();
    const endTime = shiftEnd.getTime();
    // Snap if within 'snapOut' mins before or 'snapOut' mins after
    return punch.type === PunchType.OUT &&
        punchTime >= endTime - snapOut * 60_000 &&
        punchTime <= endTime + snapOut * 60_000;
}


@Injectable()
export class TimeManagementService {
    constructor(
        @InjectModel(Holiday.name) private holidayModel: Model<HolidayDocument>,
        @InjectModel(Shift.name) private readonly shiftModel: Model<ShiftDocument>,
        @InjectModel(ShiftAssignment.name) private readonly shiftAssignmentModel: Model<ShiftAssignmentDocument>,
        @InjectModel(ScheduleRule.name) private readonly scheduleRuleModel: Model<ScheduleRuleDocument>,
        @InjectModel(ShiftType.name) private readonly shiftTypeModel: Model<ShiftTypeDocument>,
        @InjectModel(OvertimeRule.name) private readonly overtimeModel: Model<OvertimeRuleDocument>,
        @InjectModel(AttendanceRecord.name) private readonly attendanceRecordModel: Model<AttendanceRecordDocument>,
        @InjectModel(TimeException.name) private readonly timeExceptionModel: Model<TimeExceptionDocument>,
        @InjectModel(LatenessRule.name) private readonly latenessRuleModel: Model<LatenessRuleDocument>,
        @InjectModel(AttendanceCorrectionRequest.name) private readonly attendanceCorrectionModel: Model<AttendanceCorrectionRequestDocument>,
        @InjectModel(NotificationLog.name) private readonly notificationModel: Model<NotificationLogDocument>,
        @InjectModel(EmployeeSystemRole.name) private readonly employeeSystemRoleModel: Model<EmployeeSystemRoleDocument>,
        @InjectModel(EmployeeProfile.name) private readonly employeeProfileModel: Model<EmployeeProfileDocument>,
        @InjectModel(LeaveRequest.name) private readonly leaveRequestModel: Model<LeaveRequestDocument>,
        @Inject(forwardRef(() => PayrollConfigurationService))
        private readonly payrollConfigService: PayrollConfigurationService,
    ) { }

    async applyHRRulesToPunches(punches: PunchDto[], shift: Shift): Promise<Punch[]> {
        // BR-TM-11 The system must allow multiple punches per day, or alternatively use first in/last out. 
        if (!punches || punches.length === 0) return punches;

        // Ensure shift is not null and active
        if (!shift || !shift.active) return punches;

        // Initialize grace periods, defaulting to 0 if not provided
        let snapIn = shift.graceInMinutes ?? 0;
        let snapOut = shift.graceOutMinutes ?? 0;

        // Fetch active lateness rules
        const activeLateness = await this.latenessRuleModel.find({ active: true }).exec();

        // If multiple lateness rules are found, set the most recent active rule
        if (activeLateness.length > 1) {
            await this.setActiveMostRecentLatenessRule();
        }

        // If there are any active lateness rules, apply their grace period
        if (activeLateness.length > 0) {
            const latenessRule = activeLateness[0];  // Assuming you want the first active lateness rule
            snapIn += latenessRule.gracePeriodMinutes;  // Apply grace period to snapIn
            snapOut += latenessRule.gracePeriodMinutes; // Apply grace period to snapOut
        }

        // Initialize the result by copying and ensuring Date objects
        let result: Punch[] = punches.map(p => ({
            type: p.type,
            time: new Date(p.time)
        }));

        // Set reference date for the punches
        const referenceDate = result[0]?.time || new Date();

        // Calculate shift start and end time
        const shiftStart = shiftTimeToDate(referenceDate, shift.startTime);
        const shiftEnd = this.getShiftEnd(shift, referenceDate);

        // Ensure shift start and end times are valid
        if (isNaN(shiftStart.getTime()) || isNaN(shiftEnd.getTime())) {
            throw new Error('Invalid shift start or end time');
        }

        // Apply grace period rules to each punch
        for (let p of result) {
            if (isInGraceIn(p, shiftStart, snapIn)) {
                p.time = new Date(shiftStart);  // Adjust punch time to shift start if in grace period
            }
            if (isInGraceOut(p, shiftEnd, snapOut)) {
                p.time = new Date(shiftEnd);  // Adjust punch time to shift end if in grace period
            }
        }

        return result;
    }

    private async evaluateInPunchAgainstShift(
        punchIn: Date,
        shift: ShiftDocument,
        date: Date
    ): Promise<{
        isLate: boolean;
        lateMinutes: number;
        graceEndTime: Date;
    }> {
        // base grace from shift
        let graceInMinutes = shift.graceInMinutes ?? 0;

        // add lateness rule grace
        const latenessRule = await this.latenessRuleModel.findOne({ active: true });
        if (latenessRule) {
            graceInMinutes += latenessRule.gracePeriodMinutes;
        }

        // build shift start for this date
        const shiftStart = this.buildDateFromTime(shift.startTime, date);

        // end of grace window
        const graceEndTime = new Date(
            shiftStart.getTime() + graceInMinutes * 60_000
        );

        // calculate lateness
        if (punchIn <= graceEndTime) {
            return {
                isLate: false,
                lateMinutes: 0,
                graceEndTime,
            };
        }

        const lateMinutes = Math.floor(
            (punchIn.getTime() - graceEndTime.getTime()) / 60_000
        );

        return {
            isLate: true,
            lateMinutes,
            graceEndTime,
        };
    }



    private computeTotalMinutes(punches: Punch[]): number {
        if (!punches || punches.length < 2) return 0;

        // Sort punches by time
        const sorted = [...punches].sort(
            (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime()
        );

        let totalMinutes = 0;
        let lastIn: Date | null = null;

        for (const punch of sorted) {
            if (punch.type === 'IN') {
                lastIn = new Date(punch.time);
            }

            if (punch.type === 'OUT' && lastIn) {
                const diff =
                    (new Date(punch.time).getTime() - lastIn.getTime()) / 60000;
                if (diff > 0) {
                    totalMinutes += diff;
                }
                lastIn = null;
            }
        }

        return Math.floor(totalMinutes);
    }



    async recalcAllShiftStatuses(): Promise<void> {
        const all = await this.shiftAssignmentModel.find();
        for (const bro of all) {
            await this.handleShiftAssignment(bro);
            await this.handleShiftStatus(bro);
            await bro.save();
        }
    }

    async handleShiftStatus(assignment: ShiftAssignmentDocument, referenceDate: Date = new Date()): Promise<ShiftAssignmentDocument> {

        const cancelled = ShiftAssignmentStatus.CANCELLED;
        const expired = ShiftAssignmentStatus.EXPIRED;
        const pending = ShiftAssignmentStatus.PENDING;
        const approved = ShiftAssignmentStatus.APPROVED;
        const now = referenceDate;

        if (assignment.status === cancelled)
            return assignment;

        if (!assignment.startDate)
            throw new BadRequestException('Shift assignment must have startDate');

        if (!assignment.endDate) { //3ashan yshoof law ongoing :)

            if (assignment.startDate > now)
                assignment.status = pending;
            else
                assignment.status = approved;
            return assignment;
        }

        if (assignment.startDate >= assignment.endDate)
            throw new BadRequestException('Shift startDate must be before endDate');

        if (assignment.endDate < now) {
            assignment.status = expired;
            return assignment;
        }

        if (assignment.startDate > now) {
            assignment.status = pending;
            return assignment;
        }

        if (assignment.startDate <= now && assignment.endDate >= now) {
            assignment.status = approved;
            return assignment;
        }

        return assignment;
    }

    async getAllLateness(): Promise<LatenessRuleDocument[]> {
        const all = await this.latenessRuleModel.find().exec();
        if (all.length > 0) {
            await this.setActiveMostRecentLatenessRule();
        }
        return all;
    }


    async calculateDeduction(lateMinutes: number, ratePerMinute: number): Promise<number> {
        return lateMinutes * ratePerMinute;
    }

    async handleDeletingShiftAssignments(startDate: Date, endDate: Date,
        options: {
            departmentId?: string,
            employeeId?: string,
            positionId?: string,
            shiftId?: string
        } = {}): Promise<{ deletedCount: number }> {
        const start = new Date(startDate);
        const end = new Date(endDate);

        const query: any = {
            $or: [
                { startDate: { $gte: start, $lte: end } },
                { endDate: { $gte: start, $lte: end } },
                { startDate: { $lte: start }, endDate: { $gte: end } },
                { startDate: { $lte: start }, endDate: { $gte: end } }
            ]
        };

        // Add optional filters
        if (options.departmentId) {
            query.departmentId = new Types.ObjectId(options.departmentId);
        }
        if (options.employeeId) {
            query.employeeId = new Types.ObjectId(options.employeeId);
        }
        if (options.positionId) {
            query.positionId = new Types.ObjectId(options.positionId);
        }
        if (options.shiftId) {
            query.shiftId = new Types.ObjectId(options.shiftId);
        }

        // Find all overlapping assignments
        const overlappingAssignments = await this.shiftAssignmentModel.find(query);

        if (overlappingAssignments.length === 0) {
            return { deletedCount: 0 };
        }

        // Delete the assignments
        const result = await this.shiftAssignmentModel.deleteMany({ _id: { $in: overlappingAssignments.map(a => a._id) } });


        // Log the deletions (optional)
        console.log(`Deleted ${result.deletedCount} shift assignments overlapping with date range ${startDate.toISOString()} to ${endDate.toISOString()}`);

        return { deletedCount: result.deletedCount };
    }

    async handleShiftAssignment(bro: ShiftAssignmentDocument): Promise<ShiftAssignmentDocument> {
        const now = new Date();

        if (bro.status === ShiftAssignmentStatus.CANCELLED)
            return bro;

        if (!bro.startDate)
            throw new BadRequestException('Shift assignment must have startDate');

        if (bro.startDate >= bro.endDate)
            throw new BadRequestException('Shift start date must be before end date');

        const query: any = {
            employeeId: bro.employeeId,
            _id: { $ne: bro._id },
            status: { $ne: ShiftAssignmentStatus.CANCELLED }, // Ignore cancelled
            $or: [
                { endDate: { $gte: bro.startDate } },
                { endDate: null } // Existing open-ended assignment
            ]
        };

        // If the new assignment has an end date, we must also check that the existing assignment starts before the new one ends
        if (bro.endDate) {
            query.startDate = { $lte: bro.endDate };
        }

        const overlaps = await this.shiftAssignmentModel.findOne(query);

        if (bro.endDate < now)
            bro.status = ShiftAssignmentStatus.EXPIRED;
        else if (bro.startDate > now)
            bro.status = ShiftAssignmentStatus.PENDING;
        else
            bro.status = ShiftAssignmentStatus.APPROVED;
        return bro;
    }


    //
    //
    //

    /*defineTimeManagementPermissions(definitions: { action: string; allowedRoles: string[] }[]) {
        definitions.forEach(def => {
            this.permissions[def.action] = def.allowedRoles;
        });
        return this.permissions; // return current state
    }*/

    //
    //
    //

    async getHolidayById(id: string): Promise<HolidayDocument> {
        const holiday = await this.holidayModel.findById(id).exec();
        if (!holiday) {
            throw new NotFoundException('Holiday with id ${id} not found');
        }
        return holiday;
    }

    async getHolidays(): Promise<HolidayDocument[]> {
        return await this.holidayModel.find().exec();
    }

    async updateHoliday(id: string, dto: UpdateHolidayDTO): Promise<HolidayDocument> {
        const updatedHoliday = await this.holidayModel
            .findByIdAndUpdate(id, dto, { new: true })
            .exec();

        if (!updatedHoliday) {
            throw new NotFoundException('Holiday with id ${id} not found');
        }

        return updatedHoliday;
    }

    async deleteHoliday(id: string): Promise<HolidayDocument> {
        const deletedHoliday = await this.holidayModel.findByIdAndDelete(id).exec();
        if (!deletedHoliday) {
            throw new NotFoundException(`Holiday with id ${id} not found`);
        }
        return deletedHoliday;
    }

    //
    //
    //

    async findAllByDepartment(): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentModel.find({ departmentId: { $ne: null } }).exec();
    }

    async findAllByEmployee(): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentModel.find({ employeeId: { $ne: null } }).exec();
    }

    async findAllByPosition(): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentModel.find({ positionId: { $ne: null } }).exec();
    }

    async findAllShiftAssignments(): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentModel.find().exec();
    }

    //
    //
    //

    async getAllShifts(): Promise<ShiftDocument[]> {
        return this.shiftModel.find().exec();
    }

    async getShift(id: string | Types.ObjectId): Promise<ShiftDocument> {
        const idStr = id.toString();

        if (!mongoose.Types.ObjectId.isValid(idStr))
            throw new NotFoundException(`Shift with id ${idStr} not found`);

        const shift = await this.shiftModel.findById(idStr).exec();

        if (!shift)
            throw new NotFoundException(`Shift with id ${idStr} not found`);

        return shift;
    }

    async getAlmostExpiredShifts(beforeDate: Date) {
        const shiftAssignments = await this.shiftAssignmentModel.find({
            status: { $ne: ShiftAssignmentStatus.EXPIRED },
        });

        // Check for shifts expiring in the next 3 days (or already expired but not yet processed)
        // Default threshold is 3 days from the reference date
        const thresholdDate = new Date(beforeDate);
        thresholdDate.setDate(thresholdDate.getDate() + 3);

        const almostExpiredShifts = shiftAssignments.filter(s => {
            if (!s.endDate) {
                return false;
            }

            // Return true if endDate is before the threshold (i.e. expiring soon or already expired)
            return s.endDate <= thresholdDate;
        });

        // Create notifications for ALL admins
        const adminRoles = await this.employeeSystemRoleModel.find({
            roles: { $in: [SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN] }
        }).select('employeeProfileId').lean();

        const adminIds = [...new Set(adminRoles.map(r => r.employeeProfileId))];

        for (const shiftA of almostExpiredShifts) {
            const message = `Shift Assignment with ID ${shiftA._id} for employee ${shiftA.employeeId} is set to expire on ${shiftA.endDate?.toDateString()}. Please take action.`;

            // Notify Employee
            await this.createNotification({
                to: shiftA.employeeId,
                type: 'SHIFT_NEAR_EXPIRY',
                message: "Your shift assignment is ending soon.",
            });

            // Notify Admins
            for (const adminId of adminIds) {
                await this.createNotification({
                    to: adminId,
                    type: 'SHIFT_NEAR_EXPIRY',
                    message: message,
                });
            }
        }

        return almostExpiredShifts;
    }

    async getIgnoredCorrectionRequests(beforeDate: Date) {
        // Find all correction requests that are not in a final state
        const attendanceCorrections = await this.attendanceCorrectionModel
            .find({
                status: { $ne: CorrectionRequestStatus.APPROVED }, // Use your actual status enum
            })
            .lean(); // Use lean for better performance since we just need data

        // Check which ones have been pending for too long
        const ignored = attendanceCorrections.filter(request => {
            // Extract creation date from ObjectId
            const createdAt = request._id.getTimestamp();

            // Calculate how many days old this request is
            const daysSinceCreation = Math.floor(
                (Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24)
            );

            // Define your threshold (e.g., 3 days)
            const thresholdDays = 3;

            // Check if the request is older than threshold AND still pending
            const isTooOld = daysSinceCreation >= thresholdDays;
            const isStillPending = request.status === CorrectionRequestStatus.SUBMITTED; // Or whatever your "pending" status is

            return isTooOld && isStillPending;
        });

        // Create notifications for ALL admins
        const adminRoles = await this.employeeSystemRoleModel.find({
            roles: { $in: [SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN] }
        }).select('employeeProfileId').lean();

        const adminIds = [...new Set(adminRoles.map(r => r.employeeProfileId))];

        for (const request of ignored) {
            // Extract creation date for the message
            const createdAt = request._id.getTimestamp();
            const daysOld = Math.floor(
                (Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24)
            );

            const message = `Attendance Correction Request ${request._id} submitted ${daysOld} days ago (on ${createdAt.toDateString()}) is still pending. Please review it.`;

            // Notify Employee (the one who submitted the request)
            await this.createNotification({
                to: request.employeeId,
                type: 'IGNORED_ATTENDANCE_CORRECTION_REQUEST',
                message: "Your attendance correction request has been pending for too long!",
            });

            // Notify Admins
            for (const adminId of adminIds) {
                await this.createNotification({
                    to: adminId,
                    type: 'IGNORED_ATTENDANCE_CORRECTION_REQUEST',
                    message: message,
                });
            }
        }

        return ignored;
    }

    async getAllExpiredShifts(): Promise<ShiftAssignmentDocument[]> {
        const today = new Date();
        const expiredAssignments = await this.shiftAssignmentModel.find({
            endDate: { $lt: today },
            status: { $in: [ShiftAssignmentStatus.APPROVED, ShiftAssignmentStatus.PENDING] },
        }).populate('shiftId').exec();

        for (const assignment of expiredAssignments) {
            assignment.status = ShiftAssignmentStatus.EXPIRED;
            await assignment.save();
        }

        return expiredAssignments;
    }


    async createShift(dto: CreateShiftDto): Promise<ShiftDocument> {
        const newShift = new this.shiftModel(dto);

        this.validateShiftTimes(newShift.startTime, newShift.endTime);

        if (newShift.graceInMinutes && newShift.graceInMinutes < 0)
            throw new NotFoundException('Grace in minutes must be non-negative');

        if (newShift.graceOutMinutes && newShift.graceOutMinutes < 0)
            throw new NotFoundException('Grace out minutes must be non-negative');


        return newShift.save();
    }

    private validateShiftTimes(startTime: string, endTime: string): void {
        const format = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;
        if (!format.test(startTime) || !format.test(endTime) || startTime === endTime) {
            throw new BadRequestException('Shift times must be distinct and use HH:mm format');
        }
    }

    async updateShift(id: string, dto: UpdateShiftDto): Promise<ShiftDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException(`Shift with id ${id} not found`);
        this.validateShiftTimes(dto.startTime, dto.endTime);
        const u = await this.shiftModel.findByIdAndUpdate(id, dto, { new: true });
        if (!u)
            throw new NotFoundException(`Shift with id ${id} not found`);
        return u
    }

    async deleteShift(id: string): Promise<ShiftDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Shift with id ${id} not found');
        const d = await this.shiftModel.findByIdAndDelete(id)
        if (!d)
            throw new NotFoundException('Shift with id ${id} not found');
        return d;
    }

    async createHoliday(data: CreateHolidayDTO): Promise<HolidayDocument> {
        let newHoliday = new this.holidayModel(data);
        if (newHoliday.endDate && newHoliday.endDate < newHoliday.startDate)
            throw new BadRequestException('Holiday end date must be on or after its start date');

        return newHoliday.save();
    }

    // ===========================================
    //          shift assignment w keda
    // ===========================================

    async cancelShiftAssignment(id: string): Promise<ShiftAssignmentDocument> {
        const bro = await this.shiftAssignmentModel.findById(id);
        if (!bro)
            throw new NotFoundException('Shift assignment not found');

        bro.status = ShiftAssignmentStatus.CANCELLED;
        return bro.save();
    }

    async approveShiftAssignment(id: string): Promise<ShiftAssignmentDocument> {
        const bro = await this.shiftAssignmentModel.findById(id);
        if (!bro)
            throw new NotFoundException('Shift assignment not found');

        bro.status = ShiftAssignmentStatus.APPROVED;
        return bro.save();
    }


    //
    //
    //

    async getShiftAssignmentByDepartment(d: string): Promise<ShiftAssignmentDocument[]> {
        const s = await this.shiftAssignmentModel
            .find({ departmentId: new Types.ObjectId(d) })
            .populate('shiftId');

        for (const bro of s) {
            await this.handleShiftAssignment(bro);
            await this.handleShiftStatus(bro)
            await bro.save();
        }
        return s
    }

    async getShiftAssignmentByEmployee(d: string): Promise<ShiftAssignmentDocument[]> {
        const s = await this.shiftAssignmentModel
            .find({ employeeId: new Types.ObjectId(d) })
            .populate('shiftId');

        for (const bro of s) {
            await this.handleShiftAssignment(bro);
            await this.handleShiftStatus(bro)
            await bro.save();
        }
        return s
    }

    async getShiftAssignmentByPosition(d: string): Promise<ShiftAssignmentDocument[]> {
        const s = await this.shiftAssignmentModel
            .find({ positionId: new Types.ObjectId(d) })
            .populate('shiftId');

        for (const bro of s) {
            await this.handleShiftAssignment(bro);
            await this.handleShiftStatus(bro)
            await bro.save();
        }
        return s
    }

    //
    //
    //

    async getShiftAssignmentsByStatus(status: ShiftAssignmentStatus) {
        return this.shiftAssignmentModel.find({ status }).populate('shiftId');
    }


    //
    //
    //



    //
    //
    //

    async createShiftAssignmentByDepartment(shiftData: CreateShiftAssignmentDtoDepartment): Promise<ShiftAssignmentDocument> {
        let bro = new this.shiftAssignmentModel(shiftData);
        if (!bro) throw new NotFoundException('Could not create shift assignment for this employee');
        await this.handleShiftAssignment(bro);
        return bro.save();
    }

    async createShiftAssignmentByEmployee(dto: CreateShiftAssignmentDtoEmployee): Promise<ShiftAssignmentDocument> {
        try {
            // Validate that we have required fields
            if (!dto.employeeId) {
                throw new BadRequestException('employeeId is required');
            }
            if (!dto.shiftId) {
                throw new BadRequestException('shiftId is required');
            }
            if (!dto.startDate) {
                throw new BadRequestException('startDate is required');
            }

            const assignment = new this.shiftAssignmentModel({
                employeeId: new Types.ObjectId(dto.employeeId),
                shiftId: new Types.ObjectId(dto.shiftId),
                scheduleRuleId: dto.scheduleRuleId
                    ? new Types.ObjectId(dto.scheduleRuleId)
                    : undefined,
                startDate: dto.startDate, // ✅ Date
                endDate: dto.endDate,
                status: dto.status ?? ShiftAssignmentStatus.PENDING,
            });

            // 🔴 IMPORTANT: call AFTER full document creation
            await this.handleShiftAssignment(assignment);

            return assignment.save();
        } catch (error) {
            console.error('Error creating shift assignment by employee:', error);
            if (error.name === 'BadRequestException') {
                throw error;
            }
            throw new BadRequestException(`Failed to create shift assignment: ${error.message}`);
        }
    }


    async createShiftAssignmentByPosition(shiftData: CreateShiftAssignmentDtoPosition): Promise<ShiftAssignmentDocument> {
        const bro = new this.shiftAssignmentModel(shiftData);
        if (!bro) throw new NotFoundException('Could not create shift assignment for this position');
        await this.handleShiftAssignment(bro);
        return bro.save();
    }

    //
    //
    //

    async updateShiftAssignmentByDepartment(id: string, updateData: UpdateShiftAssignmentDtoEmployee): Promise<ShiftAssignmentDocument[]> {
        if (!Types.ObjectId.isValid(id))
            throw new Error('Invalid department ID');

        const result = await this.shiftAssignmentModel.updateMany({ departmentId: new Types.ObjectId(id) }, updateData);

        if (result.matchedCount === 0)
            throw new Error('Shift assignment not found');

        const updatedDocs = await this.shiftAssignmentModel.find({ departmentId: new Types.ObjectId(id) });

        for (const doc of updatedDocs) {
            await this.handleShiftAssignment(doc);
            await doc.save();
        }

        return updatedDocs;
    }

    async updateShiftAssignmentByEmployee(id: string, updateData: UpdateShiftAssignmentDtoEmployee): Promise<ShiftAssignmentDocument[]> {
        if (!Types.ObjectId.isValid(id))
            throw new Error('Invalid employee ID');

        const result = await this.shiftAssignmentModel.updateMany({ employeeId: new Types.ObjectId(id) }, updateData);

        if (result.matchedCount === 0)
            throw new Error('Shift assignment not found');

        const updatedDocs = await this.shiftAssignmentModel.find({ employeeId: new Types.ObjectId(id) });

        for (const doc of updatedDocs) {
            await this.handleShiftAssignment(doc);
            await doc.save();
        }

        return updatedDocs;
    }


    async updateShiftAssignmentByPosition(id: string, updateData: UpdateShiftAssignmentDtoPosition): Promise<ShiftAssignmentDocument[]> {
        if (!Types.ObjectId.isValid(id))
            throw new Error('Invalid Position ID');

        const result = await this.shiftAssignmentModel.updateMany({ positionId: new Types.ObjectId(id) }, updateData);

        if (result.matchedCount === 0)
            throw new Error('Shift assignment not found');

        const updatedDocs = await this.shiftAssignmentModel.find({ positionId: new Types.ObjectId(id) });

        for (const doc of updatedDocs) {
            await this.handleShiftAssignment(doc);
            await doc.save();
        }

        return updatedDocs;
    }

    //
    //
    //

    async deleteShiftAssignmentByEmployee(id: string): Promise<ShiftAssignmentDocument> {
        if (!Types.ObjectId.isValid(id)) { throw new Error('Invalid employee ID'); }
        const objectId = new Types.ObjectId(id);
        const deleted = await this.shiftAssignmentModel.findOneAndDelete(objectId);

        if (!deleted) throw new NotFoundException('Shift not found for this employee')

        return deleted;
    }

    async deleteShiftAssignmentByPosition(id: string): Promise<ShiftAssignmentDocument> {
        if (!Types.ObjectId.isValid(id)) { throw new Error('Invalid position ID'); }

        const objectId = new Types.ObjectId(id);
        const deletedShift = await this.shiftAssignmentModel.findOneAndDelete(objectId);

        if (!deletedShift) { throw new NotFoundException('Shift not found for this position') }

        return deletedShift;
    }

    async deleteShiftAssignmentByDepartment(id: string): Promise<ShiftAssignmentDocument> {
        if (!Types.ObjectId.isValid(id)) { throw new Error('Invalid department ID') }

        const objectId = new Types.ObjectId(id);
        const deletedShift = await this.shiftAssignmentModel.findOneAndDelete(objectId);

        if (!deletedShift) { throw new NotFoundException('Shift not found for this department') }

        return deletedShift;
    }

    // As an HR Manager
    // I want to define flexible and custom scheduling rules
    // (e.g., flex-in/flex-out hours, custom weekly patterns like 4 days on/3 off)
    // so that the organization can accommodate diverse work styles.

    async getAllSchedule(): Promise<ScheduleRuleDocument[]> {
        return this.scheduleRuleModel
            .find().exec();
    }

    async getSchedule(id: string): Promise<ScheduleRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Schedule with id ${id} not found');
        let schedule = await this.scheduleRuleModel.findById(id).exec();
        if (!schedule)
            throw new NotFoundException('Schedule with id ${id} not found');
        return schedule
    }

    async createSchedule(data: CreateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        const bro = new this.scheduleRuleModel(data);
        validateScheduleRulePattern(bro.pattern);
        return await bro.save();
    }

    async updateSchedule(id: string, updateData: UpdateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Schedule with id ${id} not found');

        const updated = await this.scheduleRuleModel.findByIdAndUpdate(id, updateData, { new: true });
        if (!updated) { throw new Error('Scheuld not found'); }
        validateScheduleRulePattern(updated.pattern);
        return updated;
    }

    async deleteSchedule(id: string): Promise<ScheduleRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Schedule with id ${id} not found');

        const deleted = await this.scheduleRuleModel.findByIdAndDelete(id);
        if (!deleted) { throw new NotFoundException('Schedule not found') }
        return deleted
    }

    //
    //
    //

    async getAllShiftTypes(): Promise<ShiftTypeDocument[]> {
        return this.shiftTypeModel.find().exec();
    }

    async getShiftType(id: string): Promise<ShiftTypeDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('ShiftType with id ${id} not found');
        const shiftType = await this.shiftTypeModel.findById(id)
        if (!shiftType)
            throw new NotFoundException('ShiftType with id ${id} not found');
        return shiftType;
    }

    async createShiftType(data: CreateShiftTypeDto): Promise<ShiftTypeDocument> {
        const bro = new this.shiftTypeModel(data);
        return await bro.save();
    }

    async updateShiftType(id: string, data: UpdateShiftTypeDto): Promise<ShiftTypeDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('ShiftType with id ${id} not found');
        const updatedShiftType = await this.shiftTypeModel.findByIdAndUpdate(id, data, { new: true })
        if (!updatedShiftType)
            throw new NotFoundException('ShiftType with id ${id} not found');
        return updatedShiftType;
    }

    async deleteShiftType(id: string): Promise<ShiftTypeDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('ShiftType with id ${id} not found');
        const deletedShiftType = await this.shiftTypeModel.findByIdAndDelete(id)
        if (!deletedShiftType)
            throw new NotFoundException('ShiftType with id ${id} not found');
        return deletedShiftType;
    }

    //
    //
    //

    async getAllOvertimeRule(): Promise<OvertimeRuleDocument[]> {
        return this.overtimeModel.find().exec();
    }

    async getOvertimeRule(id: string): Promise<OvertimeRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Overtime thing with id ${id} not found');
        const type = await this.overtimeModel.findById(id)
        if (!type) throw new NotFoundException('Overtime thing with id ${id} not found');
        return type;
    }

    async getOvertimeRuleCalculation(type: OvertimeRuleDocument, employeeId: string): Promise<number> {
        if (!type) throw new NotFoundException('Overtime thing with id ${id} not found');
        const attendance = await this.getEmployeeAttendanceRecord(employeeId)
        if (!attendance)
            throw new NotFoundException("I hate seeing errors brdo, Employee has no attendance???")
        const n = attendance.totalWorkMinutes / 60
        const attendanceDate = attendance.punches[0]?.time;
        const res = calculateOvertime(type, attendanceDate, n);
        return res
    }

    //
    //
    //

    async getEmployeeAttendanceRecord(employeeId: string): Promise<AttendanceRecordDocument> {
        const objectId = new Types.ObjectId(employeeId);
        const attendance = await this.attendanceRecordModel
            .findOne({ objectId }).exec();

        if (!attendance) {
            console.log("No attendance record found for this employee");
            throw new NotFoundException("No attendance record found for this employee");
        }

        console.log("Attendance record:", attendance);
        return attendance;
    }

    //
    //
    //

    async createOvertimeRule(data: CreateOvertimeRuleDto): Promise<OvertimeRuleDocument> {
        const bro = new this.overtimeModel(data);
        return await bro.save();
    }

    async updateOvertimeRule(id: string, data: UpdateOvertimeRuleDto): Promise<OvertimeRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Overtime thing with id ${id} not found');
        const updated = await this.overtimeModel.findByIdAndUpdate(id, data, { new: true })
        if (!updated) throw new NotFoundException('Overtime thing with id ${id} not found');

        return updated;
    }

    async deleteOvertimeRule(id: string): Promise<OvertimeRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Overtime thing with id ${id} not found');
        const deleted = await this.overtimeModel.findByIdAndDelete(id)
        if (!deleted) throw new NotFoundException('Overtime thing with id ${id} not found');

        return deleted;
    }

    //
    //
    //

    async getAllAttendance(): Promise<AttendanceRecordDocument[]> {
        return this.attendanceRecordModel.find().exec();
    }

    async getAttendance(id: string): Promise<AttendanceRecordDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('attendance record with id ${id} not found');

        const record = await this.attendanceRecordModel.findById(id).exec();
        if (!record)
            throw new NotFoundException('attendance record with id ${id} not found');

        return record;
    }

    async getShiftEmployee(employeeId: Types.ObjectId): Promise<ShiftDocument> {
        const s = await this.shiftModel.findOne({ employeeId }).exec();
        console.log("this is the shift currently btw", s);
        return s;
    }


    async createAttendance(data: CreateAttendanceRecordDto): Promise<AttendanceRecordDocument> {
        try {
            if (!data.punches || data.punches.length === 0) {
                throw new BadRequestException('At least one punch is required');
            }

            // Sort punches by time
            const sortedPunches = [...data.punches].sort((a, b) =>
                new Date(a.time).getTime() - new Date(b.time).getTime()
            );

            // Use the FIRST punch time to determine the date
            const firstPunchTime = new Date(sortedPunches[0].time);
            const attendanceDate = new Date(firstPunchTime);
            attendanceDate.setHours(0, 0, 0, 0);

            console.log(`Creating attendance for employee ${data.employeeId} on date: ${attendanceDate.toDateString()}`);

            // Get shift assignment for employee on this date
            const { assignment } = await this.getShiftForEmployeeOnDate(
                new Types.ObjectId(data.employeeId),
                attendanceDate
            );

            // Finding the shift OF the shiftassignment
            // potato represents the Shift document linked to the Assignment
            const potato = assignment ? (assignment.shiftId as unknown as ShiftDocument) : null;
            if (!potato) {
                console.warn(`No shift found for employee ${data.employeeId} on ${attendanceDate.toDateString()}`);
                // Check if it's a holiday
                const isHoliday = await this.isDateHoliday(attendanceDate);
                if (isHoliday) {
                    console.log(`Date ${attendanceDate.toDateString()} is a holiday`);
                }
            }

            // Ensure all punch times are Date objects (using sorted punches)
            const punchesToProcess: PunchDto[] = sortedPunches.map(p => ({
                ...p,
                time: new Date(p.time)
            }));

            // Apply HR rules to punches if shift exists (now using potato)
            const normalizedPunches = (punchesToProcess.length && potato)
                ? await this.applyHRRulesToPunches(punchesToProcess, potato)
                : (punchesToProcess || []);

            // Calculate total work minutes
            const totalWorkMinutes = normalizedPunches.length ? this.computeTotalMinutes(normalizedPunches) : 0;

            // Create attendance record
            const record = new this.attendanceRecordModel({
                ...data,
                employeeId: new Types.ObjectId(data.employeeId), // Ensure it's a Types.ObjectId
                punches: normalizedPunches,
                totalWorkMinutes,
                hasMissedPunch: normalizedPunches.length % 2 !== 0, // Odd number = missed punch
                finalisedForPayroll: typeof data.finalisedForPayroll === 'boolean' ? data.finalisedForPayroll : true,
            });

            const savedRecord = await record.save();

            // Re-evaluate exceptions centrally using syncExceptions
            await this.syncExceptions(savedRecord._id);

            return savedRecord;
        } catch (error) {
            console.error("Error creating attendance record:", error);
            if (error instanceof BadRequestException || error instanceof NotFoundException) {
                throw error;
            }
            throw new Error(`Failed to create attendance record: ${error.message}`);
        }
    }

    async updateAttendance(id: string, data: UpdateAttendanceRecordDto): Promise<AttendanceRecordDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException(`attendance record with id ${id} not found`);

        const updated = await this.attendanceRecordModel.findByIdAndUpdate(id, data, { new: true, });

        if (!updated)
            throw new NotFoundException(`attendance record with id ${id} not found`);

        // Synchronize exceptions after manual update
        await this.syncExceptions(updated._id);

        return updated;
    }

    /**
     * Synchronizes time exceptions for an attendance record.
     * Re-evaluates shouldCreateTimeException and cleans up obsolete OPEN exceptions.
     */
    private async syncExceptions(attendanceRecordId: Types.ObjectId | string): Promise<void> {
        const recordId = typeof attendanceRecordId === 'string' ? new Types.ObjectId(attendanceRecordId) : attendanceRecordId;
        const record = await this.attendanceRecordModel.findById(recordId);
        if (!record) return;

        // Use the first punch date as reference, or today if empty
        const referenceDate = record.punches[0]?.time || new Date();
        const dateOnly = new Date(referenceDate);
        dateOnly.setHours(0, 0, 0, 0);

        // Re-evaluate if an exception SHOULD exist
        const check = await this.shouldCreateTimeException(
            record.employeeId,
            record.punches,
            dateOnly
        );

        // Find existing OPEN exceptions for this record
        const existingExceptions = await this.timeExceptionModel.find({
            attendanceRecordId: recordId,
            status: TimeExceptionStatus.OPEN
        });

        if (!check.shouldCreate) {
            // Delete all OPEN exceptions if none are needed anymore
            if (existingExceptions.length > 0) {
                console.log(`[SyncExceptions] Deleting ${existingExceptions.length} obsolete exceptions for record ${recordId}`);
                await this.timeExceptionModel.deleteMany({
                    _id: { $in: existingExceptions.map(e => e._id) }
                });
            }
        } else {
            // An exception IS needed. Check if the current one matches the needed type.
            const hasCorrectException = existingExceptions.some(e => e.type === check.type);

            if (!hasCorrectException) {
                // Remove old type exceptions that are now invalid
                if (existingExceptions.length > 0) {
                    await this.timeExceptionModel.deleteMany({
                        _id: { $in: existingExceptions.map(e => e._id) }
                    });
                }

                // Create the new correct exception
                console.log(`[SyncExceptions] Creating new exception ${check.type} for record ${recordId}`);
                await this.timeExceptionModel.create({
                    employeeId: record.employeeId,
                    attendanceRecordId: record._id,
                    type: check.type,
                    assignedTo: record.employeeId,
                    status: TimeExceptionStatus.OPEN,
                    reason: check.reason || 'Automatically synchronized time exception',
                });
            } else {
                // Update reason if it changed
                await this.timeExceptionModel.updateMany(
                    { _id: { $in: existingExceptions.map(e => e._id) }, type: check.type },
                    { $set: { reason: check.reason } }
                );
            }
        }
    }

    async deleteAttendance(id: string): Promise<AttendanceRecordDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('attendance record with id ${id} not found');

        const deleted = await this.attendanceRecordModel.findByIdAndDelete(id);

        if (!deleted)
            throw new NotFoundException('attendance record with id ${id} not found');

        return deleted;
    }

    //
    //
    //

    private calculateLateness(punchIn: Date, shiftStart: Date, totalGrace: number): number {
        const graceEnd = new Date(shiftStart.getTime() + totalGrace * 60000);

        if (punchIn <= graceEnd) return 0;

        return Math.floor((punchIn.getTime() - graceEnd.getTime()) / 60000);
    }

    private buildDateFromTime(timeStr: string, date: Date): Date {
        const [hours, minutes] = timeStr.split(':').map(Number);

        const d = new Date(date);
        d.setHours(hours, minutes, 0, 0);
        return d;
    }



    async computeLateness(punchIn: Date, shift: ShiftDocument) {
        const rule = await this.latenessRuleModel.findOne({ active: true });
        if (!rule) return { lateMinutes: 0, deduction: 0 };

        const shiftStart = this.buildDateFromTime(shift.startTime, punchIn);
        const totalGrace = shift.graceInMinutes + rule.gracePeriodMinutes;
        const lateMinutes = this.calculateLateness(punchIn, shiftStart, totalGrace);
        const deduction = this.calculateDeduction(lateMinutes, rule.deductionForEachMinute);

        return { lateMinutes, deduction };
    }

    /**
     * Get the shift for an employee on a specific date via shift assignment
     * Shift assignments tell us who has what shift and when
     */
    private async getAssignmentScope(employeeId: Types.ObjectId) {
        const profile = await this.employeeProfileModel.findById(employeeId);
        return [
            { employeeId },
            ...(profile?.primaryPositionId ? [{ positionId: profile.primaryPositionId }] : []),
            ...(profile?.primaryDepartmentId ? [{ departmentId: profile.primaryDepartmentId }] : []),
        ];
    }

    private isScheduledDay(assignment: ShiftAssignmentDocument, date: Date): boolean {
        const shift = assignment.shiftId as unknown as ShiftDocument;
        if (!shift || shift.active === false) return false;
        const rule = assignment.scheduleRuleId as unknown as ScheduleRuleDocument | undefined;
        if (!rule?.pattern || rule.active === false || /^Mon[-–]Fri$/.test(rule.pattern)) return !isWeekend(date);
        if (rule.pattern === 'Weekend') return isWeekend(date);
        if (/^Sun[-–]Sat$/.test(rule.pattern)) return true;
        const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
        return rule.pattern.split(',').some(day => day.trim() === weekday);
    }

    async getShiftForEmployeeOnDate(employeeId: Types.ObjectId, date: Date): Promise<{ shift: ShiftDocument | null, assignment: ShiftAssignmentDocument | null }> {
        const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const endOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
        const scope = await this.getAssignmentScope(employeeId);
        const assignments = await this.shiftAssignmentModel.find({
            $and: [{ $or: scope }, { $or: [{ endDate: { $gte: startOfDay } }, { endDate: null }] }],
            startDate: { $lte: endOfDay },
            status: { $in: [ShiftAssignmentStatus.APPROVED, ShiftAssignmentStatus.PENDING, ShiftAssignmentStatus.EXPIRED] },
        }).sort({ startDate: -1 }).populate('shiftId').populate('scheduleRuleId');
        const matching = assignments.filter(assignment => this.isScheduledDay(assignment, date));
        const assignment = matching.find(item => item.employeeId)
            ?? matching.find(item => item.positionId)
            ?? matching[0];
        return { shift: (assignment?.shiftId as unknown as ShiftDocument) ?? null, assignment: assignment ?? null };
    }

    /**
     * Check if a date falls on a configured holiday (vacation package)
     */
    async isDateHoliday(date: Date): Promise<boolean> {
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        return Boolean(await this.holidayModel.exists(this.holidayFilter(startOfDay, endOfDay)));
    }

    private async isOnApprovedLeave(employeeId: Types.ObjectId, date: Date): Promise<boolean> {
        const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const end = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
        return Boolean(await this.leaveRequestModel.exists({
            employeeId,
            status: LeaveStatus.APPROVED,
            'dates.from': { $lt: end },
            'dates.to': { $gte: start },
        }));
    }

    private holidayFilter(start: Date, end: Date) {
        return {
            active: true,
            startDate: { $lte: end },
            $or: [
                { endDate: { $gte: start } },
                { endDate: null, startDate: { $gte: start } },
            ],
        };
    }

    private async getWorkingDates(periodDate: Date): Promise<Date[]> {
        const year = periodDate.getFullYear();
        const month = periodDate.getMonth();
        const start = new Date(year, month, 1);
        const end = new Date(year, month + 1, 0, 23, 59, 59, 999);
        const holidays = await this.holidayModel.find(this.holidayFilter(start, end));
        const workingDates: Date[] = [];

        for (let day = 1; day <= end.getDate(); day++) {
            const date = new Date(year, month, day);
            const endOfDay = new Date(year, month, day, 23, 59, 59, 999);
            if (!holidays.some(holiday =>
                holiday.startDate <= endOfDay && (holiday.endDate ?? holiday.startDate) >= date
            )) {
                workingDates.push(date);
            }
        }

        return workingDates;
    }


    /**
     * Determine if a time exception should be created based on punch timing
     * Rules:
     * - NO exception if it's a holiday
     * - NO exception if punch is within acceptable window (30 min before/after shift with grace)
     * - YES exception if late (after grace period) or early leave (before grace period)
     * - YES exception if missed punch (no IN or no OUT)
     */
    async shouldCreateTimeException(
        employeeId: Types.ObjectId,
        punches: Punch[],
        date: Date
    ): Promise<{ shouldCreate: boolean, type?: TimeExceptionType, reason?: string }> {
        // Check if date is  a holiday - no exceptions on holidays
        const isHoliday = await this.isDateHoliday(date);
        if (isHoliday) {
            return { shouldCreate: false, reason: 'Holiday - no time exception required' };
        }

        if (await this.isOnApprovedLeave(employeeId, date)) return { shouldCreate: false, reason: 'Approved leave' };

        // Get shift for employee on this date
        const { shift, assignment } = await this.getShiftForEmployeeOnDate(employeeId, date);

        if (!shift) {
            // No shift assigned, can't validate punch timing
            return { shouldCreate: false, reason: 'No shift assigned for this date' };
        }

        // Check for missed punches first
        const hasIn = punches.some(p => p.type === PunchType.IN);
        const hasOut = punches.some(p => p.type === PunchType.OUT);

        if (!hasIn && !hasOut) {
            return { shouldCreate: true, type: TimeExceptionType.MISSED_PUNCH, reason: 'No punches recorded' };
        }
        if (!hasIn) {
            return { shouldCreate: true, type: TimeExceptionType.MISSED_PUNCH, reason: 'Missing IN punch' };
        }
        if (!hasOut) {
            return { shouldCreate: true, type: TimeExceptionType.MISSED_PUNCH, reason: 'Missing OUT punch' };
        }

        // Calculate effective grace period (shift grace + lateness rule grace)
        let graceInMinutes = shift.graceInMinutes ?? 0;
        let graceOutMinutes = shift.graceOutMinutes ?? 0;

        const latenessRule = await this.latenessRuleModel.findOne({ active: true }).exec();
        if (latenessRule) {
            graceInMinutes += latenessRule.gracePeriodMinutes;
            graceOutMinutes += latenessRule.gracePeriodMinutes;
        }

        // Build shift start and end times for this date
        const shiftStart = this.buildDateFromTime(shift.startTime, date);
        const shiftEnd = this.getShiftEnd(shift, date);

        // Calculate acceptable punch windows
        // IN: 30 min before (startTime + graceIn) to 30 min after
        const graceEndTime = new Date(shiftStart.getTime() + graceInMinutes * 60000);
        const inWindowStart = new Date(graceEndTime.getTime() - 30 * 60000); // 30 min before grace end
        const inWindowEnd = new Date(graceEndTime.getTime() + 30 * 60000);   // 30 min after grace end

        // OUT: 30 min before (endTime - graceOut) to 30 min after
        const graceStartTime = new Date(shiftEnd.getTime() - graceOutMinutes * 60000);
        const outWindowStart = new Date(graceStartTime.getTime() - 30 * 60000);
        const outWindowEnd = new Date(graceStartTime.getTime() + 30 * 60000);

        // Get first IN and last OUT punches
        const firstIn = punches.find(p => p.type === PunchType.IN);
        const lastOut = [...punches].reverse().find(p => p.type === PunchType.OUT);

        // Validate IN punch timing
        if (firstIn) {
            const inTime = new Date(firstIn.time);

            // If punch is after the grace period (late)
            if (inTime > graceEndTime) {
                return { shouldCreate: true, type: TimeExceptionType.LATE, reason: 'Clocked in after grace period' };
            }

            // If punch is before the acceptable window (too early)
            if (inTime < inWindowStart) {
                return { shouldCreate: true, type: TimeExceptionType.MANUAL_ADJUSTMENT, reason: `Clocked in too early (more than ${graceInMinutes} min before shift)` };
            }
        }

        // Validate OUT punch timing
        if (lastOut) {
            const outTime = new Date(lastOut.time);

            // If punch is before the grace period (early leave)
            if (outTime < graceStartTime) {
                return { shouldCreate: true, type: TimeExceptionType.EARLY_LEAVE, reason: 'Clocked out before grace period' };
            }

            // If punch is after the acceptable window (too late?)
            if (outTime > outWindowEnd) {
                // This could be overtime, not necessarily an exception
                // For now, we don't create an exception for staying late
            }
        }

        // All punches are within acceptable windows
        return { shouldCreate: false, reason: 'All punches within acceptable windows' };
    }

    //
    //
    //




    async getLateness(id: string): Promise<LatenessRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('lateness rule with id ${id} not found');

        const rule = await this.latenessRuleModel.findById(id).exec();
        if (!rule)
            throw new NotFoundException('lateness rule with id ${id} not found');
        await this.setActiveMostRecentLatenessRule();

        return rule;
    }

    async createLateness(data: CreateLatenessRuleDto,): Promise<LatenessRuleDocument> {
        const record = new this.latenessRuleModel(data);
        await this.setActiveMostRecentLatenessRule();
        return record.save();
    }

    async updateLateness(id: string, data: UpdateLatenessRuleDto): Promise<LatenessRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('lateness rule with id ${id} not found');

        const updated = await this.latenessRuleModel.findByIdAndUpdate(id, data, {
            new: true,
        });

        if (!updated)
            throw new NotFoundException('lateness rule with id ${id} not found');

        const activeLateness = await this.latenessRuleModel.find({ active: true }).exec();

        if (activeLateness.length > 1) { await this.setActiveMostRecentLatenessRule(); }

        return updated;
    }

    async deleteLateness(id: string): Promise<LatenessRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('lateness rule with id ${id} not found');

        const deleted = await this.latenessRuleModel.findByIdAndDelete(id);

        if (!deleted)
            throw new NotFoundException('lateness rule with id ${id} not found');

        const countBefore = await this.latenessRuleModel.countDocuments();

        if (countBefore <= 1) {
            throw new BadRequestException('Cannot delete the last lateness rule. System must have at least one rule.');
        }

        return deleted;
    }

    //
    //
    //

    async getAllAttendanceCorrection(): Promise<AttendanceCorrectionRequestDocument[]> {
        await this.handleAttendanceCorrection();
        return this.attendanceCorrectionModel.find().exec();
    }

    async getAttendanceCorrection(id: string): Promise<AttendanceCorrectionRequestDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('attendance correction with id ${id} not found');

        const rule = await this.attendanceCorrectionModel.findById(id).exec();
        if (!rule)
            throw new NotFoundException('attendance correction with id ${id} not found');

        await this.handleAttendanceCorrection();

        return rule;
    }

    async updateAttendanceCorrection(id: string, data: UpdateAttendanceCorrectionRequestDto): Promise<AttendanceCorrectionRequestDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('attendance correction with id ${id} not found');

        const updated = await this.attendanceCorrectionModel.findByIdAndUpdate(id, data, {
            new: true,
        });

        if (!updated)
            throw new NotFoundException('attendance correction with id ${id} not found');
        await this.handleAttendanceCorrection();

        return updated;
    }

    async deleteAttendanceCorrection(id: string): Promise<AttendanceCorrectionRequestDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Attendance correction with id ${id} not found');

        const deleted = await this.attendanceCorrectionModel.findByIdAndDelete(id);

        if (!deleted)
            throw new NotFoundException('Attendance correction with id ${id} not found');
        await this.handleAttendanceCorrection();

        return deleted;
    }

    //
    // NUMBER FIFTEEN
    // it's like I can hear it
    //

    async getMyAttendanceCorrections(employeeId: string) {
        return this.attendanceCorrectionModel
            .find({ employeeId })
            .sort({ createdAt: -1 })
            .exec();
    }

    async createAttendanceCorrection(employeeId: string, dto: CreateAttendanceCorrectionRequestDto) {
        return this.submitAttendanceCorrection(employeeId, dto);
    }

    //
    //
    //

    private async seedDatabase() {
        const connection: mongoose.Connection = mongoose.connection;
        try {
            await runTimeManagementSeeder(connection);
        } catch (error) {
            console.error('Error during seeding:', error);
        }
    }

    //
    //
    //

    async getAllTimeException(): Promise<TimeExceptionDocument[]> {
        return this.timeExceptionModel.find().exec();
    }

    async getTimeException(id: string): Promise<TimeExceptionDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Time Exception with id ${id} not found');

        const record = await this.timeExceptionModel.findById(id).exec();
        if (!record)
            throw new NotFoundException('Time Exception with id ${id} not found');

        return record;
    }

    async createTimeException(data: CreateTimeExceptionDto,): Promise<TimeExceptionDocument> {
        const record = new this.timeExceptionModel(data);
        return record.save();
    }

    async updateTimeException(id: string, data: UpdateTimeExceptionDto,): Promise<TimeExceptionDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Time Exception with id ${id} not found');

        const updated = await this.timeExceptionModel.findByIdAndUpdate(id, data, {
            new: true,
        });

        if (!updated)
            throw new NotFoundException('Time Exception with id ${id} not found');

        return updated;
    }

    async deleteTimeException(id: string): Promise<TimeExceptionDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Time Exception with id ${id} not found');

        const deleted = await this.timeExceptionModel.findByIdAndDelete(id);

        if (!deleted)
            throw new NotFoundException('Time Exception with id ${id} not found');

        return deleted;
    }

    // US 14: Time Exception Approval Workflow
    // As a Line Manager/HR Admin, I want to review, approve, or reject attendance-related requests

    async approveTimeException(id: string): Promise<TimeExceptionDocument> {
        return this.updateTimeException(id, { status: TimeExceptionStatus.APPROVED });
    }

    async rejectTimeException(id: string, reason?: string): Promise<TimeExceptionDocument> {
        const updateData: any = { status: TimeExceptionStatus.REJECTED };
        if (reason) {
            updateData.reason = reason;
        }
        return this.updateTimeException(id, updateData);
    }

    // US 12: Repeated Lateness Handling
    // As an HR Admin/Manager, I want the system to flag repeated lateness for disciplinary tracking

    async getEmployeeLatenessHistory(employeeId: string): Promise<{
        lateCount: number;
        isRepeatedOffender: boolean;
        lateDates: Date[];
        threshold: number;
    }> {
        if (!mongoose.Types.ObjectId.isValid(employeeId)) {
            throw new NotFoundException('Employee with id ${employeeId} not found');
        }

        // Get time exceptions of type LATE for this employee in the last 30 days
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const lateExceptions = await this.timeExceptionModel.find({
            employeeId: new Types.ObjectId(employeeId),
            type: TimeExceptionType.LATE,
        }).populate('attendanceRecordId').exec();

        // Extract dates from late exceptions
        const lateDates: Date[] = [];
        for (const exception of lateExceptions) {
            const record = exception.attendanceRecordId as any;
            if (record && record.punches && record.punches.length > 0) {
                const punchDate = new Date(record.punches[0].time);
                if (punchDate >= thirtyDaysAgo) {
                    lateDates.push(punchDate);
                }
            }
        }

        const threshold = 3; // Flag as repeated offender if 3 or more late instances in 30 days
        const lateCount = lateDates.length;
        const isRepeatedOffender = lateCount >= threshold;

        return {
            lateCount,
            isRepeatedOffender,
            lateDates,
            threshold,
        };
    }

    // Get all employees with repeated lateness for disciplinary tracking
    async getRepeatedLatenessReport(): Promise<Array<{
        employeeId: string;
        lateCount: number;
        lateDates: Date[];
    }>> {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        // Aggregate late exceptions by employee
        const lateExceptions = await this.timeExceptionModel.aggregate([
            {
                $match: {
                    type: TimeExceptionType.LATE,
                }
            },
            {
                $group: {
                    _id: '$employeeId',
                    count: { $sum: 1 },
                    exceptions: { $push: '$attendanceRecordId' }
                }
            },
            {
                $match: {
                    count: { $gte: 3 } // Only employees with 3+ late instances
                }
            }
        ]);

        return lateExceptions.map(item => ({
            employeeId: item._id.toString(),
            lateCount: item.count,
            lateDates: [], // Would need additional lookup to get actual dates
        }));
    }

    // US 6, US 13: Attendance Correction Approval
    // As a Line Manager, I want to review and approve/reject correction requests

    async approveCorrectionRequest(id: string): Promise<AttendanceCorrectionRequestDocument> {
        return this.updateAttendanceCorrection(id, { status: CorrectionRequestStatus.APPROVED });
    }

    async rejectCorrectionRequest(id: string): Promise<AttendanceCorrectionRequestDocument> {
        return this.updateAttendanceCorrection(id, { status: CorrectionRequestStatus.REJECTED });
    }

    //
    //
    //

    async getAllNotification(): Promise<NotificationLogDocument[]> {
        return this.notificationModel.find().exec();
    }

    async getNotification(id: string): Promise<NotificationLogDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Notification Log with id ${id} not found');

        const record = await this.notificationModel.findById(id).exec();
        if (!record)
            throw new NotFoundException('Notification Log with id ${id} not found');

        return record;
    }

    async createNotification(notificationDto: CreateNotificationLogDto) {
        const notification = new this.notificationModel(notificationDto);
        return await notification.save();
    }

    async updateNotification(id: string, data: UpdateNotificationLogDto,): Promise<NotificationLogDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Notification Log with id ${id} not found');

        const updated = await this.notificationModel.findByIdAndUpdate(id, data, {
            new: true,
        });

        if (!updated)
            throw new NotFoundException('Notification Log with id ${id} not found');

        return updated;
    }

    async deleteNotification(id: string): Promise<NotificationLogDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Notification Log with id ${id} not found');

        const deleted = await this.notificationModel.findByIdAndDelete(id);

        if (!deleted)
            throw new NotFoundException('Notification Log with id ${id} not found');

        return deleted;
    }

    //
    //
    //

    async autoEscalateRequests(): Promise<{ escalatedCount: number }> {
        let escalatedCount = 0;
        const now = new Date();
        const agingThreshold = new Date();
        agingThreshold.setDate(now.getDate() - 3);

        const companySettings = await this.payrollConfigService.getActiveCompanySettings();
        let isNearCutoff = false;
        if (companySettings && companySettings.payDate) {
            const payDate = new Date(companySettings.payDate);
            const cutoffStart = new Date(payDate);
            cutoffStart.setDate(payDate.getDate() - 5);
            if (now >= cutoffStart && now <= payDate) {
                isNearCutoff = true;
            }
        }

        const escalateStatus = async (model: any, statusField: string, pendingStatuses: any[]) => {
            const filter: any = { [statusField]: { $in: pendingStatuses } };
            if (!isNearCutoff) {
                filter.createdAt = { $lte: agingThreshold };
            }
            const res = await model.updateMany(filter, { $set: { [statusField]: CorrectionRequestStatus.ESCALATED } });
            return res.modifiedCount;
        };

        escalatedCount += await escalateStatus(this.attendanceCorrectionModel, 'status', [CorrectionRequestStatus.SUBMITTED]);
        escalatedCount += await escalateStatus(this.timeExceptionModel, 'status', [TimeExceptionStatus.OPEN, TimeExceptionStatus.PENDING]);

        return { escalatedCount };
    }

    //
    //
    //

    async submitAttendanceCorrection(
        employeeId: string,
        dto: CreateAttendanceCorrectionRequestDto
    ): Promise<AttendanceCorrectionRequestDocument> {
        const newRequest = new this.attendanceCorrectionModel({
            ...dto,
            employeeId,
            submittedBy: employeeId,
            status: CorrectionRequestStatus.SUBMITTED,
            submittedAt: new Date(),
        });

        return newRequest.save();
    }

    //
    //
    //

    async getPendingCorrectionsForManager(): Promise<AttendanceCorrectionReviewDto[]> {
        // Fetch requests WITHOUT populate to avoid CastError if attendanceRecord is invalid ("")
        const requests = await this.attendanceCorrectionModel
            .find({ status: CorrectionRequestStatus.SUBMITTED })
            .lean() // Use lean for speed and to get raw objects
            .exec();

        // Filter out requests with invalid attendanceRecord IDs
        const validRequests = requests.filter(r =>
            r.attendanceRecord &&
            mongoose.Types.ObjectId.isValid(r.attendanceRecord.toString())
        );

        // Collect IDs to fetch
        const recordIds = validRequests.map(r => r.attendanceRecord);

        // Fetch AttendanceRecords manually
        const records = await this.attendanceRecordModel.find({
            _id: { $in: recordIds }
        }).lean();

        // Create a map for O(1) lookup
        const recordMap = new Map(records.map(rec => [rec._id.toString(), rec]));

        // Map requests to DTOs
        const results: AttendanceCorrectionReviewDto[] = [];

        for (const r of validRequests) {
            const record = recordMap.get(r.attendanceRecord.toString());

            // If record exists (it should, unless deleted), add to results
            if (record) {
                results.push({
                    id: r._id.toString(),
                    employeeId: r.employeeId.toString(),
                    employeeName: 'N/A', // ⛔ NO EMPLOYEE LOOKUP
                    employeeNumber: 'N/A',
                    punches: record.punches,
                    hasMissedPunch: record.hasMissedPunch,
                    totalWorkMinutes: record.totalWorkMinutes,
                    reason: r.reason,
                    status: r.status,
                });
            }
        }

        return results;
    }





    // ========== PAYROLL INTEGRATION STUBS ==========
    // These methods are called by payroll-execution service
    // TODO: Implement full logic when payroll integration is completed

    /**
     * Get the number of working days in a month
     * Used by payroll-execution to calculate daily rate
     */
    async getWorkDaysInMonth(periodDate: Date): Promise<number> {
        const dates = await this.getWorkingDates(periodDate);
        return dates.filter(date => !isWeekend(date)).length;
    }

    async getEmployeeOvertimeHours(employeeId: string, periodDate: Date): Promise<number> {
        try {
            const startOfMonth = new Date(periodDate.getFullYear(), periodDate.getMonth(), 1);
            const endOfMonth = new Date(periodDate.getFullYear(), periodDate.getMonth() + 1, 0);
            endOfMonth.setHours(23, 59, 59, 999);

            const attendanceRecords = await this.attendanceRecordModel.find({
                employeeId: new Types.ObjectId(employeeId),
                'punches.time': { $gte: startOfMonth, $lte: endOfMonth },
                finalisedForPayroll: true
            });

            if (attendanceRecords.length === 0) return 0;

            const recordIds = attendanceRecords.map(r => r._id);

            let totalOvertimeMinutes = 0;
            const STANDARD_WORK_MINUTES = 480;

            // Find approved overtime requests linked to these specifically fetched records
            const approvedOvertimeRequests = await this.timeExceptionModel.find({
                attendanceRecordId: { $in: recordIds },
                type: TimeExceptionType.OVERTIME_REQUEST,
                status: TimeExceptionStatus.APPROVED,
            });

            // Create a set of attendanceRecordIds that have approved OT
            const approvedRecordIds = new Set(approvedOvertimeRequests.map(ot => ot.attendanceRecordId.toString()));

            for (const record of attendanceRecords) {
                if (approvedRecordIds.has(record._id.toString()) && record.totalWorkMinutes > STANDARD_WORK_MINUTES) {
                    totalOvertimeMinutes += (record.totalWorkMinutes - STANDARD_WORK_MINUTES);
                }
            }

            return Math.floor(totalOvertimeMinutes / 60);
        } catch (error) {
            console.error('Error calculating overtime:', error);
            return 0;
        }
    }

    async getEmployeeAbsenceDays(employeeId: string, periodDate: Date): Promise<number> {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dates = (await this.getWorkingDates(periodDate)).filter(date => date < today);
        if (!dates.length) return 0;

        const start = dates[0];
        const last = dates[dates.length - 1];
        const end = new Date(last.getFullYear(), last.getMonth(), last.getDate(), 23, 59, 59, 999);
        const employee = new Types.ObjectId(employeeId);
        const scope = await this.getAssignmentScope(employee);
        const [assignments, records, leaves] = await Promise.all([
            this.shiftAssignmentModel.find({
                $and: [{ $or: scope }, { $or: [{ endDate: { $gte: start } }, { endDate: null }] }],
                startDate: { $lte: end },
                status: { $in: [ShiftAssignmentStatus.APPROVED, ShiftAssignmentStatus.PENDING, ShiftAssignmentStatus.EXPIRED] },
            }).populate('shiftId').populate('scheduleRuleId'),
            this.attendanceRecordModel.find({
                employeeId: employee,
                punches: { $elemMatch: { time: { $gte: start, $lte: end } } },
            }),
            this.leaveRequestModel.find({
                employeeId: employee,
                status: LeaveStatus.APPROVED,
                'dates.from': { $lte: end },
                'dates.to': { $gte: start },
            }),
        ]);
        const attendedDates = new Set(records.flatMap(record =>
            record.punches.slice(0, 1).map(punch => punch.time.toDateString())
        ));

        return dates.filter(date => {
            const endOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
            return !attendedDates.has(date.toDateString())
                && !leaves.some(leave => leave.dates.from <= endOfDay && leave.dates.to >= date)
                && assignments.some(assignment => assignment.startDate <= endOfDay
                    && (!assignment.endDate || assignment.endDate >= date)
                    && this.isScheduledDay(assignment, date));
        }).length;
    }

    async getUnpaidLeaves(employeeId: string, periodDate: Date): Promise<number> {
        // so...
        return 0;
    }

    //
    //
    //

    async setActiveMostRecentLatenessRule(): Promise<void> {
        // Deactivate all current active lateness rules
        await this.latenessRuleModel.updateMany(
            { active: true }, // Find active rules
            { active: false } // Set them as inactive
        );

        // Find the most recent lateness rule
        const mostRecentRule = await this.latenessRuleModel.findOne()
            .sort({ _id: -1 }) // Sort by the most recent (_id is typically generated incrementally)
            .exec();

        if (mostRecentRule) {
            mostRecentRule.active = true; // Set the most recent rule as active
            await mostRecentRule.save(); // Save the updated rule
        } else {
            throw new Error("No lateness rules found.");
        }
    }

    //
    //
    //

    async reseedLatenessRule() {
        try {
            console.log('Reseeding LatenessRule...');
            // You can call your seeding function here, or create a default LatenessRule
            await this.latenessRuleModel.create({
                name: 'Standard Lateness',
                gracePeriodMinutes: 15,
                deductionForEachMinute: 1,
                active: true,
            });
            console.log('LatenessRule reseeded.');
        } catch (error) {
            console.error('Error during LatenessRule reseeding:', error);
        }
    }

    //
    //
    //
    private getShiftEnd(shift: Shift, date: Date): Date {
        const end = this.buildDateFromTime(shift.endTime, date);
        if (shift.endTime < shift.startTime) end.setDate(end.getDate() + 1);
        return end;
    }

    async clockInOrOut(id: string, type: PunchType): Promise<AttendanceRecordDocument> {
        if (!Types.ObjectId.isValid(id)) throw new BadRequestException('Employee profile is required');
        if (!Object.values(PunchType).includes(type)) throw new BadRequestException('Punch type must be IN or OUT');
        const employeeId = new Types.ObjectId(id);
        const time = new Date();
        const start = new Date(time.getFullYear(), time.getMonth(), time.getDate());
        const end = new Date(time.getFullYear(), time.getMonth(), time.getDate() + 1);

        if (type === PunchType.OUT) {
            const yesterday = new Date(time.getFullYear(), time.getMonth(), time.getDate() - 1);
            const overnight = await this.attendanceRecordModel.findOne({
                employeeId,
                'punches.0.time': { $gte: yesterday, $lt: start },
            }).sort({ 'punches.0.time': -1 });
            if (overnight?.punches.at(-1)?.type === PunchType.IN) {
                const { shift } = await this.getShiftForEmployeeOnDate(employeeId, overnight.punches[0].time);
                if (shift && shift.endTime < shift.startTime
                    && time < this.buildDateFromTime(shift.startTime, start)) {
                    return this.addPunchToAttendance(overnight.id, { type, time });
                }
            }
        }

        if (await this.isDateHoliday(time)) throw new BadRequestException('Today is a holiday');
        if (await this.isOnApprovedLeave(employeeId, time)) throw new BadRequestException('You are on approved leave today');
        const { shift } = await this.getShiftForEmployeeOnDate(employeeId, time);
        if (!shift) throw new BadRequestException('No shift is scheduled for today');

        const record = await this.attendanceRecordModel.findOne({
            employeeId,
            'punches.0.time': { $gte: start, $lt: end },
        });
        if (record) return this.addPunchToAttendance(record.id, { type, time });
        if (type === PunchType.OUT) throw new BadRequestException('Clock in before clocking out');
        return this.createAttendance({ employeeId: id, punches: [{ type, time }] });
    }

    async addPunchToAttendance(id: string, punch: CreatePunchDto) {
        const record = await this.attendanceRecordModel.findById(id);
        if (!record) { throw new NotFoundException('Attendance record not found'); }

        const lastPunch = record.punches.at(-1);

        if (lastPunch?.type === punch.type) {
            throw new BadRequestException(
                `Cannot punch ${punch.type} twice in a row`
            );
        }

        // Add the new punch
        record.punches.push({
            type: punch.type,
            time: new Date(punch.time),
        });

        // Determine the date for shift lookup (use the first punch date)
        const referenceDate = record.punches[0]?.time || new Date(punch.time);

        // Get shift for employee on this date
        const { shift } = await this.getShiftForEmployeeOnDate(record.employeeId, referenceDate);

        if (shift) {
            // Re-apply HR rules to all punches to ensure consistency
            const punchDtos: PunchDto[] = record.punches.map(p => ({
                type: p.type,
                time: new Date(p.time)
            }));
            record.punches = await this.applyHRRulesToPunches(punchDtos, shift);
        }

        // Recalculate hasMissedPunch (odd number of punches = incomplete)
        record.hasMissedPunch = record.punches.length % 2 !== 0;

        // Recalculate totalWorkMinutes
        record.totalWorkMinutes = this.computeTotalMinutes(record.punches);

        // Save the updated record
        const savedRecord = await record.save();

        // Re-evaluate exceptions centrally using syncExceptions
        await this.syncExceptions(savedRecord._id);

        return savedRecord;
    }

    /*
    SUBMITTED = 'SUBMITTED',
    IN_REVIEW = 'IN_REVIEW',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    ESCALATED = 'ESCALATED',
    */

    async handleAttendanceCorrection() {
        console.log("handle or smth")
        const requests = await this.attendanceCorrectionModel.find().exec();
        for (const request of requests) {
            console.log("I will escalate those that deserve escalation")
        }
    }
    /**
     * Iterates through all OPEN exceptions and re-evaluates them.
     * Useful for one-time cleanups after a fix.
     */
    async cleanupObsoleteExceptions(): Promise<number> {
        const openExceptions = await this.timeExceptionModel.find({ status: TimeExceptionStatus.OPEN });
        let processedCount = 0;

        // Use a set to avoid processing the same record multiple times
        const recordIds = new Set<string>();
        for (const ex of openExceptions) {
            if (ex.attendanceRecordId) {
                recordIds.add(ex.attendanceRecordId.toString());
            }
        }

        for (const recordId of recordIds) {
            try {
                await this.syncExceptions(recordId);
                processedCount++;
            } catch (err) {
                console.error(`[Cleanup] Failed to sync record ${recordId}:`, err.message);
            }
        }

        return processedCount;
    }
}