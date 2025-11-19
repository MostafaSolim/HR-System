import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";

@Schema({ timestamps: true })
export class Holiday {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    date: Date;

    @Prop({ required: true, default: false })
    isNationalHoliday: boolean;

    @Prop({ required: true, default: false })
    isOrganizationalHoliday: boolean;

    @Prop({ required: true, default: false })
    isWeekEnd: boolean;
} export const HolidaySchema = SchemaFactory.createForClass(Holiday);