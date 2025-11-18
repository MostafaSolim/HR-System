import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {punchType, sourceType, statusType2} from "../enums";
import {Types} from "mongoose";

@Schema()
export class Punch {
    @Prop({required: true, default: Date.now})
    time: Date;

    @Prop({default: "in", enum: Object.values(punchType)})
    type: punchType;

    @Prop({enum: Object.values(sourceType), default: "kiosk"})
    source: sourceType;

    @Prop({default: false})
    corrected: boolean;

    @Prop({ ref: "ExceptionRequest" })
    correctionId?: Types.ObjectId;

} export const PunchSchema = SchemaFactory.createForClass(Punch);

@Schema()
export class Attendance {
    @Prop({ref: "Employee", required: true, index: true})
    employeeId?: Types.ObjectId;

    @Prop({required: true, index: true})
    date: Date;

    @Prop({ type: [PunchSchema], default: [] })
    punches: Punch[];

    @Prop({default: Date.now()})
    firstIn: Date

    @Prop()
    lastOut: Date

    @Prop()
    totalWorkedMinutes: number;

    @Prop({default: 0 })
    overtimeMinutes: number;

    @Prop({enum: Object.values(statusType2), default: "present"})
    status: statusType2;

    @Prop({ default: false })
    validatedAgainstShift: boolean;

    @Prop({ref: "Employee"})
    validatorId?: Types.ObjectId;

    @Prop({default: Date.now })
    validatedAt: Date

    @Prop({default: false })
    missedPunchAlertSent: boolean;

    @Prop({ref: "ExceptionRequest"})
    pendingCorrectionRequestId?: Types.ObjectId;

    @Prop()
    remarks: string
} export const AttendanceSchema = SchemaFactory.createForClass(Attendance);