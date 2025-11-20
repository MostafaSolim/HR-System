import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Schema as MongooseSchema} from "mongoose";

@Schema() // Number 9
export class AttendancePayroll {
    @Prop({type: MongooseSchema.Types.ObjectId, ref:"Employee", required: true})
    employeeId: string;

    @Prop([{ type: MongooseSchema.Types.ObjectId, ref: "Clocking" }])
    clocking: string[];

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: "Holiday" })
    holiday?: string; // if its holiday

    @Prop({ required: true })
    date: Date;

    @Prop({ required: true })
    hoursWorked: number;

    @Prop({ required: true, default: false })
    payrollSynced: boolean;

    @Prop({ default: 0 })
    leaveDaysTaken: number;

    @Prop({ default: 0 })
    lateMinutes: number;

    @Prop({ default: 0 })
    earlyMinutes: number;

    @Prop()
    lastSyncedAt: Date;

} export const AttendancePayrollSchema = SchemaFactory.createForClass(AttendancePayroll);