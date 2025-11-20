import { Test, TestingModule } from '@nestjs/testing';
import { ShiftConfigurationController } from './shift-configuration.controller';

describe('ShiftConfigurationController', () => {
  let controller: ShiftConfigurationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ShiftConfigurationController],
    }).compile();

    controller = module.get<ShiftConfigurationController>(ShiftConfigurationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
