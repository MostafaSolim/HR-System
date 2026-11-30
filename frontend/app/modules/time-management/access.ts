import { SystemRole } from '@/shared/types/auth';

export const timeAdminRoles = [SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN];
export const shiftManagementRoles = [SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER];
export const timeNotificationRoles = [...timeAdminRoles, SystemRole.DEPARTMENT_HEAD];
export const timeReviewRoles = [...timeNotificationRoles, SystemRole.HR_MANAGER];
export const timePolicyRoles = [SystemRole.HR_MANAGER];
export const overtimeEditRoles = timePolicyRoles;
export const overtimeViewRoles = [...timeReviewRoles, SystemRole.PAYROLL_SPECIALIST];

export const timeManagementSections = [
  {
    title: 'Attendance',
    actions: [
      { path: 'attendance-record', label: 'Attendance records', roles: timeReviewRoles },
      { path: 'attendance-correction', label: 'Review attendance corrections', roles: timeReviewRoles },
      { path: 'time-exception', label: 'Time exceptions', roles: timeReviewRoles },
      { path: 'reports', label: 'Attendance reports', roles: timeReviewRoles },
      { path: 'notification', label: 'Notifications', roles: timeNotificationRoles },
    ],
  },
  {
    title: 'Shifts & schedules',
    actions: [
      { path: 'shift-type', label: 'Shift types', roles: shiftManagementRoles },
      { path: 'shifts', label: 'Shifts', roles: shiftManagementRoles },
      { path: 'shift-assignment', label: 'Shift assignments', roles: timeAdminRoles },
      { path: 'schedule', label: 'Schedule rules', roles: timePolicyRoles },
      { path: 'holiday', label: 'Holidays', roles: timeAdminRoles },
    ],
  },
  {
    title: 'Policies',
    actions: [
      { path: 'overtime', label: 'Overtime rules', roles: overtimeViewRoles },
      { path: 'lateness', label: 'Lateness rules', roles: timePolicyRoles },
    ],
  },
];

export function getTimeManagementRouteRoles(path: string) {
  if (path === 'attendance-correction/review') return timeAdminRoles;
  const section = path.split('/')[0];
  return timeManagementSections.flatMap(group => group.actions)
    .find(action => action.path === section)?.roles ?? [];
}
