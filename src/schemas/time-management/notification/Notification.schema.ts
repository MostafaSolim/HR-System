import { holidayType, notificationType } from "../enums";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Schema as MongooseSchema, Types } from "mongoose";

@Schema({ timestamps: true })
export class Notification {
    @Prop({ type: String, enum: Object.values(notificationType), default: Object.values(notificationType)[0] })
    type: notificationType;

    @Prop({ required: true, ref: "Employee", index: true, type: MongooseSchema.Types.ObjectId })
    toEmployeeId: Types.ObjectId;

    @Prop({ type: [String], enum: ["employee", "hr", "admin"], default: ["employee"] })
    toRole: string[];

    @Prop({ required: true, type: MongooseSchema.Types.Mixed })
    payload: any;

    @Prop()
    sentAt?: Date;

    @Prop({ type: [String], enum: ["email", "sms", "in-app"], default: ["in-app"] })
    channel: string[];

    @Prop({ type: String, enum: ["pending", "sent", "failed"], default: "pending" })
    status: string;

    // --- Integration fields for internal subsystems ---
    @Prop({ ref: "ShiftAssignment" })
    shiftAssignmentId?: Types.ObjectId;

    @Prop({ ref: "EmployeeShiftAssignment" })
    employeeShiftAssignmentId?: Types.ObjectId;

    @Prop({ ref: "AttendanceRecord" })
    attendanceId?: Types.ObjectId;

    @Prop({ ref: "LeaveRequest" })
    leaveRequestId?: Types.ObjectId;

    @Prop()
    externalSource?: string;

    @Prop({ type: MongooseSchema.Types.Mixed })
    externalReference?: any;

    @Prop({ ref: "Employee" })
    createdBy?: Types.ObjectId;
} export const NotificationSchema = SchemaFactory.createForClass(Notification);

@Schema({ timestamps: true })
export class Holiday {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, index: true })
    date: Date;

    @Prop({ required: true, enum: Object.values(holidayType), default: Object.values(holidayType)[0] })
    type: holidayType;

    @Prop()
    notes?: string;

    @Prop({ ref: "ShiftTemplate" })
    linkedShiftId?: Types.ObjectId;

    @Prop({ ref: "EmployeeShiftAssignment" })
    linkedAssignmentId?: Types.ObjectId;

    @Prop()
    externalSource?: string;

    @Prop({ type: MongooseSchema.Types.Mixed })
    externalReference?: any;

    @Prop({ ref: "Employee" })
    createdBy?: Types.ObjectId;
}
export const HolidaySchema = SchemaFactory.createForClass(Holiday);
