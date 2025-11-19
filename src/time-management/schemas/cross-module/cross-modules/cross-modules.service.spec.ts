import { Test, TestingModule } from '@nestjs/testing';
import { CrossModulesService } from './cross-modules.service';

describe('CrossModulesService', () => {
  let service: CrossModulesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CrossModulesService],
    }).compile();

    service = module.get<CrossModulesService>(CrossModulesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
