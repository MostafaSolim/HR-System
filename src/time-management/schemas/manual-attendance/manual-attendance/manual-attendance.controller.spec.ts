import { Test, TestingModule } from '@nestjs/testing';
import { ManualAttendanceController } from './manual-attendance.controller';

describe('ManualAttendanceController', () => {
  let controller: ManualAttendanceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ManualAttendanceController],
    }).compile();

    controller = module.get<ManualAttendanceController>(ManualAttendanceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
