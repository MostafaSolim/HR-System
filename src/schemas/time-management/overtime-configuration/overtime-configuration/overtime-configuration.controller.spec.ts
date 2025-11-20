import { Test, TestingModule } from '@nestjs/testing';
import { OvertimeConfigurationController } from './overtime-configuration.controller';

describe('OvertimeConfigurationController', () => {
  let controller: OvertimeConfigurationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OvertimeConfigurationController],
    }).compile();

    controller = module.get<OvertimeConfigurationController>(OvertimeConfigurationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
