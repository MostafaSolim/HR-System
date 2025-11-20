import { Test, TestingModule } from '@nestjs/testing';
import { ShiftAssignmentManagementController } from './shift-assignment-management.controller';

describe('ShiftAssignmentManagementController', () => {
  let controller: ShiftAssignmentManagementController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ShiftAssignmentManagementController],
    }).compile();

    controller = module.get<ShiftAssignmentManagementController>(ShiftAssignmentManagementController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
