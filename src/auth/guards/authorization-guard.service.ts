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

    // If no roles required, allow
    if (!requiredRoles) {
      console.log('No roles required for route, allowing access');
      return true;
    }

    // Use user already set by AuthGuard (preferred) or extract and verify token
    let payload: any = req.user || req['user'];

    if (!payload) {
      // Fallback: Extract token from Authorization header or cookies (support both names)
      const authHeader = req.headers?.authorization;
      
      console.log('[authorizationGuard] Authorization header:', authHeader ? `${authHeader.substring(0, 50)}...` : 'missing');
      
      // Handle "Bearer token" format
      let tokenFromHeader: string | undefined;
      if (authHeader?.startsWith('Bearer ')) {
        tokenFromHeader = authHeader.slice(7).trim();
        console.log('[authorizationGuard] Extracted token from Bearer format, length:', tokenFromHeader?.length || 0);
      } else if (authHeader && !authHeader.startsWith('Bearer ')) {
        // Handle raw token in Authorization header (what Swagger might send)
        tokenFromHeader = authHeader.trim();
        console.log('[authorizationGuard] Extracted token from raw header, length:', tokenFromHeader?.length || 0);
      }

      let token = tokenFromHeader || req.cookies?.jwt || req.cookies?.token;

      if (!token) {
        console.error('[authorizationGuard] Unauthorized: no token provided');
        throw new UnauthorizedException('no token provided');
      }

      // Remove any quotes that might be around the token and trim whitespace
      token = token.replace(/^["']|["']$/g, '').trim();
      console.log('[authorizationGuard] Token after cleaning, length:', token.length);
      
      const parts = token.split('.');
      console.log('[authorizationGuard] Token parts count:', parts.length);
      console.log('[authorizationGuard] Token preview (first 50 chars):', token.substring(0, 50));
      console.log('[authorizationGuard] Token contains dots:', token.includes('.'));
      
      if (parts.length !== 3) {
        console.error('[authorizationGuard] Invalid JWT format - expected 3 parts, got:', parts.length);
        console.error('[authorizationGuard] Full token value:', token);
        console.error('[authorizationGuard] Token character codes (first 20):', Array.from(token.substring(0, 20)).map((c: string) => c.charCodeAt(0)));
        console.error('[authorizationGuard] ⚠️  The token you sent is not a valid JWT. Make sure you are using the access_token from the /auth/login response, not a placeholder value.');
        throw new UnauthorizedException(
          `Invalid token format. Expected a JWT token (3 parts separated by dots), but received: "${token.substring(0, 20)}${token.length > 20 ? '...' : ''}". ` +
          `Please use the access_token from the /auth/login response in the Authorization header as: Bearer <your-actual-token>`
        );
      }

      // Verify token and attach payload as req.user
      try {
        const secret = process.env.JWT_SECRET!;
        payload = jwt.verify(token, secret);
        console.log('Decoded payload:', payload);
        req.user = payload;
      } catch (err: any) {
        console.error('[authorizationGuard] Invalid JWT token:', err?.message || err);
        if (err?.message?.includes('malformed')) {
          console.error('[authorizationGuard] Token appears to be malformed. Token length:', token.length);
          console.error('[authorizationGuard] Token preview (first 50 chars):', token.substring(0, 50));
        }
        throw new UnauthorizedException(err?.message || 'Invalid token');
      }
    }

    // Role check: support payload.role as string or array
    const userRoles = Array.isArray(payload.role) ? payload.role : [payload.role];
    console.log('User roles from token:', userRoles);

    const hasRole = requiredRoles.some((r) => userRoles.includes(r));
    if (!hasRole) {
      console.error('Unauthorized: role mismatch. Required:', requiredRoles, 'User has:', userRoles);
      throw new UnauthorizedException('unauthorized access');
    }

    console.log('Access granted');
    return true;
  }
}