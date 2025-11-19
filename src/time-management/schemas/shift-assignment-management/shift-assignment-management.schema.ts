import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
import { shiftConfig } from "../enums";

@Schema({ timestamps: true })
export class ShiftAssignmentManagement extends Document {
    @Prop({required:true})
    id: string;

    @Prop({ type: Types.ObjectId, ref: "Employee" })
    employee: string;

    @Prop({required:true, ref: "Department"})
    departmentId: string;

    @Prop({required:true, ref: "Position"})
    positionId: string;

    @Prop({required:true, enum: Object.values(shiftConfig) })
    shiftConfig: shiftConfig;

    @Prop({required:true, default: Date.now})
    startDate: Date;

    @Prop({required:true})
    endDate: Date;

    @Prop({required:true})
    assignedBy: string;

    @Prop({required:true, default: Date.now})
    assignedAt: Date;

} export const ShiftAssignmentManagementSchema = SchemaFactory.createForClass(ShiftAssignmentManagement);