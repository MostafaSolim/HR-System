import { SetMetadata } from '@nestjs/common';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';

export type Role = SystemRole;
export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

export const ShiftManagers = () =>
  Roles(
    SystemRole.SYSTEM_ADMIN,
    SystemRole.HR_ADMIN,
    SystemRole.HR_MANAGER,
  );

export const Admins = () =>
  Roles(
    SystemRole.SYSTEM_ADMIN,
    SystemRole.HR_ADMIN,
  );