import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";


@Schema()
export class AttendancePayroll {
    @Prop({required: true})
    employeeId: string;

} export const AttendancePayrollSchema = SchemaFactory.createForClass(AttendancePayroll);