import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Clocking, ClockingSchema } from './clocking.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Clocking.name, schema: ClockingSchema }]),
  ],
  exports: [MongooseModule],
})
export class ClockingModule {}