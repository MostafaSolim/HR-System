import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RegisterRequestDto } from '../auth/dto/RegisterRequestDto';
import { Student, StudentDocument } from './student.schema';

@Injectable()
export class StudentService {
  constructor(
    @InjectModel(Student.name) private readonly studentModel: Model<StudentDocument>,
  ) {}

  findByEmail(email: string) {
    return this.studentModel.findOne({ email: email.toLowerCase() }).exec();
  }

  create(payload: RegisterRequestDto) {
    return this.studentModel.create({
      ...payload,
      email: payload.email.toLowerCase(),
    });
  }
}



