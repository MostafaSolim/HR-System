import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MetadataScanner, ModulesContainer } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../src/auth/decorators/public.decorator';
import { SystemRole } from '../src/employee-profile/enums/employee-profile.enums';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.listen(0, '127.0.0.1');
  });

  afterEach(async () => {
    await app?.close();
  });

  it('/ (GET)', async () => {
    const response = await fetch(await app.getUrl());
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('Hello World!');
  });

  it('limits public controller handlers to the health check and auth entry points', () => {
    const scanner = new MetadataScanner();
    const publicHandlers = [...app.get(ModulesContainer).values()].flatMap(module =>
      [...module.controllers.values()].flatMap(({ instance }) => {
        const prototype = Object.getPrototypeOf(instance);
        return scanner.getAllMethodNames(prototype)
          .filter(name => Reflect.getMetadata(IS_PUBLIC_KEY, prototype[name]) ||
            Reflect.getMetadata(IS_PUBLIC_KEY, prototype.constructor))
          .map(name => `${prototype.constructor.name}.${name}`);
      }),
    );
    expect(publicHandlers.sort()).toEqual([
      'AppController.getHello',
      'AuthController.register',
      'AuthController.signIn',
    ]);
  });

  it('validates credentials before calling the auth service', async () => {
    const response = await fetch((await app.getUrl()) + '/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    expect(response.status).toBe(400);
  });

  it('requires authentication and the configured role for time-management', async () => {
    const url = (await app.getUrl()) + '/time-management/shift-assignments/department';
    const jwt = app.get(JwtService);
    const requestAs = (roles: SystemRole[]) => fetch(url, {
      headers: { Authorization: `Bearer ${jwt.sign({ roles })}` },
    });

    expect((await fetch(url)).status).toBe(401);
    expect((await requestAs([])).status).toBe(403);
    expect((await requestAs([SystemRole.HR_ADMIN])).status).toBe(200);
  });
});
