import { BadRequestException, Injectable, Logger, NotFoundException, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { EmployeeProfile, EmployeeProfileDocument } from '../../employee-profile/models/employee-profile.schema';
import { ShiftDocument } from '../models/shift.schema';
import { ShiftAssignment, ShiftAssignmentDocument } from '../models/shift-assignment.schema';
import { CreateShiftAssignmentDtoDepartment, CreateShiftAssignmentDtoEmployee, CreateShiftAssignmentDtoPosition, UpdateShiftAssignmentDtoEmployee, UpdateShiftAssignmentDtoPosition } from '../dto/shiftassignment.dto';
import { ScheduleRuleDocument } from '../models/schedule-rule.schema';
import { ShiftAssignmentStatus } from '../enums';
import { NotificationLog, NotificationLogDocument } from '../models/notification-log.schema';
import { EmployeeSystemRole, EmployeeSystemRoleDocument } from '../../employee-profile/models/employee-system-role.schema';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { buildDateFromTime, getShiftEnd, isWeekend } from '../time-management.utils';
import { rotatingPattern } from '../schedule-rules/schedule-rules.service';

@Injectable()
export class ShiftAssignmentsService implements OnModuleInit, OnModuleDestroy {
    constructor(
        @InjectModel(ShiftAssignment.name) private readonly shiftAssignmentModel: Model<ShiftAssignmentDocument>,
        @InjectModel(NotificationLog.name) private readonly notificationModel: Model<NotificationLogDocument>,
        @InjectModel(EmployeeSystemRole.name) private readonly employeeSystemRoleModel: Model<EmployeeSystemRoleDocument>,
        @InjectModel(EmployeeProfile.name) private readonly employeeProfileModel: Model<EmployeeProfileDocument>,
    ) { }

    private readonly logger = new Logger(ShiftAssignmentsService.name);

    private expiryTimer?: ReturnType<typeof setInterval>;

    private checkingExpiry = false;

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

    onModuleInit() {
        void this.checkShiftExpiry();
        this.expiryTimer = setInterval(() => void this.checkShiftExpiry(), 60 * 60_000);
        this.expiryTimer.unref();
    }

    onModuleDestroy() {
        clearInterval(this.expiryTimer);
    }

    private async checkShiftExpiry() {
        if (this.checkingExpiry) return;
        this.checkingExpiry = true;
        try {
            await this.getAlmostExpiredShifts(new Date());
        } catch (error) {
            this.logger.error('Shift expiry check failed', error);
        } finally {
            this.checkingExpiry = false;
        }
    }

    async getAlmostExpiredShifts(beforeDate: Date) {
        const thresholdDate = new Date(beforeDate);
        thresholdDate.setDate(thresholdDate.getDate() + 3);
        const assignments = await this.shiftAssignmentModel.find({
            status: { $in: [ShiftAssignmentStatus.APPROVED, ShiftAssignmentStatus.PENDING] },
            endDate: { $gte: beforeDate, $lte: thresholdDate },
        });
        if (!assignments.length) return assignments;

        const admins = await this.employeeSystemRoleModel.find({
            roles: { $in: [SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN] },
        }).select('employeeProfileId').lean();

        for (const assignment of assignments) {
            const endDate = assignment.endDate!;
            const eventKey = `shift-expiry:${assignment.id}:${endDate.toISOString()}`;
            const recipients = new Set(admins.map(admin => String(admin.employeeProfileId)));
            if (assignment.employeeId) {
                recipients.add(String(assignment.employeeId));
            } else {
                const scope = assignment.positionId
                    ? { primaryPositionId: assignment.positionId }
                    : { primaryDepartmentId: assignment.departmentId };
                if (assignment.positionId || assignment.departmentId) {
                    const employees = await this.employeeProfileModel.find(scope).select('_id').lean();
                    employees.forEach(employee => recipients.add(String(employee._id)));
                }
            }
            await Promise.all([...recipients].map(async to => {
                try {
                    await this.notificationModel.updateOne({ eventKey, to }, { $setOnInsert: {
                        type: 'SHIFT_NEAR_EXPIRY',
                        message: `Shift assignment ${assignment.id} ends on ${endDate.toDateString()}.`,
                    } }, { upsert: true, timestamps: { updatedAt: false } });
                } catch (error) {
                    if ((error as { code?: number }).code !== 11000) throw error;
                }
            }));
        }
        return assignments;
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

    async getShiftAssignmentsByStatus(status: ShiftAssignmentStatus) {
        return this.shiftAssignmentModel.find({ status }).populate('shiftId');
    }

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

    private async getAssignmentScope(employeeId: Types.ObjectId) {
        const profile = await this.employeeProfileModel.findById(employeeId);
        return [
            { employeeId },
            ...(profile?.primaryPositionId ? [{ positionId: profile.primaryPositionId }] : []),
            ...(profile?.primaryDepartmentId ? [{ departmentId: profile.primaryDepartmentId }] : []),
        ];
    }

    isScheduledDay(assignment: ShiftAssignmentDocument, date: Date): boolean {
        const shift = assignment.shiftId as unknown as ShiftDocument;
        if (!shift || shift.active === false) return false;
        const rule = assignment.scheduleRuleId as unknown as ScheduleRuleDocument | undefined;
        if (!rule?.pattern || rule.active === false || /^Mon[-–]Fri$/.test(rule.pattern)) return !isWeekend(date);
        const rotation = rotatingPattern.exec(rule.pattern);
        if (rotation) {
            const [, workDays, restDays] = rotation.map(Number);
            const start = assignment.startDate;
            const dayNumber = (day: Date) => Date.UTC(day.getFullYear(), day.getMonth(), day.getDate()) / 86_400_000;
            const elapsed = dayNumber(date) - dayNumber(start);
            return elapsed >= 0 && elapsed % (workDays + restDays) < workDays;
        }
        if (rule.pattern === 'Weekend') return isWeekend(date);
        if (/^Sun[-–]Sat$/.test(rule.pattern)) return true;
        const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
        return rule.pattern.split(',').some(day => day.trim() === weekday);
    }

    async findScheduleAssignments(employeeId: Types.ObjectId, start: Date, end: Date) {
        const scope = await this.getAssignmentScope(employeeId);
        return this.shiftAssignmentModel.find({
            $and: [{ $or: scope }, { $or: [{ endDate: { $gte: start } }, { endDate: null }] }],
            startDate: { $lte: end },
            status: { $in: [ShiftAssignmentStatus.APPROVED, ShiftAssignmentStatus.PENDING, ShiftAssignmentStatus.EXPIRED] },
        }).sort({ startDate: -1 }).populate('shiftId').populate('scheduleRuleId');

    }

    private resolveScheduledShift(assignments: ShiftAssignmentDocument[], date: Date) {
        const endOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
        const matching = assignments.filter(item =>
            item.startDate <= endOfDay && (!item.endDate || item.endDate >= date) && this.isScheduledDay(item, date));
        const assignment = matching.find(item => item.employeeId)
            ?? matching.find(item => item.positionId)
            ?? matching[0];
        return { shift: (assignment?.shiftId as unknown as ShiftDocument) ?? null, assignment: assignment ?? null };
    }

    async getShiftForEmployeeOnDate(employeeId: Types.ObjectId, date: Date) {
        const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const end = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
        return this.resolveScheduledShift(await this.findScheduleAssignments(employeeId, start, end), start);
    }

    async getEmployeeSchedule(id: string, from: string, to: string) {
        const parseDate = (value: string) => {
            if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                throw new BadRequestException('Use YYYY-MM-DD dates');
            }
            const date = new Date(value + 'T00:00:00');
            if (!Number.isFinite(date.getTime()) ||
                date.getDate() !== Number(value.slice(-2))) {
                throw new BadRequestException('Use YYYY-MM-DD dates');
            }
            return date;
        };
        const start = parseDate(from);
        const end = parseDate(to);
        if (end <= start || end.getTime() - start.getTime() > 62 * 86_400_000 + 3_600_000) {
            throw new BadRequestException('Choose a schedule range of up to 62 days');
        }
        if (!Types.ObjectId.isValid(id)) throw new BadRequestException('Employee profile is required');
        const firstDay = new Date(start.getFullYear(), start.getMonth(), start.getDate() - 1);
        const assignments = await this.findScheduleAssignments(new Types.ObjectId(id), firstDay, new Date(end.getTime() - 1));
        const events = [];
        for (const day = new Date(firstDay); day < end; day.setDate(day.getDate() + 1)) {
            const { shift, assignment } = this.resolveScheduledShift(assignments, day);
            if (!shift || !assignment) continue;
            const startsAt = buildDateFromTime(shift.startTime, day);
            const endsAt = getShiftEnd(shift, day);
            if (endsAt <= start) continue;
            events.push({
                id: assignment.id + '-' + startsAt.toISOString(),
                title: shift.name,
                start: startsAt.toISOString(),
                end: endsAt.toISOString(),
                extendedProps: {
                    type: 'shift', shiftName: shift.name, status: assignment.status,
                    startTime: shift.startTime, endTime: shift.endTime,
                },
            });
        }
        return events;
    }
}
