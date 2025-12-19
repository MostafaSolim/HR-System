import { Types } from 'mongoose';
import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { TimeExceptionType, TimeExceptionStatus } from '../enums/index';

export type TimeExceptionDocument = HydratedDocument<TimeException>;

@Schema({ timestamps: true })
export class TimeException {
  @Prop({ type: Types.ObjectId, ref: 'EmployeeProfile', required: true })
  employeeId: Types.ObjectId;

  @Prop({ type: String, enum: TimeExceptionType, required: true })
  type: TimeExceptionType;

  @Prop({ type: Types.ObjectId, ref: 'AttendanceRecord', required: true })
  attendanceRecordId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'EmployeeProfile', required: true })
  assignedTo: Types.ObjectId; // person responsible for handling the exception

  @Prop({ type: String, enum: TimeExceptionStatus, default: TimeExceptionStatus.OPEN })
  status: TimeExceptionStatus;

  @Prop()
  reason?: string;
}

export const TimeExceptionSchema = SchemaFactory.createForClass(TimeException);

/*
export enum TimeExceptionType {
  MISSED_PUNCH = 'MISSED_PUNCH',
  LATE = 'LATE',
  EARLY_LEAVE = 'EARLY_LEAVE',
  SHORT_TIME = 'SHORT_TIME',
  OVERTIME_REQUEST = 'OVERTIME_REQUEST',
  MANUAL_ADJUSTMENT = 'MANUAL_ADJUSTMENT',
}

export enum TimeExceptionStatus {
  OPEN = 'OPEN',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  ESCALATED = 'ESCALATED',
  RESOLVED = 'RESOLVED',
}
*/
