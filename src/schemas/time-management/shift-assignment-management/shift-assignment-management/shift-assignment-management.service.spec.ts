import { Test, TestingModule } from '@nestjs/testing';
import { ShiftAssignmentManagementService } from './shift-assignment-management.service';

describe('ShiftAssignmentManagementService', () => {
  let service: ShiftAssignmentManagementService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ShiftAssignmentManagementService],
    }).compile();

    service = module.get<ShiftAssignmentManagementService>(ShiftAssignmentManagementService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
