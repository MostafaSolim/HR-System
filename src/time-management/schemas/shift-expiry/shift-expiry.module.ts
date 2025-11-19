import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ShiftExpiry, ShiftExpirySchema } from './shift-expiry.schema';
import { ShiftExpiryController } from './shift-expiry/shift-expiry.controller';
import { ShiftExpiryService } from './shift-expiry/shift-expiry.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ShiftExpiry.name, schema: ShiftExpirySchema }]),
  ],
  exports: [ShiftExpiryModule],
  controllers: [ShiftExpiryController],
  providers: [ShiftExpiryService],
})
export class ShiftExpiryModule {}