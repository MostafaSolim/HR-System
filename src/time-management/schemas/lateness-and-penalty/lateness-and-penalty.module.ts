import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LatenessAndPenalty, LatenessAndPenaltySchema } from './lateness-and-penalty.schema';
import { LatenessAndPenaltyService } from './lateness-and-penalty/lateness-and-penalty.service';
import { LatenessAndPenaltyController } from './lateness-and-penalty/lateness-and-penalty.controller';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: LatenessAndPenalty.name, schema: LatenessAndPenaltySchema }]),
    ],
    exports: [LatenessAndPenaltyService],
    controllers: [LatenessAndPenaltyController],
    providers: [LatenessAndPenaltyService],
}) export class HolidayModule {}