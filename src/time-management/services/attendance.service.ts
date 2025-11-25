import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Holiday, HolidayDocument } from '../models/holiday.schema';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectModel(Holiday.name) private holidayModel: Model<HolidayDocument>,
  ) {}

  // =====================================================
  //    CHECK IF A GIVEN DATE IS A HOLIDAY
  // =====================================================
  async isHoliday(date: Date): Promise<boolean> {
    const holiday = await this.holidayModel.findOne({
      startDate: { $lte: date },
      $or: [
        { endDate: { $gte: date } },
        { endDate: null },
        { endDate: { $exists: false } },
      ],
    }).exec();

    return holiday !== null;
  }

  // =====================================================
  //    CREATE HOLIDAY
  // =====================================================
  async createHoliday(dto: CreateHolidayDTO): Promise<HolidayDocument> {
    const holiday = new this.holidayModel(dto);
    return await holiday.save();
  }

  // =====================================================
  //    UPDATE HOLIDAY
  // =====================================================
  async updateHoliday(
    id: string,
    dto: UpdateHolidayDTO
  ): Promise<HolidayDocument | null> {

    const updated = await this.holidayModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();

    if (!updated) {
      throw new NotFoundException(`Holiday with id ${id} not found`);
    }

    return updated;
  }
}
