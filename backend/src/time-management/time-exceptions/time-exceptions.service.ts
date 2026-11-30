import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { CreateTimeExceptionDto, UpdateTimeExceptionDto } from '../dto/attendance.dto';
import { PunchType, TimeExceptionStatus, TimeExceptionType } from '../enums';
import { AttendanceRecord, AttendanceRecordDocument, Punch } from "../models/attendance-record.schema";
import { TimeException, TimeExceptionDocument } from '../models/time-exception.schema';
import { LatenessRule, LatenessRuleDocument } from '../models/lateness-rule.schema';
import { WorkCalendarService } from '../work-calendar/work-calendar.service';
import { ShiftAssignmentsService } from '../shift-assignments/shift-assignments.service';
import { buildDateFromTime, getShiftEnd, isHoliday } from '../time-management.utils';

@Injectable()
export class TimeExceptionsService {
    constructor(
        @InjectModel(AttendanceRecord.name) private readonly attendanceRecordModel: Model<AttendanceRecordDocument>,
        @InjectModel(TimeException.name) private readonly timeExceptionModel: Model<TimeExceptionDocument>,
        @InjectModel(LatenessRule.name) private readonly latenessRuleModel: Model<LatenessRuleDocument>,
        private readonly workCalendarService: WorkCalendarService,
        private readonly shiftAssignmentsService: ShiftAssignmentsService,
    ) { }

    async syncExceptions(attendanceRecordId: Types.ObjectId | string): Promise<void> {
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

    async shouldCreateTimeException(
        employeeId: Types.ObjectId,
        punches: Punch[],
        date: Date
    ): Promise<{ shouldCreate: boolean, type?: TimeExceptionType, reason?: string }> {
        // Check if date is  a holiday - no exceptions on holidays
        const isHoliday = await this.workCalendarService.isDateHoliday(date);
        if (isHoliday) {
            return { shouldCreate: false, reason: 'Holiday - no time exception required' };
        }

        if (await this.workCalendarService.isOnApprovedLeave(employeeId, date)) return { shouldCreate: false, reason: 'Approved leave' };

        // Get shift for employee on this date
        const { shift, assignment } = await this.shiftAssignmentsService.getShiftForEmployeeOnDate(employeeId, date);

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
        const shiftStart = buildDateFromTime(shift.startTime, date);
        const shiftEnd = getShiftEnd(shift, date);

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
