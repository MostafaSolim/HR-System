import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { CreateShiftTypeDto, UpdateShiftTypeDto } from '../dto/shift.dto';
import { ShiftType, ShiftTypeDocument } from '../models/shift-type.schema';

@Injectable()
export class ShiftTypesService {
    constructor(
        @InjectModel(ShiftType.name) private readonly shiftTypeModel: Model<ShiftTypeDocument>,
    ) { }

    async getAllShiftTypes(): Promise<ShiftTypeDocument[]> {
        return this.shiftTypeModel.find().exec();
    }

    async getShiftType(id: string): Promise<ShiftTypeDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('ShiftType with id ${id} not found');
        const shiftType = await this.shiftTypeModel.findById(id)
        if (!shiftType)
            throw new NotFoundException('ShiftType with id ${id} not found');
        return shiftType;
    }

    async createShiftType(data: CreateShiftTypeDto): Promise<ShiftTypeDocument> {
        const bro = new this.shiftTypeModel(data);
        return await bro.save();
    }

    async updateShiftType(id: string, data: UpdateShiftTypeDto): Promise<ShiftTypeDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('ShiftType with id ${id} not found');
        const updatedShiftType = await this.shiftTypeModel.findByIdAndUpdate(id, data, { new: true })
        if (!updatedShiftType)
            throw new NotFoundException('ShiftType with id ${id} not found');
        return updatedShiftType;
    }

    async deleteShiftType(id: string): Promise<ShiftTypeDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('ShiftType with id ${id} not found');
        const deletedShiftType = await this.shiftTypeModel.findByIdAndDelete(id)
        if (!deletedShiftType)
            throw new NotFoundException('ShiftType with id ${id} not found');
        return deletedShiftType;
    }
}
