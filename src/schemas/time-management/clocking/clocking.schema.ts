import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import {clockType} from "../enums";

@Schema({ timestamps: true })
export class Clocking {
    @Prop({required:true})
    id:string;

    @Prop({enum:Object.values(clockType), default:"OUT", required:true})
    clockType: clockType;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true })
    employee: string;

    @Prop({ required: true, default: Date.now })
    clockTime: Date;

    // Incase I would need to link those two yk?
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "ShiftAssignment", required: true })
    shiftAssignment: mongoose.Schema.Types.ObjectId;

    // Manual corrections if the guy forgot, cut bro some slack
    @Prop({ type: Boolean, default: false })
    corrected: boolean;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "User" })
    correctedBy: mongoose.Schema.Types.ObjectId;

    @Prop()
    correctedAt: Date;

    @Prop()
    correctionReason: string;

} export const ClockingSchema = SchemaFactory.createForClass(Clocking);