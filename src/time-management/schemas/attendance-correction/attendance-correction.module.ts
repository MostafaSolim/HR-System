import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AttendanceCorrection, AttendanceCorrectionSchema } from './attendance-correction.schema';
import { AttendanceCorrectionService } from './attendance-correction/attendance-correction.service';
import { AttendanceCorrectionController } from './attendance-correction/attendance-correction.controller';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: AttendanceCorrection.name, schema: AttendanceCorrectionSchema }]),
    ],
    providers: [AttendanceCorrectionService],
    controllers: [AttendanceCorrectionController],
    exports: [AttendanceCorrectionService],
})
export class VacationPackageModule {}