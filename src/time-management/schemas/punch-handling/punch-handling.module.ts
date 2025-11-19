import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PunchHandling, PunchHandlingSchema } from './punch-handling.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PunchHandling.name, schema: PunchHandlingSchema },
    ]),
  ],
  exports: [MongooseModule],
})
export class PunchHandlingModule {}