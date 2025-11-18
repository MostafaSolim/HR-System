import {scheduleType, ShiftType, statusType} from "./enums";
import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Types} from "mongoose";

@Schema()
export class ShiftTemplate {
    @Prop({ required: true })
    name: string;

    @Prop({ index: true })
    code: string;

    @Prop({ enum: Object.values(ShiftType), required: true })
    type: ShiftType;

    @Prop({ required: true, default: Date.now})
    startTime: Date;

    @Prop({ required: true })
    endTime: Date;

    @Prop({ default: 15 })
    breakMinutes: number;

    @Prop({ ref: 'Employee' })
    createdBy?: Types.ObjectId;

    @Prop()
    notes: string;
} export const ShiftTemplateSchema = SchemaFactory.createForClass(ShiftTemplate);

@Schema()
export class EmployeeShiftAssignment {
    @Prop({ ref: "Employee"})
    employeeId?: Types.ObjectId;

    @Prop({ ref: "Department"})
    departmentId?: Types.ObjectId;

    @Prop({ ref: "Position"})
    positionId?: Types.ObjectId;

    @Prop({ ref: "ShiftTemplate", required: true })
    shiftTemplateId?: Types.ObjectId;

    @Prop({ required: true, default: Date.now })
    effectiveFrom: Date;

    @Prop({ enum: Object.values(statusType), required: true })
    status: statusType;

    @Prop()
    effectiveTo: Date;

    @Prop({enum: Object.values(scheduleType), required: true })
    scheduleType: scheduleType;

    @Prop()
    assignedBy: string;

    @Prop()
    assignReason: string;

    @Prop()
    assignedAt: Date;

    @Prop()
    AutoExpireAt: Date;

    @Prop({ default:false })
    expiryNotificationSent: boolean;
} export const EmployeeShiftAssignmentSchema = SchemaFactory.createForClass(EmployeeShiftAssignment);