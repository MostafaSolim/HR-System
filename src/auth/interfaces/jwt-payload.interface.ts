import {SystemRole} from "../../employee-profile/enums/employee-profile.enums";

export interface JwtPayload {
  sub: string; // user ID
  email: string;
  role: SystemRole;
  employeeId: string;
  iat?: number;
  exp?: number;
}

