import { Test, TestingModule } from '@nestjs/testing';
import { AttendancePayrollController } from './attendance-payroll.controller';

describe('AttendancePayrollController', () => {
  let controller: AttendancePayrollController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AttendancePayrollController],
    }).compile();

    controller = module.get<AttendancePayrollController>(AttendancePayrollController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
