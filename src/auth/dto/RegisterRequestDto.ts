import { IsArray, IsEmail, IsInt, IsMongoId, IsOptional, IsString } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class RegisterRequestDto {
  @ApiProperty({ example: "user@example.com" })
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({ example: "Mostafa Soliman" })
  @IsString()
  name: string;

  @ApiProperty({ example: 25 })
  @IsInt()
  age: number;

  @ApiPropertyOptional({ example: ["674a1d2f9c1b2e3a5f7c1234", "674a1d2f9c1b2e3a5f7c5678"] })
  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  courses?: string[];

  @ApiProperty({ example: "StrongPassword123" })
  @IsString()
  password: string;

  @ApiProperty({ example: "employee", default: "employee" })
  @IsString()
  role: string = "employee";
}
