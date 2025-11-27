import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { Holiday, HolidayDocument } from '../models/holiday.schema';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';
import { CreateShiftDto, CreateShiftTypeDto, UpdateShiftDto, UpdateShiftTypeDto } from '../dtos/shift.dto';
import { Shift, ShiftDocument } from '../models/shift.schema';
import { ShiftAssignment, ShiftAssignmentDocument } from '../models/shift-assignment.schema';
import { CreateShiftAssignmentDtoDepartment, CreateShiftAssignmentDtoEmployee, CreateShiftAssignmentDtoPosition, UpdateShiftAssignmentDtoDepartment, UpdateShiftAssignmentDtoEmployee, UpdateShiftAssignmentDtoPosition } from '../dtos/shiftassignment.dto';
import { CreateScheduleRuleDto, UpdateScheduleRuleDto } from '../dtos/schedule.dto';
import { ScheduleRuleDocument } from '../models/schedule-rule.schema';
import { ShiftTypeDocument } from '../models/shift-type.schema';
import { OvertimeRuleDocument } from '../models/overtime-rule.schema';

@Injectable()
export class TimeManagementService {
    constructor(
        @InjectModel(Holiday.name) private holidayModel: Model<HolidayDocument>,
        @InjectModel(Shift.name) private readonly shiftModel: Model<ShiftDocument>,
        @InjectModel(ShiftAssignment.name) private readonly shiftAssignmentModel: Model<ShiftAssignmentDocument>,
        @InjectModel('ScheduleRule') private readonly scheduleRuleModel: Model<ScheduleRuleDocument>,
        @InjectModel('ShiftType') private readonly shiftTypeModel: Model<ShiftTypeDocument>,
        @InjectModel('OvertimeRule') private readonly overtimeModel: Model<OvertimeRuleDocument>,
    ) {}

    async getHolidayById(id: string): Promise<Holiday> {
        const holiday = await this.holidayModel.findById(id).exec();
        if (!holiday) {
            throw new NotFoundException('Holiday with id ${id} not found');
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
            throw new NotFoundException('Holiday with id ${id} not found');}
        return updatedHoliday;
    }

    async deleteHoliday(id: string): Promise<Holiday> {
        const deletedHoliday = await this.holidayModel.findByIdAndDelete(id).exec();
        if (!deletedHoliday) {
            throw new NotFoundException('Holiday with id ${id} not found');
        }
        return deletedHoliday;
    }

    async getAllShifts(): Promise<ShiftDocument[]> {
        return this.shiftModel.find().exec();
    }

    async getShift(id: string): Promise<ShiftDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Shift with id ${id} not found');
        const g = await this.shiftModel.findById(id).exec();
        if(!g) throw new NotFoundException('Shift with id ${id} not found');
        return g;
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

    async updateShift(id: string, dto: UpdateShiftDto): Promise<ShiftDocument> {
        if( !mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Shift with id ${id} not found');
        const u = await this.shiftModel.findByIdAndUpdate(id, dto, { new: true });
        if(!u)
            throw new NotFoundException('Shift with id ${id} not found');
        return u
    }

    async deleteShift(id: string): Promise<ShiftDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Shift with id ${id} not found');
        const d = await this.shiftModel.findByIdAndDelete(id)
        if(!d)
            throw new NotFoundException('Shift with id ${id} not found');
        return d;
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

    // ===========================================
    //          shift assignment w keda
    // ===========================================

    async getShiftByDepartment(d: string): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentModel
        .find({ departmentId: new Types.ObjectId(d) })
        .populate('shiftId')
    }

