import { Test, TestingModule } from '@nestjs/testing';
import { TimeExceptionController } from './time-exception.controller';

describe('TimeExceptionController', () => {
  let controller: TimeExceptionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TimeExceptionController],
    }).compile();

    controller = module.get<TimeExceptionController>(TimeExceptionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
