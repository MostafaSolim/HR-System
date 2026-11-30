import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { CreateScheduleRuleDto, UpdateScheduleRuleDto } from '../dto/schedule.dto';
import { ScheduleRule, ScheduleRuleDocument } from '../models/schedule-rule.schema';

export const rotatingPattern = /^([1-9]\d?) days on \/ ([1-9]\d?) days off$/i;

function validateScheduleRulePattern(pattern: string) {
    if (/days? on|days? off/i.test(pattern) && !rotatingPattern.test(pattern)) {
        throw new BadRequestException('Use a rotating pattern such as 4 days on / 3 days off');
    }
}

@Injectable()
export class ScheduleRulesService {
    constructor(
        @InjectModel(ScheduleRule.name) private readonly scheduleRuleModel: Model<ScheduleRuleDocument>,
    ) { }

    async getAllSchedule(): Promise<ScheduleRuleDocument[]> {
        return this.scheduleRuleModel
            .find().exec();
    }

    async getSchedule(id: string): Promise<ScheduleRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Schedule with id ${id} not found');
        let schedule = await this.scheduleRuleModel.findById(id).exec();
        if (!schedule)
            throw new NotFoundException('Schedule with id ${id} not found');
        return schedule
    }

    async createSchedule(data: CreateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        const bro = new this.scheduleRuleModel(data);
        validateScheduleRulePattern(bro.pattern);
        return await bro.save();
    }

    async updateSchedule(id: string, updateData: UpdateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Schedule with id ${id} not found');

        if (updateData.pattern !== undefined) validateScheduleRulePattern(updateData.pattern);
        const updated = await this.scheduleRuleModel.findByIdAndUpdate(id, updateData, { new: true });
        if (!updated) { throw new Error('Scheuld not found'); }
        return updated;
    }

    async deleteSchedule(id: string): Promise<ScheduleRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new NotFoundException('Schedule with id ${id} not found');

        const deleted = await this.scheduleRuleModel.findByIdAndDelete(id);
        if (!deleted) { throw new NotFoundException('Schedule not found') }
        return deleted
    }
}
