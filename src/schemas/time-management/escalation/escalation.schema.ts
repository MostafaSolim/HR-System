import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MongooseDocument, Schema as MongooseSchema } from 'mongoose';

@Schema()
export class Escalation {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: "Payroll" })
    payrollId: MongooseSchema.Types.ObjectId;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: "TimeOffRequest" })
    timeOffRequestId: MongooseSchema.Types.ObjectId;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: "User" })
    escalatedTo: MongooseSchema.Types.ObjectId;

    @Prop({ type: Date, default: Date.now })
    escalatedAt: Date;

    @Prop({ type: String, enum: ["pending", "resolved"], default: "pending" })
    status: "pending" | "resolved";

} export const EscalationSchema = SchemaFactory.createForClass(Escalation);