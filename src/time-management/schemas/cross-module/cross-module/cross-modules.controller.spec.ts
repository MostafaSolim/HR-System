import { Test, TestingModule } from '@nestjs/testing';
import { CrossModulesController } from './cross-modules.controller';

describe('CrossModulesController', () => {
  let controller: CrossModulesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CrossModulesController],
    }).compile();

    controller = module.get<CrossModulesController>(CrossModulesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
