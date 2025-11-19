import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import {CrossModule} from "../cross-module/cross-module.schema";
import mongoose from "mongoose";

@Schema({ timestamps: true })
export class LatenessAndPenalty {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "Employee" })
    employee:string;

    @Prop({ required: true })
    automaticDeductionPercentage: number;

    @Prop({ default: 5 })
    gracePeriodArrival: number;

    @Prop({ default: 5 })
    gracePeriodDeparture: number;

    @Prop({ default: 10 })
    latenessThreshold: number;

    @Prop ({ type: mongoose.Schema.Types.ObjectId, ref: "CrossModule" })
    crossModule: CrossModule;

} export const LatenessAndPenaltySchema = SchemaFactory.createForClass(LatenessAndPenalty)