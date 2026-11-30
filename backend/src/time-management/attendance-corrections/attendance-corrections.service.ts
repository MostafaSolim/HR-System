import { Injectable, NotFoundException, forwardRef, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { AttendanceCorrectionReviewDto, CreateAttendanceCorrectionRequestDto, UpdateAttendanceCorrectionRequestDto } from '../dto/attendance.dto';
import { CorrectionRequestStatus, TimeExceptionStatus } from '../enums';
import { AttendanceRecord, AttendanceRecordDocument } from "../models/attendance-record.schema";
import { TimeException, TimeExceptionDocument } from '../models/time-exception.schema';
import { AttendanceCorrectionRequest, AttendanceCorrectionRequestDocument } from '../models/attendance-correction-request.schema';
import { PayrollConfigurationService } from '../../payroll-configuration/payroll-configuration.service';
import { EmployeeSystemRole, EmployeeSystemRoleDocument } from '../../employee-profile/models/employee-system-role.schema';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class AttendanceCorrectionsService {
    constructor(
        @InjectModel(AttendanceRecord.name) private readonly attendanceRecordModel: Model<AttendanceRecordDocument>,
        @InjectModel(TimeException.name) private readonly timeExceptionModel: Model<TimeExceptionDocument>,
        @InjectModel(AttendanceCorrectionRequest.name) private readonly attendanceCorrectionModel: Model<AttendanceCorrectionRequestDocument>,
        @InjectModel(EmployeeSystemRole.name) private readonly employeeSystemRoleModel: Model<EmployeeSystemRoleDocument>,
        @Inject(forwardRef(() => PayrollConfigurationService))
        private readonly payrollConfigService: PayrollConfigurationService,
        private readonly notificationsService: NotificationsService,
    ) { }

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
            await this.notificationsService.createNotification({
                to: request.employeeId,
                type: 'IGNORED_ATTENDANCE_CORRECTION_REQUEST',
                message: "Your attendance correction request has been pending for too long!",
            });

            // Notify Admins
            for (const adminId of adminIds) {
                await this.notificationsService.createNotification({
                    to: adminId,
                    type: 'IGNORED_ATTENDANCE_CORRECTION_REQUEST',
                    message: message,
                });
            }
        }

        return ignored;
    }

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

    async getMyAttendanceCorrections(employeeId: string) {
        return this.attendanceCorrectionModel
            .find({ employeeId })
            .sort({ createdAt: -1 })
            .exec();
    }

    async createAttendanceCorrection(employeeId: string, dto: CreateAttendanceCorrectionRequestDto) {
        return this.submitAttendanceCorrection(employeeId, dto);
    }

    async approveCorrectionRequest(id: string): Promise<AttendanceCorrectionRequestDocument> {
        return this.updateAttendanceCorrection(id, { status: CorrectionRequestStatus.APPROVED });
    }

    async rejectCorrectionRequest(id: string): Promise<AttendanceCorrectionRequestDocument> {
        return this.updateAttendanceCorrection(id, { status: CorrectionRequestStatus.REJECTED });
    }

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

    async handleAttendanceCorrection() {
        console.log("handle or smth")
        const requests = await this.attendanceCorrectionModel.find().exec();
        for (const request of requests) {
            console.log("I will escalate those that deserve escalation")
        }
    }
}
