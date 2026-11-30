import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { LeaveRequest, LeaveRequestDocument } from '../../leaves/models/leave-request.schema';
import { LeaveStatus } from '../../leaves/enums/leave-status.enum';
import { CreateAttendanceRecordDto, CreatePunchDto, PunchDto, UpdateAttendanceRecordDto } from '../dto/attendance.dto';
import { Shift, ShiftDocument } from '../models/shift.schema';
import { PunchType } from '../enums';
import { AttendanceRecord, AttendanceRecordDocument, Punch } from "../models/attendance-record.schema";
import { LatenessRule, LatenessRuleDocument } from '../models/lateness-rule.schema';
import { LatenessRulesService } from '../lateness-rules/lateness-rules.service';
import { ShiftAssignmentsService } from '../shift-assignments/shift-assignments.service';
import { WorkCalendarService } from '../work-calendar/work-calendar.service';
import { TimeExceptionsService } from '../time-exceptions/time-exceptions.service';
import { buildDateFromTime, getShiftEnd, isHoliday } from '../time-management.utils';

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
export class AttendanceService {
    constructor(
        @InjectModel(AttendanceRecord.name) private readonly attendanceRecordModel: Model<AttendanceRecordDocument>,
        @InjectModel(LatenessRule.name) private readonly latenessRuleModel: Model<LatenessRuleDocument>,
        @InjectModel(LeaveRequest.name) private readonly leaveRequestModel: Model<LeaveRequestDocument>,
        private readonly latenessRulesService: LatenessRulesService,
        private readonly shiftAssignmentsService: ShiftAssignmentsService,
        private readonly workCalendarService: WorkCalendarService,
        private readonly timeExceptionsService: TimeExceptionsService,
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
            await this.latenessRulesService.setActiveMostRecentLatenessRule();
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
        const shiftEnd = getShiftEnd(shift, referenceDate);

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
        const shiftStart = buildDateFromTime(shift.startTime, date);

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
            const { assignment } = await this.shiftAssignmentsService.getShiftForEmployeeOnDate(
                new Types.ObjectId(data.employeeId),
                attendanceDate
            );

            // Finding the shift OF the shiftassignment
            // potato represents the Shift document linked to the Assignment
            const potato = assignment ? (assignment.shiftId as unknown as ShiftDocument) : null;
            if (!potato) {
                console.warn(`No shift found for employee ${data.employeeId} on ${attendanceDate.toDateString()}`);
                // Check if it's a holiday
                const isHoliday = await this.workCalendarService.isDateHoliday(attendanceDate);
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
            await this.timeExceptionsService.syncExceptions(savedRecord._id);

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
        await this.timeExceptionsService.syncExceptions(updated._id);

        return updated;
    }

    async deleteAttendance(id: string): Promise<AttendanceRecordDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('attendance record with id ${id} not found');

        const deleted = await this.attendanceRecordModel.findByIdAndDelete(id);

        if (!deleted)
            throw new NotFoundException('attendance record with id ${id} not found');

        return deleted;
    }

    async getEmployeeAbsenceDays(employeeId: string, periodDate: Date): Promise<number> {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dates = (await this.workCalendarService.getWorkingDates(periodDate)).filter(date => date < today);
        if (!dates.length) return 0;

        const start = dates[0];
        const last = dates[dates.length - 1];
        const end = new Date(last.getFullYear(), last.getMonth(), last.getDate(), 23, 59, 59, 999);
        const employee = new Types.ObjectId(employeeId);
        const [assignments, records, leaves] = await Promise.all([
            this.shiftAssignmentsService.findScheduleAssignments(employee, start, end),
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
                    && this.shiftAssignmentsService.isScheduledDay(assignment, date));
        }).length;
    }

    async getUnpaidLeaves(employeeId: string, periodDate: Date): Promise<number> {
        // so...
        return 0;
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
                const { shift } = await this.shiftAssignmentsService.getShiftForEmployeeOnDate(employeeId, overnight.punches[0].time);
                if (shift && shift.endTime < shift.startTime
                    && time < buildDateFromTime(shift.startTime, start)) {
                    return this.addPunchToAttendance(overnight.id, { type, time });
                }
            }
        }

        if (await this.workCalendarService.isDateHoliday(time)) throw new BadRequestException('Today is a holiday');
        if (await this.workCalendarService.isOnApprovedLeave(employeeId, time)) throw new BadRequestException('You are on approved leave today');
        const { shift } = await this.shiftAssignmentsService.getShiftForEmployeeOnDate(employeeId, time);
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
        const { shift } = await this.shiftAssignmentsService.getShiftForEmployeeOnDate(record.employeeId, referenceDate);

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
        await this.timeExceptionsService.syncExceptions(savedRecord._id);

        return savedRecord;
    }
}
