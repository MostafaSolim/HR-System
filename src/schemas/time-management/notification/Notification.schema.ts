import {holidayType, notificationType} from "../enums";

import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import {Schema as MongooseSchema, Types} from "mongoose";

@Schema()
export class Notification {
    @Prop({enum: Object.values(notificationType), default: "custom" })
    type: notificationType;

    @Prop({required: true, trim:true, ref: 'Employee', index: true})
    toEmployeeId: Types.ObjectId;

    @Prop({ enum: ['employee', 'hr', 'admin'], default: ['employee'] })
    toRole: string;

    @Prop({ required: true , type: MongooseSchema.Types.Mixed})
    payload: MongooseSchema.Types.Mixed;

    @Prop({default: Date.now})
    createdAt: Date;

    @Prop()
    sentAt: Date;

    @Prop({ type: [String], enum: ["email","sms","in-app"], default: ['in-app'] })
    channel: string[];

    @Prop({ type: [String], enum: ["pending","sent","failed"], default: ['pending'] })
    status: string[];
} export const NotificationSchema = SchemaFactory.createForClass(Notification);

@Schema()
export class Holiday {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, index: true })
    date: Date

    @Prop({ required: true, index: true, default: "public" })
    type: holidayType;

    @Prop()
    notes: string
} export const HolidaySchema = SchemaFactory.createForClass(Holiday);