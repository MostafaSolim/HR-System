import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ShiftExpiry, ShiftExpirySchema } from './shift-expiry.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ShiftExpiry.name, schema: ShiftExpirySchema }]),
  ],
  exports: [MongooseModule],
})
export class ShiftExpiryModule {}