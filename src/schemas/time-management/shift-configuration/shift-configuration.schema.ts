// schemas/shift-configuration.schema.ts
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import {shiftStatus, shiftTypes} from "../enums";

@Schema({ timestamps: true })
export class ShiftConfiguration {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, enum: Object.values(shiftTypes) })
    shiftType: shiftTypes;

    @Prop({ required: true })
    displayName: string;

    @Prop({ required: true })
    startTime: Date;

    @Prop({ required: true })
    endTime: Date;

    @Prop({ default: 15 })
    breakDuration: number;

    @Prop({ default: 0 })
    overtimeThreshold: number;

    @Prop({ default: true })
    includesNightHours: boolean;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "Department" })
    departmentId?: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "Position" })
    positionId?: string;

    // For split shifts
    @Prop([{ segmentName: { type: String }, startTime: { type: String },
        endTime: { type: String }, breakDuration: { type: Number, default: 0 }}])
    splitSegments: {
        segmentName: string;
        startTime: string;
        endTime: string;
        breakDuration: number;
    }[];

    @Prop({ default: 0 })
    rotationCycleDays: number;

    @Prop([{ shiftConfig: { type: mongoose.Schema.Types.ObjectId, ref: "ShiftConfiguration" },
        durationDays: { type: Number }}]) rotationSequence: {
        shiftConfig: string;
        durationDays: number;
    }[];

    @Prop({ default: 5 })
    gracePeriodIn: number; // 7agat el late arrival

    @Prop({ default: 5 })
    gracePeriodOut: number; // leaving early yk

    @Prop({ default: 48 })
    maximumWeeklyHours: number;

    @Prop({ default: 12 })
    maximumConsecutiveDays: number;

    @Prop({ default: true })
    calculateNightDifferential: boolean;

    @Prop({ default: 1.1 })
    nightDifferentialRate: number;

    @Prop({ enum: Object.values(shiftStatus), default: shiftStatus.ACTIVE })
    status: shiftStatus;

    @Prop()
    description: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "User", required: true })
    createdBy: string;

    @Prop({ default: Date.now })
    effectiveFrom: Date;

    @Prop()
    effectiveUntil: Date;
} export const ShiftConfigurationSchema = SchemaFactory.createForClass(ShiftConfiguration);