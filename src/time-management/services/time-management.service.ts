import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { Holiday, HolidayDocument } from '../models/holiday.schema';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';
import { CreateShiftDto, UpdateShiftDto } from '../dtos/shift.dto';
import { Shift, ShiftDocument } from '../models/shift.schema';

@Injectable()
export class TimeManagementService {
  constructor(
    @InjectModel(Holiday.name) private holidayModel: Model<HolidayDocument>,
    @InjectModel(Shift.name) private readonly shiftModel: Model<ShiftDocument>,
  ) {}

  async getHolidayById(id: string): Promise<Holiday> {
    const holiday = await this.holidayModel.findById(id).exec();
    if (!holiday) {
      throw new NotFoundException(`Holiday with id ${id} not found`);
    }
    return holiday;
  }

  async getHolidays(): Promise<Holiday[]> {
    return await this.holidayModel.find().exec();
  }

  async updateHoliday(id: string, dto: UpdateHolidayDTO): Promise<Holiday> {
    const updatedHoliday = await this.holidayModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();

    if (!updatedHoliday) {
      throw new NotFoundException(`Holiday with id ${id} not found`);}

    return updatedHoliday;
  }

  async deleteHoliday(id: string): Promise<Holiday> {
    const deletedHoliday = await this.holidayModel.findByIdAndDelete(id).exec();
    if (!deletedHoliday) {
      throw new NotFoundException(`Holiday with id ${id} not found`);
    }
    return deletedHoliday;
  }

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
}