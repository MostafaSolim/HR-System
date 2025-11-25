import { IsArray, IsEmail, IsInt, isInt, IsMongoId, IsOptional, IsString } from "class-validator";


export class RegisterRequestDto {
  @IsString()
  @IsEmail()
  email: string

  @IsString()
  name: string;

  @IsInt()
  age: number;

  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  courses?: string[];

  @IsString()
  password: string

  @IsString()
  role: string = "employee"
}