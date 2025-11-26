import { IsEmail, IsString } from "class-validator"
import {ApiProperty} from "@nestjs/swagger";

export class SignInDto {
  @IsString()
  @IsEmail()
  @ApiProperty({example: "user@example.com"})
  email: string
  
  @IsString()
  @ApiProperty({example: "StrongPassword123"})
  password: string
}