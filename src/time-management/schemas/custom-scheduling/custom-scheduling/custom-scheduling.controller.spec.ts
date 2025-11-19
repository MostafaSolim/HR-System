import { Test, TestingModule } from '@nestjs/testing';
import { CustomSchedulingController } from './custom-scheduling.controller';

describe('CustomSchedulingController', () => {
  let controller: CustomSchedulingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CustomSchedulingController],
    }).compile();

    controller = module.get<CustomSchedulingController>(CustomSchedulingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
