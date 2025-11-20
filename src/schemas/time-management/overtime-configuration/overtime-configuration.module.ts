import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OvertimeConfiguration, OvertimeConfigurationSchema } from './overtime-configuration.schema';
import { OvertimeConfigurationService } from './overtime-configuration/overtime-configuration.service';
import { OvertimeConfigurationController } from './overtime-configuration/overtime-configuration.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: OvertimeConfiguration.name, schema: OvertimeConfigurationSchema },
    ]),
  ],
  exports: [OvertimeConfigurationService],
  providers: [OvertimeConfigurationService],
  controllers: [OvertimeConfigurationController],
})
export class OvertimeConfigurationModule {}