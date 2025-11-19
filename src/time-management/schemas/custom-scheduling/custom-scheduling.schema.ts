import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import {UserRole} from "../../../shared/schema";
import {shiftTypes} from "../enums";

@Schema({ _id: false , timestamps: true })
class FlexWindow {
  @Prop({ required: true })
  earliestStart: string;

  @Prop({ required: true })
  latestStart: string;

  @Prop({  })
  minDailyHours?: number;

  @Prop({  })
  maxDailyHours?: number;
} const FlexWindowSchema = SchemaFactory.createForClass(FlexWindow);

@Schema({ _id: false })
class WeeklyDayRule {
  @Prop({ required: true, min: 0, max: 6, description: "0=Sunday .. 6=Saturday" })
  dayOfWeek: number;

  @Prop({ required: true})
  working: boolean;

  @Prop({})
  expectedHours?: number;
} const WeeklyDayRuleSchema = SchemaFactory.createForClass(WeeklyDayRule);

@Schema({ _id: false })
class RotationalEntry {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  workingDays: number;

  @Prop({ required: true})
  offDays: number;
} const RotationalEntrySchema = SchemaFactory.createForClass(RotationalEntry);

@Schema({ _id: false })
class CompressedWork {
  @Prop({ required: true })
  workDaysPerCycle: number;

  @Prop({ required: true })
  totalHoursPerCycle: number;

  @Prop({ required: true })
  cycleWeeks: number;
} const CompressedWorkSchema = SchemaFactory.createForClass(CompressedWork);

@Schema({ timestamps: true })
export class CustomScheduling {
  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ required: true, enum: Object.values(shiftTypes)})
  type: shiftTypes;

  @Prop({ type: FlexWindowSchema, required: false })
  flexWindow?: FlexWindow;

  @Prop({ type: [WeeklyDayRuleSchema], required: false })
  weeklyPattern?: WeeklyDayRule[];

  @Prop({ type: [RotationalEntrySchema], required: false })
  rotationalPattern?: RotationalEntry[];

  @Prop({ type: CompressedWorkSchema, required: false })
  compressedWork?: CompressedWork;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: false })
  createdBy?: mongoose.Types.ObjectId;

  @Prop({ required: false })
  effectiveFrom?: Date;

  @Prop({ required: false })
  effectiveTo?: Date;

  @Prop({ default: true })
  isActive: boolean;
} export const CustomSchedulingSchema = SchemaFactory.createForClass(CustomScheduling);