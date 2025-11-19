import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Schema as MongooseSchema} from "mongoose";

/*
Reviews and corrects attendance in case of missing or invalid punches.

I want to record or correct attendance manually so that missing punches can be updated accurately.
 */

@Schema()
export class ManualAttendance {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'MissingPunch' })
    missingPunchId: string;

} export const ManualAttendanceSchema = SchemaFactory.createForClass(ManualAttendance);