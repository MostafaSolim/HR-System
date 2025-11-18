import { scheduleType, shiftType, statusType } from "../enums";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types, Schema as MongooseSchema } from "mongoose";

@Schema({ timestamps: true })
export class ShiftTemplate {
    @Prop({ required: true })
    name: string;

    @Prop({ index: true })
    code: string;

    @Prop({ enum: Object.values(shiftType), required: true })
    type: shiftType;

    @Prop({ required: true })
    startTime: Date;

    @Prop({ required: true })
    endTime: Date;

    @Prop({ default: 15 })
    breakMinutes: number;

    @Prop({ ref: 'Employee' })
    createdBy?: Types.ObjectId;

    @Prop()
    notes: string;

    @Prop({ enum: ['Active', 'Inactive', 'Archived'], default: 'Active' })
    status: string;
} export const ShiftTemplateSchema = SchemaFactory.createForClass(ShiftTemplate);

@Schema({ timestamps: true })
export class EmployeeShiftAssignment {
    @Prop({ required: true, ref: "Employee", index: true, type: MongooseSchema.Types.ObjectId })
    employeeId: Types.ObjectId;

    @Prop({ required: true, ref: "Department", type: MongooseSchema.Types.ObjectId })
    departmentId: Types.ObjectId;

    @Prop({ required: true, ref: "Position", type: MongooseSchema.Types.ObjectId })
    positionId: Types.ObjectId;

    @Prop({ required: true, ref: "ShiftTemplate", type: MongooseSchema.Types.ObjectId })
    shiftTemplateId: Types.ObjectId;

    @Prop({ required: true })
    effectiveFrom: Date;

    @Prop()
    effectiveTo?: Date;

    @Prop({ enum: Object.values(statusType), required: true })
    status: statusType;

    @Prop({ enum: Object.values(scheduleType), required: true })
    scheduleType: scheduleType;

    @Prop()
    assignedBy: string;

    @Prop()
    assignReason: string;

    @Prop()
    assignedAt: Date;

    @Prop()
    autoExpireAt?: Date;

    @Prop({ default: false })
    expiryNotificationSent: boolean;

    @Prop({ enum: ["Pending", "Approved", "Rejected", "Escalated"], default: "Pending" })
    approvalStatus: string;

    @Prop({ ref: "Employee" })
    approvedBy?: Types.ObjectId;

    @Prop()
    approvedAt?: Date;

    @Prop({ default: false })
    escalationSent: boolean;

    @Prop()
    deviceId?: string;

    @Prop()
    terminalId?: string;

    @Prop()
    location?: string;

    @Prop({ ref: "VacationPackage" })
    vacationPackageId?: Types.ObjectId;

    @Prop({ type: [Date] })
    holidays?: Date[];

    @Prop({ ref: "Employee" })
    createdBy?: Types.ObjectId;
} export const EmployeeShiftAssignmentSchema = SchemaFactory.createForClass(EmployeeShiftAssignment);


@Schema({ timestamps: true })
export class CustomSchedule {
    @Prop({ ref: 'Employee', required: true })
    employeeId: Types.ObjectId;

    @Prop({ ref: 'EmployeeShiftAssignment', required: true })
    shiftAssignmentId: Types.ObjectId; // link to assigned shift

    @Prop({ type: [Number], required: true, validate: [(val: number[]) => val.length === 7, 'weeklyPattern must have 7 values'] })
    weeklyPattern: number[];

    @Prop({ default: 'flexible', enum: ['flexible', 'compressed', 'rotational'] })
    type: string;

    @Prop()
    startTime: Date;

    @Prop()
    endTime: Date;

    @Prop()
    notes: string;
} export const CustomScheduleSchema = SchemaFactory.createForClass(CustomSchedule);