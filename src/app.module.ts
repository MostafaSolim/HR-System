import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PolicyModule } from './schemas/time-management/policy/policy.module';
import { ShiftAssignmentManagementModule } from './time-management/schemas/shift-assignment-management/shift-assignment-management.module';

@Module({
  imports: [PolicyModule, ShiftAssignmentManagementModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
