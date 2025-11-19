import { Test, TestingModule } from '@nestjs/testing';
import { RepeatedLatenessService } from './repeated-lateness.service';

describe('RepeatedLatenessService', () => {
  let service: RepeatedLatenessService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RepeatedLatenessService],
    }).compile();

    service = module.get<RepeatedLatenessService>(RepeatedLatenessService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
