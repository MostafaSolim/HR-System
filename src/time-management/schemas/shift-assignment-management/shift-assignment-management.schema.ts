import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import {assignmentStatus, assignmentType, shiftTypes} from "../enums";

@Schema({ timestamps: true })
export class ShiftAssignmentManagement {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "Employee" })
    employee:string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "Department" })
    departmentId:string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "Position" })
    positionId:string;

    @Prop([{type: mongoose.Schema.Types.ObjectId, ref: "Employee"}])
    bulkEmployeeIds: mongoose.Types.ObjectId[];

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "ShiftConfiguration", required: true })
    shiftConfigId: string;

    @Prop({ required: true, enum: Object.values(shiftTypes) })
    shiftType: shiftTypes;

    @Prop({required: true, enum: Object.values(assignmentType)})
    assignmentType: assignmentType;

    @Prop({default: Date.now})
    startDate:Date;

    @Prop({required:true})
    endDate:Date;

    @Prop({type: mongoose.Schema.Types.ObjectId, ref: "User", required: true})
    assignedBy:string;

    @Prop({required: true, enum: Object.values(assignmentStatus), default: assignmentStatus.PENDING})
    status: assignmentStatus;

    @Prop({default: Date.now})
    assignedAt:Date;

    @Prop({default: false})
    isExpired: boolean;

} export const ShiftAssignmentManagementSchema = SchemaFactory.createForClass(ShiftAssignmentManagement);