import { Test, TestingModule } from '@nestjs/testing';
import { PermissionValidationController } from './permission-validation.controller';

describe('PermissionValidationController', () => {
  let controller: PermissionValidationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PermissionValidationController],
    }).compile();

    controller = module.get<PermissionValidationController>(PermissionValidationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
