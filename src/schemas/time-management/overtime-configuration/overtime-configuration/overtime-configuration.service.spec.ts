import { Test, TestingModule } from '@nestjs/testing';
import { OvertimeConfigurationService } from './overtime-configuration.service';

describe('OvertimeConfigurationService', () => {
  let service: OvertimeConfigurationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OvertimeConfigurationService],
    }).compile();

    service = module.get<OvertimeConfigurationService>(OvertimeConfigurationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
