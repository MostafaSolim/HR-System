import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PolicyModule } from './schemas/time-management/policy/policy.module';
import { ShiftAssignmentManagementModule } from './schemas/time-management/shift-assignment-management/shift-assignment-management.module';
import { ApiModule } from './api/api.module';

@Module({
  imports: [PolicyModule, ShiftAssignmentManagementModule, ApiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
