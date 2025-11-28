import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { EmployeeProfile } from '../../employee-profile/models/employee-profile.schema';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import * as bcrypt from "bcrypt";
import {async} from "rxjs";

export type AuthUserDocument = HydratedDocument<AuthUser>;

async function whatIsBroDoing(password: string) {
    return await bcrypt.hash(password, 10);
}

@Schema({ collection: 'auth_users', timestamps: true })
export class AuthUser {
  @Prop({ type: String })
  name?: string;
  
  @Prop({ type: String, required: true, unique: true })
  email: string;

  @Prop({ type: String, required: true })
  password: string;

  @Prop({ type: Object.values(SystemRole), default: 'DEPARTMENT_EMPLOYEE' })
  role: SystemRole;

  @Prop({ type: Types.ObjectId, ref: EmployeeProfile.name })
  employeeProfileId?: Types.ObjectId;
}

export const AuthUserSchema = SchemaFactory.createForClass(AuthUser);

export const EXAMPLE_AUTH_USERS = [
    { name: 'Ahmed Khaled',     email: 'employee@example.com',      password: 'ChangeMe123', role: SystemRole.DEPARTMENT_EMPLOYEE },
    { name: 'Sara Mahmoud',     email: 'dephead@example.com',       password: 'ChangeMe123', role: SystemRole.DEPARTMENT_HEAD },
    { name: 'Hana Youssef',     email: 'hrmanager@example.com',     password: 'ChangeMe123', role: SystemRole.HR_MANAGER },
    { name: 'Omar Ali',         email: 'hremployee@example.com',    password: 'ChangeMe123', role: SystemRole.HR_EMPLOYEE },
    { name: 'Nader Fathy',      email: 'payroll@example.com',       password: 'ChangeMe123', role: SystemRole.PAYROLL_SPECIALIST },
    { name: 'Hind Mostafa',     email: 'sysadmin@example.com',      password: 'ChangeMe123', role: SystemRole.SYSTEM_ADMIN },
    { name: 'Menna Adel',       email: 'policyadmin@example.com',   password: 'ChangeMe123', role: SystemRole.LEGAL_POLICY_ADMIN },
    { name: 'John Mohammed?',   email: 'finance@example.com',       password: 'ChangeMe123', role: SystemRole.FINANCE_STAFF },
    { name: 'Zain Ali',         email: 'candidate@example.com',     password: 'ChangeMe123', role: SystemRole.JOB_CANDIDATE },
    { name: 'Fatma David?',     email: 'recruiter@example.com',     password: 'ChangeMe123', role: SystemRole.RECRUITER },
    { name: 'Abdullah Mostafa', email: 'hradmin@example.com',       password: 'ChangeMe123', role: SystemRole.HR_ADMIN },
];