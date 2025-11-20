import { Test, TestingModule } from '@nestjs/testing';
import { ManualAttendanceService } from './manual-attendance.service';

describe('ManualAttendanceService', () => {
  let service: ManualAttendanceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ManualAttendanceService],
    }).compile();

    service = module.get<ManualAttendanceService>(ManualAttendanceService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
