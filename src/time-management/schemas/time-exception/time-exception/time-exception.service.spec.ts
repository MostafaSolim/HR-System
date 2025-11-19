import { Test, TestingModule } from '@nestjs/testing';
import { TimeExceptionService } from './time-exception.service';

describe('TimeExceptionService', () => {
  let service: TimeExceptionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TimeExceptionService],
    }).compile();

    service = module.get<TimeExceptionService>(TimeExceptionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
