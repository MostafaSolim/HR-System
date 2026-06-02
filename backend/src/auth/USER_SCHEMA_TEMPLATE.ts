/**
 * User Schema for Authentication
 * 
 * IMPORTANT: The model answer provides UserProfileBase (in user-schema.ts) which is
 * for employee profile data (firstName, lastName, nationalId, etc.). 
 * 
 * This User schema is SEPARATE and is for authentication only:
 * - Login credentials (email, passwordHash)
 * - JWT token management
 * - Links to EmployeeProfile via employeeId
 * - Uses SystemRole from employee-profile/enums/employee-profile.enums
 * 
 * CREATE THIS FILE at: src/shared/schemas/user.schema.ts
 * 
 * This schema integrates with the model answer schemas:
 * - Links to EmployeeProfile (which extends UserProfileBase)
 * - Uses SystemRole enum from employee-profile enums
 * - Works with EmployeeSystemRole for role management
 */

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import {SystemRole} from "../employee-profile/enums/employee-profile.enums";
import {EmployeeProfile} from "../employee-profile/models/employee-profile.schema";

export type UserDocument = User & Document;

@Schema({ timestamps: true, collection: 'users' })
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({ 
    required: true, 
    type: String, 
    enum: Object.values(SystemRole),
    default: SystemRole.DEPARTMENT_EMPLOYEE 
  })
  role: SystemRole;

  @Prop({ 
    type: MongooseSchema.Types.ObjectId, 
    ref: EmployeeProfile.name, 
    required: true,
    index: true 
  })
  employeeId: MongooseSchema.Types.ObjectId;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  lastLogin?: Date;

  @Prop()
  passwordResetToken?: string;

  @Prop()
  passwordResetExpires?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

// Indexes for better query performance
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ employeeId: 1 });
UserSchema.index({ isActive: 1 });
UserSchema.index({ role: 1 });

