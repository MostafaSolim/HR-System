import mongoose from 'mongoose';
import { ShiftTypeSchema } from './models/shift-type.schema';
import { ShiftSchema } from './models/shift.schema';
import { HolidaySchema } from './models/holiday.schema';
import { latenessRuleSchema } from './models/lateness-rule.schema';
import { OvertimeRuleSchema } from './models/overtime-rule.schema';
import { ScheduleRuleSchema } from './models/schedule-rule.schema';
import { ShiftAssignmentSchema } from './models/shift-assignment.schema';
import {
  PunchPolicy,
  HolidayType,
  ShiftAssignmentStatus,
} from './models/enums';

export async function runTimeManagementSeeder(
  connection: mongoose.Connection,
) {
  /* ===================== MODELS ===================== */
  const ShiftTypeModel = connection.model('ShiftType', ShiftTypeSchema);
  const ShiftModel = connection.model('Shift', ShiftSchema);
  const HolidayModel = connection.model('Holiday', HolidaySchema);
  const LatenessRuleModel = connection.model('LatenessRule', latenessRuleSchema);
  const OvertimeRuleModel = connection.model('OvertimeRule', OvertimeRuleSchema);
  const ScheduleRuleModel = connection.model('ScheduleRule', ScheduleRuleSchema);
  const ShiftAssignmentModel = connection.model(
    'ShiftAssignment',
    ShiftAssignmentSchema,
  );

  /* ===================== SHIFT TYPES (BEHAVIOR) ===================== */
  console.log('--- Seeding Shift Types ---');

  const shiftTypes: Record<string, any> = {};

  const shiftTypeSeed = [
    { code: 'NORMAL', name: 'Normal Shift' },
    { code: 'SPLIT', name: 'Split Shift' },
    { code: 'OVERNIGHT', name: 'Overnight Shift' },
    { code: 'ROTATIONAL', name: 'Rotational Shift' },
    { code: 'CUSTOM', name: 'Custom Weekly Pattern' },
    { code: 'OVERTIME', name: 'Overtime Shift' },
  ];

  for (const type of shiftTypeSeed) {
    shiftTypes[type.code] = await ShiftTypeModel.create({
      code: type.code,
      name: type.name,
      active: true,
    });
  }

  /* ===================== SHIFTS (TEMPLATES) ===================== */
  console.log('--- Seeding Shifts (Templates) ---');

  const shifts = await ShiftModel.create([
    {
      name: 'Fixed Core Hours (9–5)',
      shiftType: shiftTypes.NORMAL.id,
      startTime: '09:00',
      endTime: '17:00',
      punchPolicy: PunchPolicy.FIRST_LAST,
      graceInMinutes: 15,
      graceOutMinutes: 15,
      requiresApprovalForOvertime: false,
      active: true,
    },
    {
      name: 'Flex-Time (8–6)',
      shiftType: shiftTypes.NORMAL.id,
      startTime: '08:00',
      endTime: '18:00',
      punchPolicy: PunchPolicy.FIRST_LAST,
      graceInMinutes: 0,
      graceOutMinutes: 0,
      requiresApprovalForOvertime: false,
      active: true,
    },
    {
      name: 'Split Shift',
      shiftType: shiftTypes.SPLIT.id,
      startTime: '09:00',
      endTime: '21:00',
      punchPolicy: PunchPolicy.FIRST_LAST,
      graceInMinutes: 15,
      graceOutMinutes: 15,
      requiresApprovalForOvertime: true,
      active: true,
    },
    {
      name: 'Rotational – Week A',
      shiftType: shiftTypes.ROTATIONAL.id,
      startTime: '07:00',
      endTime: '15:00',
      punchPolicy: PunchPolicy.FIRST_LAST,
      graceInMinutes: 15,
      graceOutMinutes: 15,
      requiresApprovalForOvertime: true,
      active: true,
    },
    {
      name: 'Overtime Shift',
      shiftType: shiftTypes.OVERTIME.id,
      startTime: '17:00',
      endTime: '21:00',
      punchPolicy: PunchPolicy.FIRST_LAST,
      graceInMinutes: 0,
      graceOutMinutes: 0,
      requiresApprovalForOvertime: true,
      active: true,
    },
  ]);

  console.log(`--- ${shifts.length} Shifts seeded ---`);

  /* ===================== HOLIDAYS ===================== */
  await HolidayModel.create({
    type: HolidayType.NATIONAL,
    name: 'New Year',
    startDate: new Date('2025-01-01'),
    active: true,
  });

  /* ===================== LATENESS RULE ===================== */
  await LatenessRuleModel.create({
    name: 'Standard Lateness',
    gracePeriodMinutes: 15,
    deductionForEachMinute: 1,
    active: true,
  });

  /* ===================== OVERTIME RULE ===================== */
  await OvertimeRuleModel.create({
    name: 'Standard Overtime',
    active: true,
    approved: true,
  });

  /* ===================== SCHEDULE RULE ===================== */
  await ScheduleRuleModel.create({
    name: 'Standard Week',
    pattern: 'Mon-Fri',
    active: true,
  });

  /* ===================== SHIFT ASSIGNMENT ===================== */
  /*
  if (employees?.bob) {
    await ShiftAssignmentModel.create({
      employeeId: employees.bob.id,
      shiftId: shifts[0].id,
      startDate: new Date('2025-01-01'),
      status: ShiftAssignmentStatus.APPROVED,
    });
  }

  console.log('--- Time Management Seeding Completed ---');
*/
  return { shiftTypes, shifts };
}
