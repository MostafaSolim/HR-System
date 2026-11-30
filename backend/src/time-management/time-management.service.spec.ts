import { PunchType } from './enums';
import { Types } from 'mongoose';
import { AttendanceService } from './attendance/attendance.service';
import { ShiftAssignmentsService } from './shift-assignments/shift-assignments.service';
import { TimeExceptionsService } from './time-exceptions/time-exceptions.service';
import { WorkCalendarService } from './work-calendar/work-calendar.service';

describe('Time management attendance calendar', () => {
  const date = (day: number) => new Date(2025, 8, day);
  const employee = new Types.ObjectId();
  const assignments: ShiftAssignmentsService = Object.create(ShiftAssignmentsService.prototype);
  const attendance: AttendanceService = Object.create(AttendanceService.prototype);
  const exceptions: TimeExceptionsService = Object.create(TimeExceptionsService.prototype);
  const calendar: WorkCalendarService = Object.create(WorkCalendarService.prototype);
  const modelQuery = (result: unknown) => ({
    sort: jest.fn().mockReturnThis(),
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
    Object.assign(calendar, { holidayModel, leaveRequestModel });
    Object.assign(exceptions, { workCalendarService: calendar });
    Object.assign(assignments, {
      employeeProfileModel: { findById: jest.fn().mockResolvedValue(null) },
      shiftAssignmentModel: {
        find: jest.fn().mockReturnValue(modelQuery([
          { startDate: date(1), endDate: date(7), shiftId: { active: true } },
          { startDate: date(6), endDate: date(6), shiftId: { active: true }, scheduleRuleId: { pattern: 'Weekend' } },
        ])),
      },
    });
    Object.assign(attendance, {
      shiftAssignmentsService: assignments,
      workCalendarService: calendar,
      leaveRequestModel,
      attendanceRecordModel: {
        find: jest.fn().mockResolvedValue([date(2), date(2), date(3)].map(time => ({ punches: [{ time }] }))),
      },
    });
  });

  it('excludes a holiday spanning the month boundary and a single-day holiday', async () => {
    expect(await calendar.getWorkDaysInMonth(date(1))).toBe(20);
    expect(holidayModel.find).toHaveBeenCalledWith(expect.objectContaining({
      active: true,
      $or: [{ endDate: { $gte: date(1) } }, { endDate: null, startDate: { $gte: date(1) } }],
    }));
  });

  it('resolves inherited and direct schedule entries in precedence order', async () => {
    const shiftId = { name: 'Department', active: true, startTime: '22:00', endTime: '06:00' };
    const departmentId = new Types.ObjectId();
    const positionId = new Types.ObjectId();
    const find = jest.fn().mockReturnValue(modelQuery([
      { id: 'department', departmentId, startDate: date(1), shiftId },
      { id: 'position', positionId, startDate: date(1), endDate: date(2), shiftId: { ...shiftId, name: 'Position' } },
      { id: 'employee', employeeId: employee, startDate: date(1), endDate: date(1), shiftId: { ...shiftId, name: 'Employee' } },
    ]));
    Object.assign(assignments, {
      employeeProfileModel: { findById: jest.fn().mockResolvedValue({
        primaryDepartmentId: departmentId, primaryPositionId: positionId,
      }) },
      shiftAssignmentModel: { find },
    });

    const events = await assignments.getEmployeeSchedule(employee.toString(), '2025-09-02', '2025-09-05');
    expect(events.map(event => event.title)).toEqual(['Employee', 'Position', 'Department', 'Department']);
    expect(events[0].end).toBe(new Date(2025, 8, 2, 6).toISOString());
    expect(find).toHaveBeenCalledWith(expect.objectContaining({
      $and: [{ $or: [{ employeeId: employee }, { positionId }, { departmentId }] }, expect.any(Object)],
    }));
    await expect(assignments.getEmployeeSchedule(employee.toString(), '2025-02-30', '2025-03-05')).rejects.toThrow();
  });

  it('anchors repeating work and rest days to the assignment start', async () => {
    Object.assign(assignments, { shiftAssignmentModel: {
      find: jest.fn().mockReturnValue(modelQuery([{
        id: 'rotation', startDate: date(4), scheduleRuleId: { pattern: '2 days on / 2 days off' },
        shiftId: { name: 'Rotation', startTime: '09:00', endTime: '17:00' },
      }])),
    } });
    const events = await assignments.getEmployeeSchedule(employee.toString(), '2025-09-04', '2025-09-10');
    expect(events.map(event => new Date(event.start).getDate())).toEqual([4, 5, 8, 9]);
  });

  it('writes one stable expiry notification key per recipient and assignment end date', async () => {
    const admin = new Types.ObjectId();
    const updateOne = jest.fn().mockResolvedValue({});
    Object.assign(assignments, {
      shiftAssignmentModel: { find: jest.fn().mockResolvedValue([
        { id: 'assignment', employeeId: employee, endDate: date(3) },
      ]) },
      employeeSystemRoleModel: { find: jest.fn().mockReturnValue({
        select: jest.fn().mockReturnValue({ lean: jest.fn().mockResolvedValue([{ employeeProfileId: admin }, { employeeProfileId: admin }]) }),
      }) },
      notificationModel: { updateOne },
    });
    await assignments.getAlmostExpiredShifts(date(1));
    await assignments.getAlmostExpiredShifts(date(2));
    expect(updateOne).toHaveBeenCalledTimes(4);
    expect(updateOne.mock.calls.slice(0, 2)).toEqual(updateOne.mock.calls.slice(2));
    expect(updateOne.mock.calls.slice(0, 2).map(([filter]) => filter.to)).toEqual([String(admin), String(employee)]);
  });

  it('counts scheduled days individually and excludes holidays and approved leave', async () => {
    // Friday and the explicitly scheduled Saturday are absent.
    expect(await attendance.getEmployeeAbsenceDays(employee.toString(), date(1))).toBe(2);
  });

  it('allows an overnight clock-out on the following holiday', async () => {
    const clock = new Date(2025, 8, 3, 5);
    jest.useFakeTimers().setSystemTime(clock);
    const record = { id: 'overnight', punches: [{ type: PunchType.IN, time: new Date(2025, 8, 2, 22) }] };
    Object.assign(attendance, { attendanceRecordModel: { findOne: jest.fn().mockReturnValue({
      sort: jest.fn().mockResolvedValue(record),
    }) } });
    const shiftLookup = jest.spyOn(assignments, 'getShiftForEmployeeOnDate').mockResolvedValue({
      assignment: null,
      shift: { startTime: '22:00', endTime: '06:00' } as NonNullable<Awaited<ReturnType<typeof assignments.getShiftForEmployeeOnDate>>['shift']>,
    });
    const append = jest.spyOn(attendance, 'addPunchToAttendance').mockResolvedValue(null);
    try {
      await attendance.clockInOrOut(employee.toString(), PunchType.OUT);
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
    await expect(exceptions.shouldCreateTimeException(employee, [], date(3))).resolves.toMatchObject({ shouldCreate: false });
    await expect(exceptions.shouldCreateTimeException(employee, [], date(4))).resolves.toMatchObject({ shouldCreate: false });
  });
});
