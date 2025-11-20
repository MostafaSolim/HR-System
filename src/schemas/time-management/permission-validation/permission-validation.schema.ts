import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {permissionStatus, permissionType} from "../enums";
import {Schema as MongooseSchema} from "mongoose";

@Schema()
export class AttendancePayroll {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Employee', required: true })
    employeeId: string;

    @Prop({ type: String, enum: permissionStatus, default: permissionStatus.PENDING })
    status: permissionStatus;

    @Prop({ type: String, enum: permissionType, required: true })
    type: permissionType;

    @Prop({ required: true, default: 0 })
    maxPermissionHoursPerDay: number; // e.g., 2 hours per day

    @Prop({ required: true, default: 0 })
    maxPermissionHoursPerMonth: number; // e.g., 10 hours per month

    @Prop({ type: Boolean, default: false })
    deductForExceedingPermissions: boolean;

    @Prop({ type: Date, required: true })
    date: Date;

    @Prop({ required: true })
    hours: number;

    @Prop({ type: String })
    reason?: string;

} export const AttendancePayrollSchema = SchemaFactory.createForClass(AttendancePayroll);