import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';

import { UpdateHolidayDTO } from '../dtos/attendance.dto';
import { HolidayDTO } from '../dtos/attendance.dto';
import { CreateHolidayDTO } from '../dtos/attendance.dto';
import { HolidayDocument, Holiday } from '../models/holiday.schema';

@Injectable()
export class AttendanceService {
    constructor(
        @InjectModel(Holiday.name) private Holiday: mongoose.Model<HolidayDocument>
    ) { }

}
