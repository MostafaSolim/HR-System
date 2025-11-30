import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';

import { Shift, ShiftDocument } from '../models/shift.schema';
import { CreateShiftDto, UpdateShiftDto } from '../dtos/shift.dto';

import { Holiday, HolidayDocument } from '../models/holiday.schema';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';

@Injectable()
export class ShiftService {
    constructor(
        @InjectModel(Shift.name) private readonly shiftModel: Model<ShiftDocument>,
        @InjectModel(Holiday.name) private readonly holidayModel: Model<HolidayDocument>,
        
    ) {}

    async getAllShifts(): Promise<ShiftDocument[]> {
        return this.shiftModel.find().exec();
    }      

    async getShift(id: string): Promise<ShiftDocument | null> {
        if (!mongoose.Types.ObjectId.isValid(id)) return null;
        return this.shiftModel.findById(id);
    }

    async getShiftsByShiftType(shiftTypeId: string): Promise<ShiftDocument[]> {
        return this.shiftModel.find({ shiftType: shiftTypeId });
    }

    async getAlmostExpiredShifts(beforeDate: Date): Promise<ShiftDocument[]> {
        return this.shiftModel.find({
            endDate: { $lte: beforeDate },
            status: { $ne: 'Expired' },
        });
    }

    async getAllExpiredShifts(): Promise<ShiftDocument[]> {
        const today = new Date();
        return this.shiftModel.find({
            endDate: { $lt: today },
            status: 'Expired',
        });
    }

    async createShift(dto: CreateShiftDto): Promise<ShiftDocument> {
        const newShift = new this.shiftModel(dto);
        return newShift.save();
    }

    async updateShift(id: string, dto: UpdateShiftDto): Promise<ShiftDocument | null> {
        return this.shiftModel.findByIdAndUpdate(id, dto, { new: true }).exec();
      }      

    async deleteShift(id: string): Promise<boolean> {
        if (!mongoose.Types.ObjectId.isValid(id))
            return false;
        const result = await this.shiftModel.findByIdAndDelete(id);
        return !!result;
    }

    async isHoliday(date: Date): Promise<boolean> {
        const holiday = await this.holidayModel.findOne({
            startDate: { $lte: date },
            $or: [
                { endDate: { $gte: date } },
                { endDate: null }
            ]
        });

        return !!holiday;
    }

    async createHoliday(data: CreateHolidayDTO): Promise<HolidayDocument> {
        const newHoliday = new this.holidayModel(data);
        return newHoliday.save();
    }

    async updateHoliday(id: string, data: UpdateHolidayDTO): Promise<HolidayDocument | null> {
        if (!mongoose.Types.ObjectId.isValid(id))
            return null;
        return this.holidayModel.findByIdAndUpdate(id, data, { new: true });
    }
}