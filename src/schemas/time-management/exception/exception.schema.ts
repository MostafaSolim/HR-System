import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import {Types } from "mongoose";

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