import { Global, Module } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import { AuthModule } from '../auth/auth.module';
import { SystemRole } from '../employee-profile/enums/employee-profile.enums';
import type { Request, Response, NextFunction } from 'express';
import { PayrollConfigurationModule } from '../payroll-configuration/payroll-configuration.module';
import { PayrollConfigurationService } from '../payroll-configuration/payroll-configuration.service';
import { TimeManagementModule } from './time-management.module';
import { TimeManagementService } from './time-management.service';

@Module({})
class TestAuthModule {}

@Module({
  providers: [{ provide: PayrollConfigurationService, useValue: {} }],
  exports: [PayrollConfigurationService],
})
class TestPayrollConfigurationModule {}

const emptyQuery = {
  exec: async () => [],
  populate: () => emptyQuery,
  then: (resolve: (records: never[]) => unknown) => Promise.resolve([] as never[]).then(resolve),
};

@Global()
@Module({
  providers: [{ provide: getConnectionToken(), useValue: { models: {}, model: () => ({ find: () => emptyQuery }) } }],
  exports: [getConnectionToken()],
})
class TestDatabaseModule {}

describe('TimeManagementModule', () => {
  it('serves feature routes and resolves the payroll service', async () => {
    const module = await Test.createTestingModule({
      imports: [TestDatabaseModule, TimeManagementModule],
    })
      .overrideModule(AuthModule).useModule(TestAuthModule)
      .overrideModule(PayrollConfigurationModule).useModule(TestPayrollConfigurationModule)
      .compile();

    const app = module.createNestApplication();
    app.use((request: Request, _response: Response, next: NextFunction) => {
      Object.assign(request, {
        user: { roles: request.headers['x-test-hr'] ? [SystemRole.HR_ADMIN, SystemRole.HR_MANAGER] : [] },
      });
      next();
    });

    try {
      await app.listen(0, '127.0.0.1');
      const base = `${await app.getUrl()}/time-management`;
      const routes = [
        'shifts', 'shifts/expiring', 'shifts/expired', 'shift-type',
        'shift-assignments', 'schedule', 'overtime', 'attendance', 'holidays',
        'lateness', 'timeException', 'attendanceCorrection', 'notification',
      ];

      for (const route of routes) {
        const response = await fetch(`${base}/${route}`, { headers: { 'x-test-hr': 'true' } });
        expect({ route, status: response.status }).toEqual({ route, status: 200 });
        expect(await response.json()).toEqual([]);
      }
      expect((await fetch(`${base}/overtime`)).status).toBe(403);
      expect(module.get(TimeManagementService)).toBeInstanceOf(TimeManagementService);
    } finally {
      await app.close();
    }
  });
});
