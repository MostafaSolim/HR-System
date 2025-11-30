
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
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            console.error('[AuthGuard] JWT_SECRET is undefined. Check environment configuration.');
        }
        try {
            const payload = await this.jwtService.verifyAsync(
                token,
                {
                    secret
                }
            );
            request['user'] = payload;
        } catch (err: any) {
            console.error('[AuthGuard] Invalid JWT token. Secret status:', secret ? '[set]' : '[missing]');
            console.error('[AuthGuard] Error details:', err?.message || err);
            if (err?.message?.includes('malformed')) {
                console.error('[AuthGuard] Token appears to be malformed. Token length:', token.length);
                console.error('[AuthGuard] Token preview (first 50 chars):', token.substring(0, 50));
            }
            throw new UnauthorizedException(err?.message || 'invalid token');
        }
        return true;
    }
    
    private extractTokenFromHeader(request: Request): string | undefined {
        // Handle case where authorization might be an array (Express can do this)
        let authHeaderRaw: string | string[] | undefined = request.headers['authorization'];
        let authHeader: string | undefined;
        
        if (Array.isArray(authHeaderRaw)) {
            authHeader = authHeaderRaw[0]; // Take first value if array
            console.log('[AuthGuard] Authorization header was an array, using first value');
        } else {
            authHeader = authHeaderRaw;
        }
        
        let token: string | undefined;
        
        // Debug: Log what we received
        if (authHeader) {
            console.log('[AuthGuard] Authorization header:', authHeader.substring(0, 50) + (authHeader.length > 50 ? '...' : ''));
            console.log('[AuthGuard] Authorization header type:', typeof authHeader);
            console.log('[AuthGuard] Authorization header length:', authHeader.length);
        } else {
            console.log('[AuthGuard] Authorization header: missing');
        }
  
        // Handle "Bearer token" format
        if (authHeader?.startsWith('Bearer ')) {
            token = authHeader.substring(7).trim(); // Remove "Bearer " prefix and trim whitespace
            console.log('[AuthGuard] Extracted token from Bearer format, length:', token.length);
        } else if (authHeader && !authHeader.startsWith('Bearer ')) {
            // Handle raw token in Authorization header (what Swagger might send)
            token = authHeader.trim();
            console.log('[AuthGuard] Extracted token from raw header, length:', token.length);
        }
  
        // Handle cookies (support both "token" and "jwt" cookie names)
        if (!token && request.cookies?.token) {
            token = request.cookies.token;
            console.log('[AuthGuard] Extracted token from cookie "token", length:', token?.length || 0);
        }
        if (!token && request.cookies?.jwt) {
            token = request.cookies.jwt;
            console.log('[AuthGuard] Extracted token from cookie "jwt", length:', token?.length || 0);
        }
        
        // Validate token format (JWT should have 3 parts separated by dots)
        if (token) {
            // Remove any quotes that might be around the token
            token = token.replace(/^["']|["']$/g, '').trim();
            
            const parts = token.split('.');
            //console.log('[AuthGuard] Token parts count:', parts.length);
            //console.log('[AuthGuard] Token preview (first 50 chars):', token.substring(0, 50));
            //console.log('[AuthGuard] Token preview (last 50 chars):', token.substring(Math.max(0, token.length - 50)));
            //console.log('[AuthGuard] Token contains dots:', token.includes('.'));
            
            if (parts.length !== 3) {
                console.error('[AuthGuard] Invalid JWT format - expected 3 parts, got:', parts.length);
                console.error('[AuthGuard] Full token value:', token);
                console.error('[AuthGuard] Token character codes (first 20):', Array.from(token.substring(0, 20)).map(c => c.charCodeAt(0)));
                console.error('[AuthGuard] ⚠️  The token you sent is not a valid JWT. Make sure you are using the access_token from the /auth/login response, not a placeholder value.');
                throw new UnauthorizedException(
                    `Invalid token format. Expected a JWT token (3 parts separated by dots), but received: "${token.substring(0, 20)}${token.length > 20 ? '...' : ''}". ` +
                    `Please use the access_token from the /auth/login response in the Authorization header as: Bearer <your-actual-token>`
                );
            }
            return token.trim();
        }
        
        // Debug: log if cookies are present but token is missing
        if (request.cookies && Object.keys(request.cookies).length > 0) {
            console.log('[AuthGuard] Cookies present but no token:', Object.keys(request.cookies));
        } else {
            console.log('[AuthGuard] No cookies found in request');
        }
        
        return undefined;
    }
}