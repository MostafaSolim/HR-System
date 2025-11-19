import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Clocking, ClockingSchema } from './clocking.schema';
import { ClockingService } from './clocking/clocking.service';
import { ClockingController } from './clocking/clocking.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Clocking.name, schema: ClockingSchema }]),
  ],
  exports: [MongooseModule],
  providers: [ClockingService],
  controllers: [ClockingController],
})
export class ClockingModule {}