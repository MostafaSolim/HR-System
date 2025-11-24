import { PunchPolicy } from '../models/enums'

export class ShiftDTO {
    id: string;
    name: string;
    shiftType: string; // ObjectId as string
    startTime: string;
    endTime: string;
    punchPolicy: PunchPolicy;
    graceInMinutes: number;
    graceOutMinutes: number;
    requiresApprovalForOvertime: boolean;
    active: boolean;
}
