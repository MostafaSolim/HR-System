import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import {ApprovalType, WorkType} from "../enums";
import { Types, Schema as MongooseSchema } from 'mongoose';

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

    @Prop({ type: [MongooseSchema.Types.ObjectId], ref: "Department", default: [] })
    applicableDepartments: Types.ObjectId[];

    @Prop({ type: String, default: null })
    notes?: string;
} export const OvertimeConfigurationSchema = SchemaFactory.createForClass(OvertimeConfiguration);