import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Schema as MongooseSchema} from "mongoose";
import {clockType, punchStatus} from "../enums";

@Schema()
export class MissingPunch {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Employee', required: true })
    employeeId: string;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'ShiftAssignment', required: true })
    shiftId: MongooseSchema.Types.ObjectId;

    @Prop({enum: Object.values(clockType)})
    punchType: clockType;

    @Prop({ type: Date, required: true })
    shiftDate: Date;

    @Prop({default:false})
    isSent: boolean;

    @Prop({ type: Date, default:null})
    sentAt: Date;

    @Prop({default:null})
    notificationMessage: string;

    @Prop({enum:Object.values(punchStatus)})
    punchStatus: punchStatus;

} export const MissingPunchSchema = SchemaFactory.createForClass(MissingPunch);