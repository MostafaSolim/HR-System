import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";

@Schema({ timestamps: true })
export class ShiftExpiry {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "ShiftAssignmentManagement", required: true })
    shiftAssignmentId: string;

    @Prop({ required: true })
    expiryDate: Date;

    @Prop()
    expiryNotificationSent: Date;
} export const ShiftExpirySchema = SchemaFactory.createForClass(ShiftExpiry)