import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import {exceptionStatus, exceptionType} from "../enums";

@Schema({timestamps: true})
export class TimeException {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true })
    employee: string;

    @Prop({type: String, enum: Object.values(exceptionType), required: true})
    type: exceptionType;

    @Prop({ type: Date, required: true })
    date: Date;

    @Prop()
    requestedStart?: Date;

    @Prop()
    requestedEnd?: Date;

    @Prop()
    notes?: string;

    @Prop({type: String, enum: Object.values(exceptionStatus), default: 'pending'})
    status: exceptionStatus;

    @Prop({ type: Date })
    escalationDeadline?: Date;

    @Prop({type: mongoose.Schema.Types.ObjectId, ref: 'User'})
    escalatedTo?: string;

    @Prop({type: mongoose.Schema.Types.ObjectId, ref: 'User'})
    reviewedBy?: string;

    @Prop()
    reviewNotes?: string;

    @Prop({type: Date, default: Date.now})
    createdAt?: Date;

    @Prop({type: Date})
    updatedAt?: Date;


} export const TimeExceptionSchema = SchemaFactory.createForClass(TimeException);