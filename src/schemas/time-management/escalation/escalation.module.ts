import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Escalation, EscalationSchema } from './escalation.schema';
import { EscalationService } from './escalation/escalation.service';
import { EscalationController } from './escalation/escalation.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Escalation.name, schema: EscalationSchema },
    ]),
  ],
  controllers: [EscalationController],
  providers: [EscalationService],
  exports: [EscalationModule],
})
export class EscalationModule {}