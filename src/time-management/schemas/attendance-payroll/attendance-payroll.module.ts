import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AttendancePayroll, AttendancePayrollSchema } from './attendance-payroll.schema';
import { AttendancePayrollService } from './attendance-payroll/attendance-payroll.service';
import { AttendancePayrollController } from './attendance-payroll/attendance-payroll.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AttendancePayroll.name, schema: AttendancePayrollSchema },
    ]),
  ],
  controllers: [AttendancePayrollController],
  providers: [AttendancePayrollService],
  exports: [AttendancePayrollService],
})
export class AttendancePayrollModule {}