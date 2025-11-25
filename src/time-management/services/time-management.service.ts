import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Holiday, HolidayDocument } from '../models/holiday.schema';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';

@Injectable()
export class TimeManagementService {
  constructor(
    @InjectModel(Holiday.name) private holidayModel: Model<HolidayDocument>,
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

  async createHoliday(dto: CreateHolidayDTO): Promise<Holiday> {
    const holiday = new this.holidayModel(dto);
    return await holiday.save();
  }

  async updateHoliday(id: string, dto: UpdateHolidayDTO): Promise<Holiday> {
    const updatedHoliday = await this.holidayModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();

    if (!updatedHoliday) {
      throw new NotFoundException(`Holiday with id ${id} not found`);
    }

    return updatedHoliday;
  }

  async deleteHoliday(id: string): Promise<Holiday> {
    const deletedHoliday = await this.holidayModel.findByIdAndDelete(id).exec();
    if (!deletedHoliday) {
      throw new NotFoundException(`Holiday with id ${id} not found`);
    }
    return deletedHoliday;
  }
}