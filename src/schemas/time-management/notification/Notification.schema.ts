import {holidayType, notificationType, punchType, sourceType, statusType2} from "../enums";

import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

import { Employee } from "../Shared Schema/employee.schema";
import { Department } from "../Shared Schema/department.schema";
import { Position } from "../Shared Schema/position.schema";

import { PayrollSync } from "../Payroll/payroll-sync.schema"; //dummy for now

@Schema()
export class Notification {
    @Prop({enum: Object.values(notificationType), default: "custom" })
    type: notificationType;

    @Prop({required: true, trim:true, ref: 'Employee', index: true})
    toEmployeeId: Types.ObjectId;

    @Prop({ enum: ['employee', 'hr', 'admin'], default: ['employee'] })
    toRole: string;

    @Prop({ required: true })
    payload: Types.Mixed;


    @Prop({default: Date.now})
    createdAt: Date;

    @Prop()
    sentAt: Date;

    @Prop({ type: [String], enum: ["email","sms","in-app"], default: ['in-app'] })
    channel: string[];

    @Prop({ type: [String], enum: ["pending","sent","failed"], default: ['pending'] })
    status: string[];
} export const NotificationSchema = SchemaFactory.createForClass(Notification);




// ========================
// Temporary Partition
// ========================



export class Holiday {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, index: true })
    date: Date

    @Prop({ required: true, index: true, default: "public" })
    type: holidayType;

    @Prop()
    notes: string
} export const HolidaySchema = SchemaFactory.createForClass(Holiday);

export class WeeklyRestDays{
    @Prop({required: true, enum: [0,1,2,3,4,5,6]})
    weekday: Number;

    @Prop()
    appliesTo: { departments: [String], positions: [String] }
} export const WeeklyRestDaySchema = SchemaFactory.createForClass(WeeklyRestDays);

export class Punch {
    @Prop({required: true, default: Date.now})
    time: Date;

    @Prop({default: "in", enum: Object.values(punchType)})
    type: punchType;

    @Prop({enum: Object.values(sourceType), default: "kiosk"})
    source: sourceType;

    @Prop({default: false})
    corrected: boolean;

    @Prop({ ref: "ExceptionRequest" })
    correctionId?: Types.ObjectId;

} export const PunchSchema = SchemaFactory.createForClass(Punch);

@Schema()
export class Attendance {
    @Prop({ref: "Employee", required: true, index: true})
    employeeId?: Types.ObjectId;

    @Prop({required: true, index: true})
    date: Date;

    @Prop({ type: [PunchSchema], default: [] })
    punches: Punch[];

    @Prop({default: Date.now()})
    firstIn: Date

    @Prop()
    lastOut: Date

    @Prop()
    totalWorkedMinutes: number;

    @Prop({default: 0 })
    overtimeMinutes: number;

    @Prop({enum: Object.values(statusType2), default: "present"})
    status: statusType2;

    @Prop({ default: false })
    validatedAgainstShift: boolean;

    @Prop({ref: "Employee"})
    validatorId?: Types.ObjectId;

    @Prop({default: Date.now })
    validatedAt: Date

    @Prop({default: false })
    missedPunchAlertSent: boolean;

    @Prop({ref: "ExceptionRequest"})
    pendingCorrectionRequestId?: Types.ObjectId;

    @Prop()
    remarks: string
} export const AttendanceSchema = SchemaFactory.createForClass(Attendance);

@Schema({ _id: false })
export class WorkflowStep {
    @Prop({ref: "Employee"})
    actorId?: Types.ObjectId;

    @Prop()
    role: string;

    @Prop({enum: ["requested","approved","rejected","escalated","commented"], required: true })
    action: string;

    @Prop()
    comment: string;

    @Prop({default: Date.now})
    timestamp: Date;
} export const WorkflowStepSchema = SchemaFactory.createForClass(WorkflowStep);

@Schema()
export class ExceptionRequest {
    @Prop({trim: true, index: true})
    requestNumber: string;

    @Prop({required: true, trim: true, ref: 'Employee', index: true})
    employeeId: string;

    @Prop({trim: true, ref: 'Attendance'})
    attendanceId: string;

    @Prop({type: String, enum: ["correction", "overtime", "permission"], required: true})
    type: string;

    @Prop({type: Object})
    payload: {
        clockIn?: Date;
        clockOut?: Date;
        newStatus?: string;
        overtimeMinutes?: number;
        reason?: string;
    };

    @Prop({default: Date.now})
    submittedAt: Date;

    @Prop({type: String, enum: ["web", "mobile"], default: "web"})
    submittedVia: string;

    @Prop({enum: ["pending", "approved", "rejected", "escalated", "withdrawn"], default: "pending"})
    status: string;

    @Prop({ref: "Employee"})
    currentApproverId?: Types.ObjectId;

    @Prop()
    autoEscalationAt: Date;

    @Prop({type: Types.ObjectId, ref: "Employee", default: ""})
    history: [typeof WorkflowStepSchema];

    @Prop()
    resolvedAt: Date;

    @Prop({ref: 'PermissionPolicy'})
    policyId?: Types.ObjectId;

    @Prop({ref: "Employee"})
    resolvedBy?: Types.ObjectId;

    @Prop({default: Date.now, ref: 'PayrollSync'})
    payrollSyncId?: Types.ObjectId;

    @Prop({default: false})
    archived: boolean;
} export const ExceptionRequestSchema = SchemaFactory.createForClass(ExceptionRequest);

export class AuditLog {
    @Prop({ref: "Employee"})
    actorId?: Types.ObjectId;

    @Prop({required: true})
    action: string;

    @Prop()
    targetCollection: string;

    @Prop({ref: "Employee"})
    targetId: Types.ObjectId;

    @Prop()
    before: Types.Mixed;

    @Prop()
    after: Types.Mixed;

    @Prop({default: Date.now})
    timestamp: Date;

    @Prop()
    notes: string
} export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);