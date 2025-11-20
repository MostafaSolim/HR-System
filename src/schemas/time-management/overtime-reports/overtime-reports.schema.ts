import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Schema as MongooseSchema} from "mongoose";
import {exceptionType2} from "../enums";

@Schema({timestamps: true})
export class OvertimeReports {
    @Prop({ required: true, type: MongooseSchema.Types.ObjectId, ref: 'Employee' })
    employeeId: string;

    @Prop({ required: true, type: MongooseSchema.Types.ObjectId, ref: 'Department' })
    departmentId: string;

    @Prop({ required: true })
    reportDate: Date;

    @Prop({ default: 0 })
    overtimeHours: number;

    @Prop({ default: false })
    isException: boolean;

    @Prop({ default: false })
    isPayrollProcessed: boolean;

    @Prop({ enum: Object.values(exceptionType2), required: false })
    exceptionType?: exceptionType2;

    @Prop()
    notes?: string;
} export const OvertimeReportsSchema = SchemaFactory.createForClass(OvertimeReports);