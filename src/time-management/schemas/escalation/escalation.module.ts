// backend/src/time-management/schemas/cross-module/cross-module.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CrossModule, Esca } from './escalation.schema';
import { CrossModuleService } from '../escalation/escalation/escalation.controller';
import { CrossModuleController } from '../escalation/escalation/escalation.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: CrossModule.name, schema: CrossModuleSchema }]),
  ],
  controllers: [CrossModuleController],
  providers: [CrossModuleService],
  exports: [CrossModuleService],
})
export class CrossModuleModule {}