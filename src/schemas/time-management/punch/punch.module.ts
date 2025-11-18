import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Punch, PunchSchema, Attendance, AttendanceSchema } from './punch.schema';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Punch.name, schema: PunchSchema },
            { name: Attendance.name, schema: AttendanceSchema },
        ]),
    ],
    exports: [MongooseModule],
})
export class PunchModule {}
