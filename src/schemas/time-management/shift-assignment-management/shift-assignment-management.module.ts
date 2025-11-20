import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import {
  ShiftAssignmentManagement,
  ShiftAssignmentManagementSchema,
} from "./shift-assignment-management.schema";
import { ShiftAssignmentManagementController } from './shift-assignment-management/shift-assignment-management.controller';
import { ShiftAssignmentManagementService } from './shift-assignment-management/shift-assignment-management.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ShiftAssignmentManagement.name, schema: ShiftAssignmentManagementSchema },
    ]),
  ],
  controllers: [ShiftAssignmentManagementController],
  providers: [ShiftAssignmentManagementService],
    exports: [ShiftAssignmentManagementService],
})
export class ShiftAssignmentManagementModule {}