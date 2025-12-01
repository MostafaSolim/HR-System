import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TimeManagementModule } from './time-management/time-management.module';
import { RecruitmentModule } from './recruitment/recruitment.module';
import { LeavesModule } from './leaves/leaves.module';
import { PayrollTrackingModule } from './payroll-tracking/payroll-tracking.module';
import { EmployeeProfileModule } from './employee-profile/employee-profile.module';
import { OrganizationStructureModule } from './organization-structure/organization-structure.module';
import { PerformanceModule } from './performance/performance.module';
import { PayrollConfigurationModule } from './payroll-configuration/payroll-configuration.module';
import { PayrollExecutionModule } from './payroll-execution/payroll-execution.module';
import { AuthModule } from './auth';

const mongoUri = process.env.MONGO_URI;
const skipMongo = (process.env.SKIP_MONGO || process.env.SKIP_DB || '').toLowerCase() === 'true';

const importsArray: any[] = [
  // load env/config globally for all modules
  ConfigModule.forRoot({ isGlobal: true }),
];

// Register mongoose only when a Mongo URI is provided. This allows the app
// to boot (and serve Swagger) even when you don't use MongoDB locally.
if (!skipMongo && mongoUri) {
  importsArray.push(MongooseModule.forRoot(mongoUri));
} else if (skipMongo) {
  console.warn('SKIP_MONGO=true — skipping Mongoose setup (no DB connection will be attempted)');
}

@Module({
  imports: [
    ...importsArray,
    TimeManagementModule,
    RecruitmentModule,
    LeavesModule,
    PayrollExecutionModule,
    PayrollConfigurationModule,
    PayrollTrackingModule,
    EmployeeProfileModule,
    OrganizationStructureModule,
    PerformanceModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
