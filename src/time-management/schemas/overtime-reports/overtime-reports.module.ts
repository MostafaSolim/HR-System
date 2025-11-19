// backend/src/time-management/schemas/overtime-reports/overtime-reports.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OvertimeReports, OvertimeReportsSchema } from './overtime-reports.schema';
import { OvertimeReportsController } from './overtime-reports/overtime-reports.controller';
import { OvertimeReportsService } from './overtime-reports/overtime-reports.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: OvertimeReports.name, schema: OvertimeReportsSchema },
    ]),
  ],
  exports: [OvertimeReportsModule],
  controllers: [OvertimeReportsController],
  providers: [OvertimeReportsService],
})
export class OvertimeReportsModule {}