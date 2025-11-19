import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
import {ApprovalType, WorkType} from "../enums";

/*
I want to configure overtime and short-time rules
(including weekend, holiday, and pre-approval types)
so that attendance and payroll comply with policies.
 */

@Schema({ timestamps: true })
export class OvertimeConfiguration {
    @Prop({ required: true, enum: Object.values(WorkType) })
    workType: WorkType;

    @Prop({ required: true })
    hoursThreshold: number;

    @Prop({ default: ApprovalType.PRE_APPROVAL, enum: Object.values(ApprovalType) })
    approvalType: ApprovalType;

    @Prop({ default: true })
    affectsPayroll: boolean;

    @Prop({ type: [String], default: [] })
    applicableDepartments: string[];

    @Prop({ type: String, default: null })
    notes?: string;
} export const OvertimeConfigurationSchema = SchemaFactory.createForClass(OvertimeConfiguration);