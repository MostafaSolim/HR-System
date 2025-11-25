import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { EmployeeProfile } from '../../employee-profile/models/employee-profile.schema';

export type AuthUserDocument = HydratedDocument<AuthUser>;

@Schema({ collection: 'auth_users', timestamps: true })
export class AuthUser {
  @Prop({ type: String, required: true, unique: true })
  email: string;

  @Prop({ type: String, required: true })
  password: string;

  @Prop({ type: String, default: 'employee' })
  role: string;

  @Prop({ type: String })
  name?: string;

  @Prop({ type: Number })
  age?: number;

  @Prop({ type: [String] })
  courses?: string[];

  @Prop({ type: Types.ObjectId, ref: EmployeeProfile.name })
  employeeProfileId?: Types.ObjectId;
}

export const AuthUserSchema = SchemaFactory.createForClass(AuthUser);

