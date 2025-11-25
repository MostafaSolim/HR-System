// src/employee-profile/employee-profile.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { EmployeeProfile, EmployeeProfileDocument } from './models/employee-profile.schema';
import { CreateEmployeeProfileDto, UpdateEmployeeProfileDto } from './dtos/employee-profile.dto';

@Injectable()
export class EmployeeProfileService {
  constructor(
    @InjectModel(EmployeeProfile.name) private readonly employeeModel: Model<EmployeeProfileDocument>,
  ) {}

  async findByEmail(email: string): Promise<EmployeeProfileDocument | null> {
    if (!email) return null;
    return this.employeeModel.findOne({ workEmail: email }).exec();
  }  

  async create(dto: CreateEmployeeProfileDto): Promise<EmployeeProfileDocument> {
    const existing = await this.employeeModel.findOne({ email: dto.workEmail });
    if (existing) {
      throw new ConflictException('Employee with this email already exists');
    }
    const created = new this.employeeModel(dto);
    return created.save();
  }

  async findAll(): Promise<EmployeeProfileDocument[]> {
    return this.employeeModel.find().exec();
  }

  async findById(id: string | Types.ObjectId): Promise<EmployeeProfileDocument> {
    const employee = await this.employeeModel.findById(id);
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    return employee;
  }

  async update(id: string | Types.ObjectId, dto: UpdateEmployeeProfileDto): Promise<EmployeeProfileDocument> {
    const updated = await this.employeeModel.findByIdAndUpdate(id, dto, { new: true });
    if (!updated) {
      throw new NotFoundException('Employee not found');
    }
    return updated;
  }

  async remove(id: string | Types.ObjectId): Promise<{ deleted: boolean }> {
    const result = await this.employeeModel.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException('Employee not found');
    }
    return { deleted: true };
  }
}
