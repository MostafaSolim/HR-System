import { UnauthorizedException } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

const isUserAuthorized = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = req['user']; // usually added by auth guard

    if (!user) {
      throw new UnauthorizedException('User identity not found');
    }

    const systemRoleDoc = user.systemRole as {
      roles: string[];
      isActive: boolean;
    };

    if (!systemRoleDoc || !systemRoleDoc.isActive) {throw new UnauthorizedException('User role not active');}

    const userRoles = systemRoleDoc.roles;

    const hasRole = userRoles.some(role => allowedRoles.includes(role));

    if (!hasRole) {throw new UnauthorizedException('User does not have the required role');}

    next();
  };
};

export default isUserAuthorized;
