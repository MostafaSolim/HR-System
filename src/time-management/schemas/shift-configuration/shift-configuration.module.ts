import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ShiftConfiguration, ShiftConfigurationSchema } from './shift-configuration.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ShiftConfiguration.name, schema: ShiftConfigurationSchema },
    ]),
  ],
  exports: [MongooseModule],
})
export class ShiftConfigurationModule {}