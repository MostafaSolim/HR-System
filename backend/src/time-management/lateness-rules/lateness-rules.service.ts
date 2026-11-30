import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { CreateLatenessRuleDto, UpdateLatenessRuleDto } from '../dto/attendance.dto';
import { ShiftDocument } from '../models/shift.schema';
import { LatenessRule, LatenessRuleDocument } from '../models/lateness-rule.schema';
import { buildDateFromTime } from '../time-management.utils';

@Injectable()
export class LatenessRulesService {
    constructor(
        @InjectModel(LatenessRule.name) private readonly latenessRuleModel: Model<LatenessRuleDocument>,
    ) { }

    async getAllLateness(): Promise<LatenessRuleDocument[]> {
        const all = await this.latenessRuleModel.find().exec();
        if (all.length > 0) {
            await this.setActiveMostRecentLatenessRule();
        }
        return all;
    }

    async calculateDeduction(lateMinutes: number, ratePerMinute: number): Promise<number> {
        return lateMinutes * ratePerMinute;
    }

    private calculateLateness(punchIn: Date, shiftStart: Date, totalGrace: number): number {
        const graceEnd = new Date(shiftStart.getTime() + totalGrace * 60000);

        if (punchIn <= graceEnd) return 0;

        return Math.floor((punchIn.getTime() - graceEnd.getTime()) / 60000);
    }

    async computeLateness(punchIn: Date, shift: ShiftDocument) {
        const rule = await this.latenessRuleModel.findOne({ active: true });
        if (!rule) return { lateMinutes: 0, deduction: 0 };

        const shiftStart = buildDateFromTime(shift.startTime, punchIn);
        const totalGrace = shift.graceInMinutes + rule.gracePeriodMinutes;
        const lateMinutes = this.calculateLateness(punchIn, shiftStart, totalGrace);
        const deduction = this.calculateDeduction(lateMinutes, rule.deductionForEachMinute);

        return { lateMinutes, deduction };
    }

    async getLateness(id: string): Promise<LatenessRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('lateness rule with id ${id} not found');

        const rule = await this.latenessRuleModel.findById(id).exec();
        if (!rule)
            throw new NotFoundException('lateness rule with id ${id} not found');
        await this.setActiveMostRecentLatenessRule();

        return rule;
    }

    async createLateness(data: CreateLatenessRuleDto,): Promise<LatenessRuleDocument> {
        const record = new this.latenessRuleModel(data);
        await this.setActiveMostRecentLatenessRule();
        return record.save();
    }

    async updateLateness(id: string, data: UpdateLatenessRuleDto): Promise<LatenessRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('lateness rule with id ${id} not found');

        const updated = await this.latenessRuleModel.findByIdAndUpdate(id, data, {
            new: true,
        });

        if (!updated)
            throw new NotFoundException('lateness rule with id ${id} not found');

        const activeLateness = await this.latenessRuleModel.find({ active: true }).exec();

        if (activeLateness.length > 1) { await this.setActiveMostRecentLatenessRule(); }

        return updated;
    }

    async deleteLateness(id: string): Promise<LatenessRuleDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('lateness rule with id ${id} not found');

        const deleted = await this.latenessRuleModel.findByIdAndDelete(id);

        if (!deleted)
            throw new NotFoundException('lateness rule with id ${id} not found');

        const countBefore = await this.latenessRuleModel.countDocuments();

        if (countBefore <= 1) {
            throw new BadRequestException('Cannot delete the last lateness rule. System must have at least one rule.');
        }

        return deleted;
    }

    async setActiveMostRecentLatenessRule(): Promise<void> {
        // Deactivate all current active lateness rules
        await this.latenessRuleModel.updateMany(
            { active: true }, // Find active rules
            { active: false } // Set them as inactive
        );

        // Find the most recent lateness rule
        const mostRecentRule = await this.latenessRuleModel.findOne()
            .sort({ _id: -1 }) // Sort by the most recent (_id is typically generated incrementally)
            .exec();

        if (mostRecentRule) {
            mostRecentRule.active = true; // Set the most recent rule as active
            await mostRecentRule.save(); // Save the updated rule
        } else {
            throw new Error("No lateness rules found.");
        }
    }

    async reseedLatenessRule() {
        try {
            console.log('Reseeding LatenessRule...');
            // You can call your seeding function here, or create a default LatenessRule
            await this.latenessRuleModel.create({
                name: 'Standard Lateness',
                gracePeriodMinutes: 15,
                deductionForEachMinute: 1,
                active: true,
            });
            console.log('LatenessRule reseeded.');
        } catch (error) {
            console.error('Error during LatenessRule reseeding:', error);
        }
    }
}
