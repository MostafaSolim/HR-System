import { Test, TestingModule } from '@nestjs/testing';
import { VacationPackageController } from './vacation-package.controller';

describe('VacationPackageController', () => {
  let controller: VacationPackageController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VacationPackageController],
    }).compile();

    controller = module.get<VacationPackageController>(VacationPackageController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
