import { Test, TestingModule } from '@nestjs/testing';
import { MissingPunchController } from './missing-punch.controller';

describe('MissingPunchController', () => {
  let controller: MissingPunchController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MissingPunchController],
    }).compile();

    controller = module.get<MissingPunchController>(MissingPunchController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
