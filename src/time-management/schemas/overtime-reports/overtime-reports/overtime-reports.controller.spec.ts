import { Test, TestingModule } from '@nestjs/testing';
import { OvertimeReportsController } from './overtime-reports.controller';

describe('OvertimeReportsController', () => {
  let controller: OvertimeReportsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OvertimeReportsController],
    }).compile();

    controller = module.get<OvertimeReportsController>(OvertimeReportsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
