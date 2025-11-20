import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PunchHandling, PunchHandlingSchema } from './punch-handling.schema';
import { PunchHandlingController } from './punch-handling/punch-handling.controller';
import { PunchHandlingService } from './punch-handling/punch-handling.service';

@Module({
  imports: [
      MongooseModule.forFeature([
            { name: PunchHandling.name, schema: PunchHandlingSchema },
      ]),
    ],
    exports: [MongooseModule],
    controllers: [PunchHandlingController],
    providers: [PunchHandlingService],
})
export class PunchHandlingModule {}