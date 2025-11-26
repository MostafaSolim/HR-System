import { IsArray, IsEmail, IsEnum, IsMongoId, IsOptional, IsString } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { SystemRole } from "../../employee-profile/enums/employee-profile.enums";

export class RegisterRequestDto {
  @ApiProperty({ example: "user@example.com" })
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({ example: "Mostafa Soliman" })
  @IsString()
  name: string;

  @ApiProperty({ example: "StrongPassword123" })
  @IsString()
  password: string;

  @ApiProperty({ example: "HR Admin", default: "HR Admin" })
  @IsEnum(SystemRole)
  role: SystemRole = SystemRole.HR_ADMIN;
}
