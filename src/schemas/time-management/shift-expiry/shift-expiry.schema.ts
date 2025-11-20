import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import {expiryStatus} from "../enums";

@Schema({ timestamps: true })
export class ShiftExpiry {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "ShiftAssignmentManagement", required: true })
    shiftAssignmentId: string;

    @Prop({ required: true })
    expiryDate: Date;

    @Prop({ default: false })
    isReadExpiryNotification: boolean;

    @Prop()
    expiryNotificationSent?: Date;

    @Prop({type: String, enum: Object.values(expiryStatus), default: "pending"})
    status: expiryStatus;
} export const ShiftExpirySchema = SchemaFactory.createForClass(ShiftExpiry)