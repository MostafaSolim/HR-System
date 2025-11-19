import { Test, TestingModule } from '@nestjs/testing';
import { ShiftExpiryController } from './shift-expiry.controller';

describe('ShiftExpiryController', () => {
  let controller: ShiftExpiryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ShiftExpiryController],
    }).compile();

    controller = module.get<ShiftExpiryController>(ShiftExpiryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
