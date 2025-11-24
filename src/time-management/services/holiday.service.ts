import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';

import { UpdateHolidayDTO } from '../dtos/holiday.dto';
import { HolidayDTO } from '../dtos/holidayListItemDTO.dto';
import { CreateHolidayDto } from '../dtos/holiday.dto';
import { HolidayDocument, Holiday } from '../models/holiday.schema';

@Injectable()
export class HolidayService {
    constructor(
        @InjectModel(Holiday.name) private Holiday: mongoose.Model<HolidayDocument>
    ) { }

}
