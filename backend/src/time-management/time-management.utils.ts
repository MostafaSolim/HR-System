import { Shift } from './models/shift.schema';

export function isWeekend(date: Date): boolean {
    const day = date.getDay(); // 0 = Sunday, 6 = Saturday, 1 = Monday... fahem?
    return day === 0 || day === 6;
}

export function isHoliday(date: Date, holidays: Date[]): boolean {
    return holidays.some(h => h.toDateString() === date.toDateString());
}

export function buildDateFromTime(timeStr: string, date: Date): Date {
    const [hours, minutes] = timeStr.split(':').map(Number);

    const d = new Date(date);
    d.setHours(hours, minutes, 0, 0);
    return d;
}

export function getShiftEnd(shift: Shift, date: Date): Date {
    const end = buildDateFromTime(shift.endTime, date);
    if (shift.endTime < shift.startTime) end.setDate(end.getDate() + 1);
    return end;
}
