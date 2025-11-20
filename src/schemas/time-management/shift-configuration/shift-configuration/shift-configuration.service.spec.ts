import { Test, TestingModule } from '@nestjs/testing';
import { ShiftConfigurationService } from './shift-configuration.service';

describe('ShiftConfigurationService', () => {
  let service: ShiftConfigurationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ShiftConfigurationService],
    }).compile();

    service = module.get<ShiftConfigurationService>(ShiftConfigurationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
