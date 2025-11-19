import { Test, TestingModule } from '@nestjs/testing';
import { OvertimeReportsService } from './overtime-reports.service';

describe('OvertimeReportsService', () => {
  let service: OvertimeReportsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OvertimeReportsService],
    }).compile();

    service = module.get<OvertimeReportsService>(OvertimeReportsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
