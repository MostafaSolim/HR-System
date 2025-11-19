import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MongooseDocument, Schema as MongooseSchema } from 'mongoose';

/*
I want leave or time requests to escalate automatically if not reviewed before the monthly payroll cut-off date
so that payroll processing is not delayed.
 */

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

} export const EscalationSchema = SchemaFactory.createForClass(Escalation);