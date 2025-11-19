import { Test, TestingModule } from '@nestjs/testing';
import { AttendancePayrollService } from './attendance-payroll.service';

describe('AttendancePayrollService', () => {
  let service: AttendancePayrollService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AttendancePayrollService],
    }).compile();

    service = module.get<AttendancePayrollService>(AttendancePayrollService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
