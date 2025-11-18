import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

@Schema()
export class Overtime {
    @Prop({ default: true })
    enabled: boolean;

    @Prop({ default: true })
    approvalRequired: boolean;

    @Prop({ default: 1.5 })
    rateMultiplier: number;

    @Prop({ default: 4 })
    maxDailyHours: number;
}
export const OvertimeSchema = SchemaFactory.createForClass(Overtime);

@Schema()
export class Lateness {
    @Prop({ default: 5 })
    gracePeriodMinutes: number;

    @Prop({ default: 0 })
    penaltyPerMinute: number;

    @Prop({ default: 0 })
    penaltyCapPerDay: number;

    @Prop({ default: 30 })
    repeatedLatenessWindowDays: number;

    @Prop({ default: 3 })
    repeatedLatenessThreshold: number;
}
export const LatenessSchema = SchemaFactory.createForClass(Lateness);

@Schema()
export class WeekendWork {
    @Prop({ default: true })
    enabled: boolean;

    @Prop({ default: true })
    approvalRequired: boolean;

    @Prop({ default: 2 })
    rateMultiplier: number;
}
export const WeekendWorkSchema = SchemaFactory.createForClass(WeekendWork);

@Schema()
export class Escalation {
    @Prop({ default: true })
    enabled: boolean;

    @Prop({ default: 48 })
    escalateAfterHours: number;
}
export const EscalationSchema = SchemaFactory.createForClass(Escalation);

@Schema({ timestamps: true })
export class Policy {
    @Prop({ required: true })
    name: string;

    @Prop()
    description?: string;

    @Prop({ type: OvertimeSchema, default: () => ({}) })
    overtime: Overtime;

    @Prop({ type: LatenessSchema, default: () => ({}) })
    lateness: Lateness;

    @Prop({ type: WeekendWorkSchema, default: () => ({}) })
    weekendWork: WeekendWork;

    @Prop({ type: EscalationSchema, default: () => ({}) })
    escalation: Escalation;

    @Prop({ ref: "Employee", required: true })
    createdBy: Types.ObjectId;
}
export const PolicySchema = SchemaFactory.createForClass(Policy);
