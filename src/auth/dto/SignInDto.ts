import { IsEmail, IsString } from "class-validator"
import {ApiProperty} from "@nestjs/swagger";

export class SignInDto {
  @IsString()
  @IsEmail()
  @ApiProperty({example: "sysadmin@example.com"})
  email: string
  
  @IsString()
  @ApiProperty({example: "ChangeMe123"})
  password: string
}