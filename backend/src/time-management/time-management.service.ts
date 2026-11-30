import { Injectable } from '@nestjs/common';
import { WorkCalendarService } from './work-calendar/work-calendar.service';

export { calculateOvertime } from './overtime/overtime.service';
export { isHoliday, isWeekend } from './time-management.utils';

@Injectable()
export class TimeManagementService {
    constructor(private readonly workCalendarService: WorkCalendarService) { }

    getWorkDaysInMonth(periodDate: Date): Promise<number> {
        return this.workCalendarService.getWorkDaysInMonth(periodDate);
    }
}
