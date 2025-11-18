import { Module } from '@nestjs/common';
import { PolicyService } from './policy/policy.service';
import { PolicyController } from './policy/policy.controller';

@Module({
  providers: [PolicyService],
  controllers: [PolicyController]
})
export class PolicyModule {}
