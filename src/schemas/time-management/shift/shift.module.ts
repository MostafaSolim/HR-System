import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
    ShiftTemplate,
    ShiftTemplateSchema,
    EmployeeShiftAssignment,
    EmployeeShiftAssignmentSchema,
    CustomScheduleSchema,
    CustomSchedule
} from './shift.schema';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: ShiftTemplate.name, schema: ShiftTemplateSchema },
            { name: EmployeeShiftAssignment.name, schema: EmployeeShiftAssignmentSchema },
            { name: CustomSchedule.name, schema: CustomScheduleSchema },
        ]),
    ],
    exports: [MongooseModule],
})
export class ShiftModule {}
