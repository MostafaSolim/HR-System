import { Test, TestingModule } from '@nestjs/testing';
import { LatenessAndPenaltyService } from './lateness-and-penalty.service';

describe('LatenessAndPenaltyService', () => {
  let service: LatenessAndPenaltyService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LatenessAndPenaltyService],
    }).compile();

    service = module.get<LatenessAndPenaltyService>(LatenessAndPenaltyService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
