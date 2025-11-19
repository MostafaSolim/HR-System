import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, {Schema as MongooseSchema} from "mongoose";
import {UserRole} from "../../../shared/schema";
import {shiftTypes} from "../enums";

@Schema({ timestamps: true })
export class CrossModule {
    @Prop({ required: true })
    id: string;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
    attendanceId: string;
} export const CrossModuleSchema = SchemaFactory.createForClass(CrossModule)