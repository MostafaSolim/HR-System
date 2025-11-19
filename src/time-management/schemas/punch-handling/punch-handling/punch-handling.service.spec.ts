import { Test, TestingModule } from '@nestjs/testing';
import { PunchHandlingService } from './punch-handling.service';

describe('PunchHandlingService', () => {
  let service: PunchHandlingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PunchHandlingService],
    }).compile();

    service = module.get<PunchHandlingService>(PunchHandlingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
