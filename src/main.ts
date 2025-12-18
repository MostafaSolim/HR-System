import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { runTimeManagementSeeder } from './time-management/seed';
import { getConnectionToken } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { runEmployeeSeeder } from './employee-profile/seed';
import { ShiftTypeSchema } from './time-management/models/shift-type.schema';
import { ShiftSchema } from './time-management/models/shift.schema';
import { HolidaySchema } from './time-management/models/holiday.schema';
import { latenessRuleSchema } from './time-management/models/lateness-rule.schema';
import { OvertimeRuleSchema } from './time-management/models/overtime-rule.schema';
import { ScheduleRuleSchema } from './time-management/models/schedule-rule.schema';
import { ShiftAssignmentSchema } from './time-management/models/shift-assignment.schema';
import {
  PunchPolicy,
  HolidayType,
  ShiftAssignmentStatus,
} from './time-management/models/enums';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'error', 'warn', 'debug', 'verbose']
  });

  app.use(cookieParser());

  app.enableCors({
    origin: true,
    credentials: true,
  });

  const connection = app.get<mongoose.Connection>(getConnectionToken());
  await runTimeManagementSeeder(connection);
  await runEmployeeSeeder(connection);

  const ShiftTypeModel = connection.model('ShiftType', ShiftTypeSchema);
  const ShiftModel = connection.model('Shift', ShiftSchema);
  const HolidayModel = connection.model('Holiday', HolidaySchema);
  const LatenessRuleModel = connection.model('LatenessRule', latenessRuleSchema);
  const OvertimeRuleModel = connection.model('OvertimeRule', OvertimeRuleSchema);
  const ScheduleRuleModel = connection.model('ScheduleRule', ScheduleRuleSchema);

  //ShiftTypeModel.deleteMany({});
  //ShiftModel.deleteMany({});
  //HolidayModel.deleteMany({});
  //LatenessRuleModel.deleteMany({});
  //OvertimeRuleModel.deleteMany({});
  //ScheduleRuleModel.deleteMany({});

  //
  //
  //
  const config = new DocumentBuilder()
    .setTitle('API Docs')
    .setDescription('API documentation')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);
  //
  //
  //

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}

bootstrap();
