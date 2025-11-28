import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role, ROLES_KEY } from '../decorators/roles.decorator';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class authorizationGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const req = context.switchToHttp().getRequest();

    // Debug logs
    console.log('---[Authorization Debug]---');
    console.log('Required roles for this route:', requiredRoles);
    console.log('Request user object before verification:', req.user);
    console.log('Cookies sent with request:', req.cookies);
    console.log('Authorization header:', req.headers.authorization);

    // If no roles required, allow
    if (!requiredRoles) {
      console.log('No roles required for route, allowing access');
      return true;
    }

    // Extract token from Authorization header or cookies (support both names)
    const authHeader = req.headers?.authorization;
    const tokenFromHeader = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const token = tokenFromHeader || req.cookies?.jwt || req.cookies?.token;

    if (!token) {
      console.error('Unauthorized: no token provided');
      throw new UnauthorizedException('no token provided');
    }

    // Verify token and attach payload as req.user
    let payload: any;
    try {
      const secret = process.env.JWT_SECRET!;
      payload = jwt.verify(token, secret);
      console.log('Decoded payload:', payload);
      req.user = payload;
    } catch (err) {
      console.error('Invalid JWT token', err);
      throw new UnauthorizedException('Invalid token');
    }

    // Role check: support payload.role as string or array
    const userRoles = Array.isArray(payload.role) ? payload.role : [payload.role];
    console.log('User roles from token:', userRoles);

    const hasRole = requiredRoles.some((r) => userRoles.includes(r));
    if (!hasRole) {
      console.error('Unauthorized: role mismatch');
      throw new UnauthorizedException('unauthorized access');
    }

    console.log('Access granted');
    return true;
  }
}