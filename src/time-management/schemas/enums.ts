import {Prop, Schema} from "@nestjs/mongoose";

export enum schedulingRule {
    FLEXIBLE = "flexible",
    ROTATIONAL = "rotational",
    COMPRESSED = "compressed",
}

export enum shiftStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    ARCHIVED = "archived",
}

export enum clockType {
    IN = "In",
    OUT = "Out",
}

export enum shiftNames {
    //(Fixed Core Hours, Flex-Time, Rotational, Split, Custom Weekly Patterns, Overtime).
    FIXED_CORE_HOURS = "Fixed Core Hours",
    FLEX_TIME = "Flex-Time",
    ROTATIONAL = "Rotational",
    SPLIT = "Split",
    CUSTOM_WEEKLY_PATTERNS = "Custom Weekly Patterns",
    OVERTIME = "Overtime",
}

export enum shiftTypes {
    NORMAL = "normal",
    SPLIT = "split",
    OVERNIGHT = "overnight",
    ROTATIONAL = "rotational",
}

export enum assignmentType {
    INDIVIDUAL = "individual",
    DEPARTMENT = "department",
    POSITION = "position",
    BULK = "bulk",
}

export enum assignmentStatus {
    APPROVED = "approved",
    CANCELLED = "cancelled",
    EXPIRED = "expired",
    PENDING = "pending",
}

export enum exceptionType {
    CORRECTION = "correction",
    OVERTIME = "overtime",
    PERMISSION = "permission",
}

export enum exceptionType2 {
    LATE = "Late",
    EARLYLEAVE = "EarlyLeave",
    MISSINGPUNCH = "MissingPunch",
}

export enum exceptionStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected",
    ESCALATED = "escalated",
}

export enum expiryStatus {
    PENDING = "pending",
    NOTIFIED = "notified",
    RENEWED = "renewed",
    ARCHIVED = "archived",
}

export enum punchStatus {
    PENDING = "pending",
    CORRECTED = "corrected",
    IGNORED = "ignored",
}

export enum permissionType {
    EARLYIN = "EarlyIn",
    LATEOUT = "LateOut",
    OUTOFHOURS = "OutOfHours",
    TOTAL = "Total",
}

export enum permissionStatus {
    PENDING = "Pending",
    APPROVED = "Approved",
    REJECTED = "Rejected",
}

export enum WorkType {
    OVERTIME = "Overtime",
    SHORT_TIME = "ShortTime",
    WEEKEND = "Weekend",
    HOLIDAY = "Holiday",
}

export enum ApprovalType {
    NONE = "None",
    PRE_APPROVAL = "PreApproval",
    POST_APPROVAL = "PostApproval",
}