import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { CreateShiftDto, UpdateShiftDto } from '../dto/shift.dto';
import { Shift, ShiftDocument } from '../models/shift.schema';

@Injectable()
export class ShiftsService {
    constructor(
        @InjectModel(Shift.name) private readonly shiftModel: Model<ShiftDocument>,
    ) { }

    async getAllShifts(): Promise<ShiftDocument[]> {
        return this.shiftModel.find().exec();
    }

    async getShift(id: string | Types.ObjectId): Promise<ShiftDocument> {
        const idStr = id.toString();

        if (!mongoose.Types.ObjectId.isValid(idStr))
            throw new NotFoundException(`Shift with id ${idStr} not found`);

        const shift = await this.shiftModel.findById(idStr).exec();

        if (!shift)
            throw new NotFoundException(`Shift with id ${idStr} not found`);

        return shift;
    }

    async createShift(dto: CreateShiftDto): Promise<ShiftDocument> {
        const newShift = new this.shiftModel(dto);

        this.validateShiftTimes(newShift.startTime, newShift.endTime);

        if (newShift.graceInMinutes && newShift.graceInMinutes < 0)
            throw new NotFoundException('Grace in minutes must be non-negative');

        if (newShift.graceOutMinutes && newShift.graceOutMinutes < 0)
            throw new NotFoundException('Grace out minutes must be non-negative');

        return newShift.save();
    }

    private validateShiftTimes(startTime: string, endTime: string): void {
        const format = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;
        if (!format.test(startTime) || !format.test(endTime) || startTime === endTime) {
            throw new BadRequestException('Shift times must be distinct and use HH:mm format');
        }
    }

    async updateShift(id: string, dto: UpdateShiftDto): Promise<ShiftDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException(`Shift with id ${id} not found`);
        this.validateShiftTimes(dto.startTime, dto.endTime);
        const u = await this.shiftModel.findByIdAndUpdate(id, dto, { new: true });
        if (!u)
            throw new NotFoundException(`Shift with id ${id} not found`);
        return u
    }

    async deleteShift(id: string): Promise<ShiftDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Shift with id ${id} not found');
        const d = await this.shiftModel.findByIdAndDelete(id)
        if (!d)
            throw new NotFoundException('Shift with id ${id} not found');
        return d;
    }

    async getShiftEmployee(employeeId: Types.ObjectId): Promise<ShiftDocument> {
        const s = await this.shiftModel.findOne({ employeeId }).exec();
        console.log("this is the shift currently btw", s);
        return s;
    }
}
