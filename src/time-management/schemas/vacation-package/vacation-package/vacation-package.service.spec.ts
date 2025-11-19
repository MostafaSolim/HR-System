import { Test, TestingModule } from '@nestjs/testing';
import { VacationPackageService } from './vacation-package.service';

describe('VacationPackageService', () => {
  let service: VacationPackageService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VacationPackageService],
    }).compile();

    service = module.get<VacationPackageService>(VacationPackageService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
