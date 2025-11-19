import { Test, TestingModule } from '@nestjs/testing';
import { MissingPunchService } from './missing-punch.service';

describe('MissingPunchService', () => {
  let service: MissingPunchService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MissingPunchService],
    }).compile();

    service = module.get<MissingPunchService>(MissingPunchService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
