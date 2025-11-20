import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";

@Schema()
export class VacationPackage {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true })
    employee: string;

    @Prop({ default: 0 })
    usedDays: number;

    @Prop([{ type: Date }])
    approvedDates: Date[];

    @Prop([{ type: Date }])
    holidays: Date[];

    @Prop({type: mongoose.Schema.Types.ObjectId, ref: 'ShiftSchedule', required: true})
    linkedSchedule: string;

} export const VacationPackageSchema = SchemaFactory.createForClass(VacationPackage);