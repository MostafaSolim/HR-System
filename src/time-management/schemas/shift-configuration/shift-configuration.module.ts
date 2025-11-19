import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ShiftConfiguration, ShiftConfigurationSchema } from './shift-configuration.schema';
import { ShiftConfigurationController } from './shift-configuration/shift-configuration.controller';
import { ShiftConfigurationService } from './shift-configuration/shift-configuration.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ShiftConfiguration.name, schema: ShiftConfigurationSchema },
    ]),
  ],
  exports: [MongooseModule],
  controllers: [ShiftConfigurationController],
  providers: [ShiftConfigurationService],
})
export class ShiftConfigurationModule {}