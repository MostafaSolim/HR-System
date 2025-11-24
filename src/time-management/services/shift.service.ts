import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';

import { ShiftDocument,Shift } from '../models/shift.schema';

import { UpdateShiftDto } from '../dtos/shift.dto';
import { ShiftDTO } from '../dtos/shiftListItemDTO.dto';
import { CreateShiftDto } from '../dtos/shift.dto';

/*
As a System Admin/HR Admin,
I want to assign shifts to employees (individually, by department, or by position)
and manage their statuses (Approved, Cancelled, Expired, etc.)

As an HR Manager/System Admin,
I want to define and configure shift types (Normal, Split, Overnight, Rotational, etc.)
and their corresponding names so that different work arrangements are supported consistently.

Shifts must be assigned per employee for a defined term and hold statuses
(Approved, Cancelled, Entered, Expired, Postponed, Rejected, Submitted).

Shift schedules must be assignable by Department, Position, or Individual.

As a System Admin/HR Admin,
I want to define national holidays, organizational holidays, and weekly rest days
so that no shifts or attendance penalties are applied during those times.

Shift Configuration & Types Defines and configures standard shift types (Normal, Split, Overnight, Rotational) and naming templates that will be used across the organization.

Shift templates are created and stored for use in scheduling; foundational data for later attendance tracking.

Shift Assignment Management Assigns configured shifts to employees (individually, by department, or position).
Updates shift statuses (Approved, Cancelled, Expired).

Employee schedules generated; valid shift assignments created for attendance validation.

Shift Expiry Notification & Renewal Sends notifications when a shift assignment nears expiry,
prompting renewal or reassignment.
Alerts generated for HR; expiring shifts either renewed or archived.
*/

@Injectable()
export class ShiftService {
    constructor(
        @InjectModel(Shift.name) private Shift: mongoose.Model<ShiftDocument>
    ) { }

    async getAllShifts(): Promise<ShiftDocument[]> {
        return this.Shift.find();
    }

    async getShift(id: string): Promise<ShiftDocument | null> {
        if (!mongoose.Types.ObjectId.isValid(id))
            return null;
        return this.Shift.findById(id);
    }

    async getShiftsByShiftType(shiftTypeId: string): Promise<ShiftDocument[]> {
        return this.Shift.find({ shiftType: shiftTypeId });
    }

    async getAlmostExpiredShifts(beforeDate: Date): Promise<ShiftDocument[]> {
        return this.Shift.find({
            endDate: { $lte: beforeDate },
            status: { $ne: 'Expired' },
        });
    }

    async getAllExpiredShifts(): Promise<ShiftDocument> {
        const today = new Date();
        return this.Shift.find({
            endDate: { $lt: today },
            status: 'Expired',
        });
    }

    async createShift(dto: CreateShiftDto): Promise<ShiftDocument> {
        const newShift = new this.Shift(dto);
        const n = await newShift.save();
        return n;
    }

    async updateShift(id: string, dto: UpdateShiftDto): Promise<ShiftDTO | null> {
        return this.Shift.findByIdAndUpdate(id, dto, { new: true });
    }
}
