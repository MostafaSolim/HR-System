import mongoose from 'mongoose';
import { ShiftTypeSchema } from './models/shift-type.schema';
import { ShiftSchema } from './models/shift.schema';
import { HolidaySchema } from './models/holiday.schema';
import { latenessRuleSchema } from './models/lateness-rule.schema';
import { OvertimeRuleSchema } from './models/overtime-rule.schema';
import { ScheduleRuleSchema } from './models/schedule-rule.schema';
import { ShiftAssignmentSchema } from './models/shift-assignment.schema';
import { PunchPolicy, HolidayType, ShiftAssignmentStatus } from './models/enums/index';

export async function runTimeManagementSeeder(
  connection: mongoose.Connection,
  employees: any,
  departments: any,
  positions: any,
) {
  const ShiftTypeModel = connection.model('ShiftType', ShiftTypeSchema);
  const ShiftModel = connection.model('Shift', ShiftSchema);
  const HolidayModel = connection.model('Holiday', HolidaySchema);
  const LatenessRuleModel = connection.model('LatenessRule', latenessRuleSchema);
  const OvertimeRuleModel = connection.model('OvertimeRule', OvertimeRuleSchema);
  const ScheduleRuleModel = connection.model('ScheduleRule', ScheduleRuleSchema);
  const ShiftAssignmentModel = connection.model('ShiftAssignment', ShiftAssignmentSchema);

  console.log('--- Clearing Time Management ---');
  await ShiftTypeModel.deleteMany({});
  await ShiftModel.deleteMany({});
  await HolidayModel.deleteMany({});
  await LatenessRuleModel.deleteMany({});
  await OvertimeRuleModel.deleteMany({});
  await ScheduleRuleModel.deleteMany({});
  await ShiftAssignmentModel.deleteMany({});

  console.log('--- Seeding Shift Types ---');
  const shiftTypes = {} as Record<string, any>;
  const typeNames = ['Normal', 'Split', 'Overnight', 'Mission', 'Rotational'];
  for (const name of typeNames) {
    shiftTypes[name] = await ShiftTypeModel.create({ name: `${name} Shift`, active: true });
  }

  console.log('--- Seeding Shifts ---');
  const shifts = {} as Record<string, any>;

  shifts['Normal'] = await ShiftModel.create({
    name: 'Standard Morning (9-5)',
    shiftType: shiftTypes['Normal']._id,
    startTime: '09:00',
    endTime: '17:00',
    punchPolicy: PunchPolicy.FIRST_LAST,
    graceInMinutes: 15,
    graceOutMinutes: 15,
    requiresApprovalForOvertime: true,
    active: true,
  });

  shifts['Split'] = await ShiftModel.create({
    name: 'Split Day (9-1 & 5-9)',
    shiftType: shiftTypes['Split']._id,
    startTime: '09:00',
    endTime: '21:00',
    punchPolicy: PunchPolicy.FIRST_LAST,
    graceInMinutes: 15,
    graceOutMinutes: 15,
    requiresApprovalForOvertime: true,
    active: true,
  });

  shifts['Overnight'] = await ShiftModel.create({
    name: 'Overnight (10-6)',
    shiftType: shiftTypes['Overnight']._id,
    startTime: '22:00',
    endTime: '06:00',
    punchPolicy: PunchPolicy.FIRST_LAST,
    graceInMinutes: 15,
    graceOutMinutes: 15,
    requiresApprovalForOvertime: true,
    active: true,
  });

  shifts['Mission'] = await ShiftModel.create({
    name: 'Mission Shift (Flexible)',
    shiftType: shiftTypes['Mission']._id,
    startTime: '08:00',
    endTime: '18:00',
    punchPolicy: PunchPolicy.FIRST_LAST,
    graceInMinutes: 0,
    graceOutMinutes: 0,
    requiresApprovalForOvertime: true,
    active: true,
  });

  shifts['Rotational'] = await ShiftModel.create({
    name: 'Rotational Shift (Week A)',
    shiftType: shiftTypes['Rotational']._id,
    startTime: '07:00',
    endTime: '15:00',
    punchPolicy: PunchPolicy.FIRST_LAST,
    graceInMinutes: 15,
    graceOutMinutes: 15,
    requiresApprovalForOvertime: true,
    active: true,
  });

  console.log('--- Shifts seeded ---');

  console.log('--- Seeding Holidays ---');
  await HolidayModel.create({
    type: HolidayType.NATIONAL,
    startDate: new Date('2025-01-01'),
    name: 'New Year',
    active: true,
  });

  console.log('--- Holidays seeded ---');

  console.log('--- Seeding Lateness Rules ---');
  await LatenessRuleModel.create({
    name: 'Standard Lateness',
    gracePeriodMinutes: 15,
    deductionForEachMinute: 1,
    active: true,
  });
  console.log('--- Lateness Rules seeded ---');

  console.log('--- Seeding Overtime Rules ---');
  await OvertimeRuleModel.create({
    name: 'Standard Overtime',
    active: true,
    approved: true,
  });
  console.log('--- Overtime Rules seeded ---');

  console.log('--- Seeding Schedule Rules ---');
  await ScheduleRuleModel.create({
    name: 'Standard Week',
    pattern: 'Mon-Fri',
    active: true,
  });
  console.log('--- Schedule Rules seeded ---');

  console.log('--- Seeding Shift Assignments ---');
  if (employees && employees.bob) {
    await ShiftAssignmentModel.create({
      employeeId: employees.bob._id,
      shiftId: shifts['Normal']._id,
      startDate: new Date('2025-01-01'),
      status: ShiftAssignmentStatus.APPROVED,
    });
  }
  console.log('--- Shift Assignments seeded ---');

  return { shiftTypes, shifts };
}
