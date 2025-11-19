/*
I want to record or correct attendance manually
so that missing punches can be updated accurately.
*/

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class AttendanceCorrection {
    @Prop({ required: true })
    employeeId: string;


} export const AttendanceCorrectionSchema = SchemaFactory.createForClass(AttendanceCorrection);