    async getShiftByEmployee(d: string): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentModel
        .find({ employeeId: new Types.ObjectId(d) })
        .populate('shiftId')
    }

    async getShiftByPosition(d: string): Promise<ShiftAssignmentDocument[]> {
        return this.shiftAssignmentModel
        .find({ positionId: new Types.ObjectId(d) })
        .populate('shiftId')
    }
  
    //
    //
    //

    async createShiftByDepartment(shiftData: CreateShiftAssignmentDtoDepartment): Promise<ShiftAssignment> {
        const bro = new this.shiftAssignmentModel(shiftData);
        return await bro.save();
    }

    async createShiftByEmployee(shiftData: CreateShiftAssignmentDtoEmployee): Promise<ShiftAssignment> {
        const bro = new this.shiftAssignmentModel(shiftData);
        return await bro.save();
    }

    async createShiftByPosition(shiftData: CreateShiftAssignmentDtoPosition): Promise<ShiftAssignment> {
        const bro = new this.shiftAssignmentModel(shiftData);
        return await bro.save();
    }

    //
    //
    //

    async updateShiftByDepartment(id: string, updateData: UpdateShiftAssignmentDtoDepartment): Promise<ShiftAssignmentDocument> {
        if (!Types.ObjectId.isValid(id)) {throw new Error('Invalid position ID');}
  
        const updated = await this.shiftAssignmentModel.findOneAndUpdate(
        { departmentId: new Types.ObjectId(id) },
        updateData,
        { new: true }
    );

    if (!updated) {throw new Error('Shift assignment not found');}

    return updated;
    }

    async updateShiftByEmployee(id: string, updateData: UpdateShiftAssignmentDtoEmployee): Promise<ShiftAssignmentDocument> {
        if (!Types.ObjectId.isValid(id)) {throw new Error('Invalid position ID');}
  
        const updated = await this.shiftAssignmentModel.findOneAndUpdate(
        { employeeId: new Types.ObjectId(id) },
        updateData,
        { new: true }
    );

    if (!updated) {throw new Error('Shift assignment not found');}

    return updated;
    }

    async updateShiftByPosition(id: string, updateData: UpdateShiftAssignmentDtoPosition): Promise<ShiftAssignmentDocument> {
        if (!Types.ObjectId.isValid(id)) {throw new Error('Invalid position ID');}
  
        const updated = await this.shiftAssignmentModel.findOneAndUpdate(
        { positionId: new Types.ObjectId(id) },updateData,{ new: true });
    if (!updated) {throw new Error('Shift assignment not found');}
    
    return updated;
    }

    //
    //
    //

    async deleteShiftByEmployee(id: string): Promise<ShiftAssignmentDocument> {
        if (!Types.ObjectId.isValid(id)) {throw new Error('Invalid employee ID');}
  
        const deleted = await this.shiftAssignmentModel.findByIdAndDelete({ employeeId: new Types.ObjectId(id) });
    
        if (!deleted) {throw new NotFoundException('Shift not found for this employee')}
    
        return deleted;
    }

    async deleteShiftByPosition(id: string): Promise<ShiftAssignmentDocument> {
        if (!Types.ObjectId.isValid(id)) {throw new Error('Invalid position ID');}
  
        const deletedShift = await this.shiftAssignmentModel.findByIdAndDelete({ positionId: new Types.ObjectId(id) });
    
        if (!deletedShift) {throw new NotFoundException('Shift not found for this position')}
    
        return deletedShift;
    }

    async deleteShiftByDepartment(id: string): Promise<ShiftAssignmentDocument> {
        if (!Types.ObjectId.isValid(id)) {throw new Error('Invalid department ID')}
  
        const deletedShift = await this.shiftAssignmentModel.findByIdAndDelete({ departmentId: new Types.ObjectId(id) });
    
        if (!deletedShift) {throw new NotFoundException('Shift not found for this department')}
    
        return deletedShift;
    }

    //
    //
    //

    async getAllSchedule():Promise<ScheduleRuleDocument[]> {
        return this.scheduleRuleModel
        .find().exec();
    }

    async getSchedule(id:string):Promise<ScheduleRuleDocument> {
        if(!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Schedule with id ${id} not found');
        let schedule = await this.scheduleRuleModel.findById(id).exec();
        if(!schedule)
            throw new NotFoundException('Schedule with id ${id} not found');
        return schedule
    }

    async createSchedule(data: CreateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        const bro = new this.scheduleRuleModel(data);
        return await bro.save();
    }

    async updateSchedule(id: string, updateData: UpdateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        if(!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Schedule with id ${id} not found');
  
        const updated = await this.scheduleRuleModel.findByIdAndUpdate(id,updateData , { new: true });
        if (!updated) {throw new Error('Scheuld not found');}
        return updated;
    }

    async deleteSchedule(id: string): Promise<ScheduleRuleDocument> {
        if(!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Schedule with id ${id} not found');
        
        const deleted = await this.scheduleRuleModel.findByIdAndDelete(id);
        if (!deleted) {throw new NotFoundException('Schedule not found')}
        return deleted
    }

    //
    //
    //

    async getAllShiftTypes(): Promise<ShiftTypeDocument[]> {
        return this.shiftTypeModel.find().exec();
    }

    async getShiftType(id:string):Promise<ShiftTypeDocument> {
        if(!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('ShiftType with id ${id} not found');
        const shiftType = await this.shiftTypeModel.findById(id)
        if(!shiftType)
            throw new NotFoundException('ShiftType with id ${id} not found');
        return shiftType;
    }

    async createShiftType(data: CreateShiftTypeDto): Promise<ShiftTypeDocument> {
        const bro = new this.shiftTypeModel(data);
        return await bro.save();
    }

    async updateShiftType(id:string,data: UpdateShiftTypeDto): Promise<ShiftTypeDocument> {
        if(!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('ShiftType with id ${id} not found');
        const updatedShiftType = await this.shiftTypeModel.findByIdAndUpdate(id,data,{ new: true })
        if(!  updatedShiftType)
            throw new NotFoundException('ShiftType with id ${id} not found');
        return updatedShiftType;
    }

    async deleteShiftType(id:string):Promise<ShiftTypeDocument> {
        if(!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('ShiftType with id ${id} not found');
        const deletedShiftType = await this .shiftTypeModel.findByIdAndDelete(id)
        if(! deletedShiftType)
            throw new NotFoundException('ShiftType with id ${id} not found');
        return deletedShiftType;
    }

    //
    //
    //

    async getAllOvertimeRule(): Promise<OvertimeRuleDocument[]> {
        return this.overtimeModel.find().exec();
    }

    async getOvertimeRule(id:string):Promise<OvertimeRuleDocument> {
        if(!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Overtime thing with id ${id} not found');
        const type = await this.overtimeModel.findById(id)
        if(!type) throw new NotFoundException('Overtime thing with id ${id} not found');
        return type;
    }

    async createOvertimeRule(data: CreateShiftTypeDto): Promise<OvertimeRuleDocument> {
        const bro = new this.overtimeModel(data);
        return await bro.save();
    }

    async updateOvertimeRule(id:string,data: UpdateShiftTypeDto): Promise<OvertimeRuleDocument> {
        if(!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Overtime thing with id ${id} not found');
        const updated = await this.overtimeModel.findByIdAndUpdate(id,data,{ new: true })
        if(!  updated) throw new NotFoundException('Overtime thing with id ${id} not found');
        return updated;
    }

    async deleteOvertimeRule(id:string):Promise<OvertimeRuleDocument> {
        if(!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Overtime thing with id ${id} not found');
        const deleted = await this.overtimeModel.findByIdAndDelete(id)
        if(! deleted) throw new NotFoundException('Overtime thing with id ${id} not found');
        return deleted;
    }

    async escalatePendingRequests() : Promise<{message:string}> {
        // this is ay kalam
        return {message: 'Escalation process initiated.'};
    }
}