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
    let shiftType = await ShiftTypeModel.findOne({ name: type.name });
    if (!shiftType) {
      shiftType = await ShiftTypeModel.create({
        code: type.code,
        name: type.name,
        active: true,
      });
      console.log(`Created shift type: ${type.name}`);
    } else {
      console.log(`Shift type already exists: ${type.name}`);
    }
    shiftTypes[type.code] = shiftType;
  }

  /* ===================== SHIFTS (TEMPLATES) ===================== */
  console.log('--- Seeding Shifts (Templates) ---');

  const shiftTemplateSeed = [
    {
      name: 'Fixed Core Hours (9 to 5)',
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
      name: 'Flex-Time (8 to 6)',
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
      name: 'Rotational Week A',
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
  ];

  const createdShifts: Record<string, any> = {};

  for (const shiftTemplate of shiftTemplateSeed) {
    // Only check by name to avoid issues with shiftType ID changes
    let existingShift = await ShiftModel.findOne({
      name: shiftTemplate.name,
    });
    if (!existingShift) {
      existingShift = await ShiftModel.create(shiftTemplate);
      console.log(`Created shift: ${shiftTemplate.name}`);
    } else {
      console.log(`Shift already exists: ${shiftTemplate.name}`);
    }
    createdShifts[shiftTemplate.name] = existingShift;
  }

  console.log('--- Shifts seeded ---');

  /* ===================== HOLIDAYS ===================== */
  console.log('--- Seeding Holidays ---');
  const holidaySeed = {
    type: HolidayType.NATIONAL,
    name: 'New Year',
    startDate: new Date('2026-01-01'),
    active: true,
  };
  let existingHoliday = await HolidayModel.findOne({
    name: holidaySeed.name,
    startDate: holidaySeed.startDate,
  });
  if (!existingHoliday) {
    await HolidayModel.create(holidaySeed);
  }

  /* ===================== LATENESS RULE ===================== */
  console.log('--- Seeding Lateness Rules ---');
  const latenessRuleSeed = {
    name: 'Standard Lateness',
    gracePeriodMinutes: 15,
    deductionForEachMinute: 1,
    active: true,
  };
  let existingLatenessRule = await LatenessRuleModel.findOne({
    name: latenessRuleSeed.name,
  });
  if (!existingLatenessRule) {
    await LatenessRuleModel.create(latenessRuleSeed);
  }

  /* ===================== OVERTIME RULE ===================== */
  console.log('--- Seeding Overtime Rules ---');
  const overtimeRuleSeed = {
    name: 'Standard Overtime',
    active: true,
    approved: true,
  };
  let existingOvertimeRule = await OvertimeRuleModel.findOne({
    name: overtimeRuleSeed.name,
  });
  if (!existingOvertimeRule) {
    await OvertimeRuleModel.create(overtimeRuleSeed);
  }

  /* ===================== SCHEDULE RULE ===================== */
  console.log('--- Seeding Schedule Rules ---');
  const scheduleRuleSeed = {
    name: 'Standard Week',
    pattern: 'Mon-Fri',
    active: true,
  };
  let existingScheduleRule = await ScheduleRuleModel.findOne({
    name: scheduleRuleSeed.name,
  });
  if (!existingScheduleRule) {
    await ScheduleRuleModel.create(scheduleRuleSeed);
  }


}
