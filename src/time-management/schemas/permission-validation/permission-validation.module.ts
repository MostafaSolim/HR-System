import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AttendancePayroll, AttendancePayrollSchema } from './permission-validation.schema';
import { PermissionValidationService } from './permission-validation/permission-validation.service';
import { PermissionValidationController } from './permission-validation/permission-validation.controller';

  @Module({
    imports: [
      MongooseModule.forFeature([
        { name: AttendancePayroll.name, schema: AttendancePayrollSchema },
      ]),
    ],
    controllers: [PermissionValidationController],
    providers: [PermissionValidationService],
    exports: [PermissionValidationService],
  })
  export class PermissionValidationModule {}