import { Test, TestingModule } from '@nestjs/testing';
import { CustomSchedulingService } from './custom-scheduling.service';

describe('CustomSchedulingService', () => {
  let service: CustomSchedulingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CustomSchedulingService],
    }).compile();

    service = module.get<CustomSchedulingService>(CustomSchedulingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
