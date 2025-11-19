import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Holiday, HolidaySchema } from './holiday.schema';
import { HolidayController } from './holiday/holiday.controller';
import { HolidayService } from './holiday/holiday.service';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Holiday.name, schema: HolidaySchema }]),
    ],
    exports: [MongooseModule],
    controllers: [HolidayController],
    providers: [HolidayService],
}) export class HolidayModule {}