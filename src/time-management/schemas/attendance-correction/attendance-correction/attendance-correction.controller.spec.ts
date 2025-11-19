import { Test, TestingModule } from '@nestjs/testing';
import { AttendanceCorrectionController } from './attendance-correction.controller';

describe('AttendanceCorrectionController', () => {
  let controller: AttendanceCorrectionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AttendanceCorrectionController],
    }).compile();

    controller = module.get<AttendanceCorrectionController>(AttendanceCorrectionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
