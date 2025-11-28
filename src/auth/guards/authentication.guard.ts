
import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import * as dotenv from 'dotenv';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
dotenv.config();

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService,private reflector: Reflector) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
          ]);
          if (isPublic) {
            return true;
          }
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);
        if (!token) {
            const hasCookies = request.cookies && Object.keys(request.cookies).length > 0;
            const hasAuthHeader = !!request.headers['authorization'];
            throw new UnauthorizedException(
                `No token found. Cookies: ${hasCookies ? 'present' : 'missing'}, Auth header: ${hasAuthHeader ? 'present' : 'missing'}. Please login.`
            );
        }
        try {
            const payload = await this.jwtService.verifyAsync(
                token,
                {
                    secret: process.env.JWT_SECRET
                }
            );
            request['user'] = payload;
        } catch {
            throw new UnauthorizedException('invalid token');
        }
        return true;
    }
    
    private extractTokenFromHeader(request: Request): string | undefined {
        const authHeader = request.headers['authorization'];
  
        // Handle "Bearer token" format
        if (authHeader?.startsWith('Bearer ')) {
            return authHeader.substring(7); // Remove "Bearer " prefix
        }
  
        // Handle raw token in Authorization header (what Swagger sends)
        if (authHeader && !authHeader.startsWith('Bearer ')) {
            return authHeader;
        }
  
        // Handle cookie - add debugging
        if (request.cookies?.token) {
            return request.cookies.token;
        }
        
        // Debug: log if cookies are present but token is missing
        if (request.cookies && Object.keys(request.cookies).length > 0) {
            console.log('Cookies present but no token:', Object.keys(request.cookies));
        } else {
            console.log('No cookies found in request');
        }
        
        return undefined;
    }
}