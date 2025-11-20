import { Test, TestingModule } from '@nestjs/testing';
import { RepeatedLatenessController } from './repeated-lateness.controller';

describe('RepeatedLatenessController', () => {
  let controller: RepeatedLatenessController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RepeatedLatenessController],
    }).compile();

    controller = module.get<RepeatedLatenessController>(RepeatedLatenessController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
