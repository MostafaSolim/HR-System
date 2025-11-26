import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { EmployeeProfile } from '../../employee-profile/models/employee-profile.schema';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';

export type AuthUserDocument = HydratedDocument<AuthUser>;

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

