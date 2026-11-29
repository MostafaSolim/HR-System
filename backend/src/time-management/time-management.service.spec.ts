import { PunchType } from './enums';
import { Types } from 'mongoose';
import { TimeManagementService } from './time-management.service';

describe('TimeManagementService attendance calendar', () => {
  const date = (day: number) => new Date(2025, 8, day);
  const employee = new Types.ObjectId();
  const service: TimeManagementService = Object.create(TimeManagementService.prototype);
  const modelQuery = (result: unknown) => ({
    populate: jest.fn().mockReturnThis(),
    then: (resolve: (value: unknown) => unknown) => Promise.resolve(result).then(resolve),
  });
  const holidays = [
    { startDate: date(0), endDate: date(1) },
    { startDate: date(3) },
  ];
  const holidayModel = { find: jest.fn(), exists: jest.fn() };
  const leaveRequestModel = { find: jest.fn(), exists: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    holidayModel.find.mockResolvedValue(holidays);
    leaveRequestModel.find.mockResolvedValue([{ dates: { from: date(4), to: date(4) } }]);
    Object.assign(service, {
      holidayModel,
      leaveRequestModel,
      employeeProfileModel: { findById: jest.fn().mockResolvedValue(null) },
      shiftAssignmentModel: {
        find: jest.fn().mockReturnValue(modelQuery([
          { startDate: date(1), endDate: date(7), shiftId: { active: true } },
          { startDate: date(6), endDate: date(6), shiftId: { active: true }, scheduleRuleId: { pattern: 'Weekend' } },
        ])),
      },
      attendanceRecordModel: {
        find: jest.fn().mockResolvedValue([date(2), date(2), date(3)].map(time => ({ punches: [{ time }] }))),
      },
    });
  });

  it('excludes a holiday spanning the month boundary and a single-day holiday', async () => {
    expect(await service.getWorkDaysInMonth(date(1))).toBe(20);
    expect(holidayModel.find).toHaveBeenCalledWith(expect.objectContaining({
      active: true,
      $or: [{ endDate: { $gte: date(1) } }, { endDate: null, startDate: { $gte: date(1) } }],
    }));
  });

  it('counts scheduled days individually and excludes holidays and approved leave', async () => {
    // Friday and the explicitly scheduled Saturday are absent.
    expect(await service.getEmployeeAbsenceDays(employee.toString(), date(1))).toBe(2);
  });

  it('allows an overnight clock-out on the following holiday', async () => {
    const clock = new Date(2025, 8, 3, 5);
    jest.useFakeTimers().setSystemTime(clock);
    const record = { id: 'overnight', punches: [{ type: PunchType.IN, time: new Date(2025, 8, 2, 22) }] };
    Object.assign(service, { attendanceRecordModel: { findOne: jest.fn().mockReturnValue({
      sort: jest.fn().mockResolvedValue(record),
    }) } });
    const shiftLookup = jest.spyOn(service, 'getShiftForEmployeeOnDate').mockResolvedValue({
      assignment: null,
      shift: { startTime: '22:00', endTime: '06:00' } as NonNullable<Awaited<ReturnType<typeof service.getShiftForEmployeeOnDate>>['shift']>,
    });
    const append = jest.spyOn(service, 'addPunchToAttendance').mockResolvedValue(null);
    try {
      await service.clockInOrOut(employee.toString(), PunchType.OUT);
      expect(shiftLookup).toHaveBeenCalledWith(employee, record.punches[0].time);
      expect(append).toHaveBeenCalledWith(record.id, { type: PunchType.OUT, time: clock });
      expect(holidayModel.exists).not.toHaveBeenCalled();
    } finally {
      jest.useRealTimers();
      shiftLookup.mockRestore();
      append.mockRestore();
    }
  });

  it('suppresses exceptions on holidays and approved leave', async () => {
    holidayModel.exists.mockResolvedValueOnce({}).mockResolvedValueOnce(null);
    leaveRequestModel.exists.mockResolvedValueOnce({});
    await expect(service.shouldCreateTimeException(employee, [], date(3))).resolves.toMatchObject({ shouldCreate: false });
    await expect(service.shouldCreateTimeException(employee, [], date(4))).resolves.toMatchObject({ shouldCreate: false });
  });
});
