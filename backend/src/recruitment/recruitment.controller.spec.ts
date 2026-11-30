import { ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Types } from 'mongoose';
import { ROLES_KEY } from '../auth/decorators/roles.decorator';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { SystemRole } from '../employee-profile/enums/employee-profile.enums';
import { RecruitmentController } from './recruitment.controller';
import { RecruitmentService } from './recruitment.service';

describe('RecruitmentController onboarding tracker', () => {
  const userid = new Types.ObjectId();
  const otherEmployeeId = new Types.ObjectId().toString();
  const user = (role: SystemRole): JwtPayload => ({
    userid,
    roles: [role],
    email: 'employee@example.test',
    userType: 'employee',
    nationalId: '',
  });
  const getTracker = jest.fn().mockResolvedValue({ tasks: [] });
  const controller = new RecruitmentController({ getTracker } as unknown as RecruitmentService);

  beforeEach(() => getTracker.mockClear());

  it('lets an HR manager view employee onboarding progress', async () => {
    const roles = new Reflector().get<SystemRole[]>(ROLES_KEY, controller.getTracker);
    expect(roles).toContain(SystemRole.HR_MANAGER);
    await expect(controller.getTracker(otherEmployeeId, user(SystemRole.HR_MANAGER))).resolves.toEqual({ tasks: [] });
    expect(getTracker).toHaveBeenCalledWith(otherEmployeeId);
  });

  it('lets an employee view their own tracker', async () => {
    await expect(controller.getTracker(userid.toString(), user(SystemRole.DEPARTMENT_EMPLOYEE))).resolves.toEqual({ tasks: [] });
  });

  it('rejects cross-employee access for department roles', async () => {
    for (const role of [SystemRole.DEPARTMENT_EMPLOYEE, SystemRole.DEPARTMENT_HEAD]) {
      await expect(controller.getTracker(otherEmployeeId, user(role))).rejects.toBeInstanceOf(ForbiddenException);
    }
    expect(getTracker).not.toHaveBeenCalled();
  });
});
