import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { OvertimeRule, OvertimeRuleDocument } from '../models/overtime-rule.schema';
import { TimeExceptionStatus, TimeExceptionType } from '../enums';
import { CreateOvertimeRuleDto, UpdateOvertimeRuleDto } from '../dto/rules.dto';
import { AttendanceRecord, AttendanceRecordDocument } from "../models/attendance-record.schema";
import { TimeException, TimeExceptionDocument } from '../models/time-exception.schema';
import { AttendanceService } from '../attendance/attendance.service';
import { isWeekend, isHoliday } from '../time-management.utils';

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

@Injectable()
export class OvertimeService {
    constructor(
        @InjectModel(OvertimeRule.name) private readonly overtimeModel: Model<OvertimeRuleDocument>,
        @InjectModel(AttendanceRecord.name) private readonly attendanceRecordModel: Model<AttendanceRecordDocument>,
        @InjectModel(TimeException.name) private readonly timeExceptionModel: Model<TimeExceptionDocument>,
        private readonly attendanceService: AttendanceService,
    ) { }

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
        const attendance = await this.attendanceService.getEmployeeAttendanceRecord(employeeId)
        if (!attendance)
            throw new NotFoundException("I hate seeing errors brdo, Employee has no attendance???")
        const n = attendance.totalWorkMinutes / 60
        const attendanceDate = attendance.punches[0]?.time;
        const res = calculateOvertime(type, attendanceDate, n);
        return res
    }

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
}
