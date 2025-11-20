import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TimeException, TimeExceptionSchema } from './time-exception.schema';
import { TimeExceptionService } from './time-exception/time-exception.service';
import { TimeExceptionController } from './time-exception/time-exception.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TimeException.name, schema: TimeExceptionSchema },
    ]),
  ],
  controllers: [TimeExceptionController],
  providers: [TimeExceptionService],
  exports: [TimeExceptionService],
})
export class TimeExceptionModule {}