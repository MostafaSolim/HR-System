export enum notificationType {
    MISSED_PUNCH = "missed_punch",
    SHIFT_EXPIRY = "shift_expiry",
    APPROVAL_REMINDER = "approval_reminder",
    PAYROLL_ALERT = "payroll_alert",
    CUSTOM = "custom",
}

export enum PunchPattern {
    MULTIPLE = "multiple",
    FIRST_IN_LAST_OUT = "first-in-last-out",
}

export enum holidayType {
    PUBLIC = "public",
    COMPANY = "company",
    CUSTOM = "custom",
}

export enum shiftType {
    NORMAL = "normal",
    SPLIT = "split",
    OVERNIGHT = "overnight",
    ROTATIONAL = "rotational",
}

export enum statusType {
    APPROVED = "approved",
    CANCELLED = "cancelled",
    EXPIRED = "expired",
}

export enum statusType2 {
    PRESENT = "present",
    ABSENT = "absent",
    LATE = "late",
    SHORT_TIME = "short_time",
    WEEKEND = "weekend",
    HOLIDAY = "holiday",
    INVALID_PUNCH = "invalid_punch",
    ON_LEAVE = "on_leave",
}

export enum scheduleType {
    FIXED = "fixed",
    FLEXIBLE = "flexible",
    ROTATIONAL = "rotational",
    COMPRESSED = "compressed",
}

export enum punchType {
    IN = "in",
    OUT = "out",
    BREAK_START = "break-start",
    BREAK_END = "break-end",
    OTHER = "other",
}

export enum sourceType {
    KIOSK = "kiosk",
    MOBILE = "mobile",
    WEB = "web",
    MANUAL = "manual",
}