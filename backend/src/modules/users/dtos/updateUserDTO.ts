import { Role } from "@prisma/client";
import { IsDate, IsEmail, IsOptional, IsString, IsStrongPassword } from "class-validator";

export class UpdateUserDTO {
  @IsString()
  @IsOptional()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string

  @IsOptional()
  @IsStrongPassword()
  password?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  role?: Role;

  @IsString()
  @IsOptional()
  companyId?: string;

  @IsOptional()
  @IsString()
  nationalId?: string;
}
