import { PunchPolicy } from '../models/enums';

export class CreateShiftDto {
  name: string;
  shiftType: string;
  startTime: string;
  endTime: string;
  punchPolicy?: PunchPolicy;
  graceInMinutes?: number;
  graceOutMinutes?: number;
  requiresApprovalForOvertime?: boolean;
  active?: boolean;
}

export class UpdateShiftDto {
  name?: string;
  shiftType?: string;
  startTime?: string;
  endTime?: string;
  punchPolicy?: PunchPolicy;
  graceInMinutes?: number;
  graceOutMinutes?: number;
  requiresApprovalForOvertime?: boolean;
  active?: boolean;
}

