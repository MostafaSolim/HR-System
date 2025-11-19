import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RepeatedLateness, RepeatedLatenessSchema } from './repeated-lateness.schema';
import { RepeatedLatenessService } from './repeated-lateness/repeated-lateness.service';
import { RepeatedLatenessController } from './repeated-lateness/repeated-lateness.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: RepeatedLateness.name, schema: RepeatedLatenessSchema }]),
  ],
    controllers: [RepeatedLatenessController],
    providers: [RepeatedLatenessService],
    exports: [RepeatedLatenessService],
})
export class RepeatedLatenessModule {}