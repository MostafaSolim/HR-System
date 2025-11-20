import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import mongoose from "mongoose";
import * as Mongoose from "mongoose";

@Schema()
export class RepeatedLateness {
    @Prop({ type: Mongoose.Schema.Types.ObjectId, ref: "Employee", required: true })
    employeeId: string;

    @Prop({ required: true })
    month: number;

    @Prop({ required: true })
    year: number;

    @Prop({ default: 0 })
    count: number;

    @Prop({ default: 5 })
    threshold: number;

    @Prop({ default: false })
    escalated: boolean;

    @Prop({ type: Mongoose.Schema.Types.ObjectId, ref: "Attendance", required: false })
    lastLatenessRecord?: string;

} export const RepeatedLatenessSchema = SchemaFactory.createForClass(RepeatedLateness);