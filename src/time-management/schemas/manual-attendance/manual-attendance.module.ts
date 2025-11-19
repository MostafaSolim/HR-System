import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ManualAttendance, ManualAttendanceSchema } from './manual-attendance.schema';
import { ManualAttendanceController } from './manual-attendance/manual-attendance.controller';
import { ManualAttendanceService } from './manual-attendance/manual-attendance.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ManualAttendance.name, schema: ManualAttendanceSchema },
    ]),
  ],
  controllers: [ManualAttendanceController],
  providers: [ManualAttendanceService],
  exports: [ManualAttendanceModule],
})
export class ManualAttendanceModule {}