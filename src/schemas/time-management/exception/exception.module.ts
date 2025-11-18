import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ExceptionRequest, ExceptionRequestSchema } from './exception.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ExceptionRequest.name, schema: ExceptionRequestSchema },
    ]),
  ],
  exports: [MongooseModule],
})
export class ExceptionModule {}