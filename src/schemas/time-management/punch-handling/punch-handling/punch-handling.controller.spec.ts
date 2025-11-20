import { Test, TestingModule } from '@nestjs/testing';
import { PunchHandlingController } from './punch-handling.controller';

describe('PunchHandlingController', () => {
  let controller: PunchHandlingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PunchHandlingController],
    }).compile();

    controller = module.get<PunchHandlingController>(PunchHandlingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
