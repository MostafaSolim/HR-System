import { Test, TestingModule } from '@nestjs/testing';
import { LatenessAndPenaltyController } from './lateness-and-penalty.controller';

describe('LatenessAndPenaltyController', () => {
  let controller: LatenessAndPenaltyController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LatenessAndPenaltyController],
    }).compile();

    controller = module.get<LatenessAndPenaltyController>(LatenessAndPenaltyController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
