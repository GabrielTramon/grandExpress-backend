import { IsEmail, IsObject, IsOptional, IsPhoneNumber, IsString } from "class-validator";

export class CreateCompanyDTO{

    @IsString()
    name: string

    @IsEmail()
    email: string

    @IsPhoneNumber()
    phone: string

    @IsString()
    city: string

    @IsString()
    address: string

    @IsString()
    @IsOptional()
    companyNumber?: string

}