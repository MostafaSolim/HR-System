import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { LeaveRequest, LeaveRequestDocument } from '../../leaves/models/leave-request.schema';
import { LeaveStatus } from '../../leaves/enums/leave-status.enum';
import { Holiday, HolidayDocument } from '../models/holiday.schema';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dto/attendance.dto';
import { isWeekend } from '../time-management.utils';

@Injectable()
export class WorkCalendarService {
    constructor(
        @InjectModel(Holiday.name) private holidayModel: Model<HolidayDocument>,
        @InjectModel(LeaveRequest.name) private readonly leaveRequestModel: Model<LeaveRequestDocument>,
    ) { }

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

    async createHoliday(data: CreateHolidayDTO): Promise<HolidayDocument> {
        let newHoliday = new this.holidayModel(data);
        if (newHoliday.endDate && newHoliday.endDate < newHoliday.startDate)
            throw new BadRequestException('Holiday end date must be on or after its start date');

        return newHoliday.save();
    }

    async isDateHoliday(date: Date): Promise<boolean> {
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        return Boolean(await this.holidayModel.exists(this.holidayFilter(startOfDay, endOfDay)));
    }

    async isOnApprovedLeave(employeeId: Types.ObjectId, date: Date): Promise<boolean> {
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

    async getWorkingDates(periodDate: Date): Promise<Date[]> {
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

    async getWorkDaysInMonth(periodDate: Date): Promise<number> {
        const dates = await this.getWorkingDates(periodDate);
        return dates.filter(date => !isWeekend(date)).length;
    }
}
