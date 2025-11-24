import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type StudentDocument = HydratedDocument<Student>;

@Schema({ collection: 'students', timestamps: true })
export class Student {
  @Prop({ type: String, required: true, unique: true, lowercase: true })
  email: string;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: Number, required: true })
  age: number;

  @Prop({ type: [Types.ObjectId], default: [] })
  courses: Types.ObjectId[];

  @Prop({ type: String, required: true })
  password: string;

  @Prop({ type: String, default: 'student' })
  role: string;
}

export const StudentSchema = SchemaFactory.createForClass(Student);



