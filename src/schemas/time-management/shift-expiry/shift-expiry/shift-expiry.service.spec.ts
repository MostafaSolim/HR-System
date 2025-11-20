import { Test, TestingModule } from '@nestjs/testing';
import { ShiftExpiryService } from './shift-expiry.service';

describe('ShiftExpiryService', () => {
  let service: ShiftExpiryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ShiftExpiryService],
    }).compile();

    service = module.get<ShiftExpiryService>(ShiftExpiryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
