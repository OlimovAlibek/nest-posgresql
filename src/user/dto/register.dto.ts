import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsLowercase, IsString, Length, MinLength } from "class-validator";

export class RegisterDto {
    @IsString({ message: "Ism matn ko'rinishida bo'lishi kerak!" })
    @Length(3, 50)
    @ApiProperty({
        example: 'Davron'
    })
    name: string;


    @IsEmail()
    @IsLowercase()
    @ApiProperty({
        example: 'davron@gmail.com'
    })
    email: string

    // @IsNotEmpty({ message: "Password kiriting!" })
    @MinLength(8, { message: "Parol 8 tadan kam belgi bo'lmasin!" })
    @ApiProperty({
        example: '12345678'
    })
    password: string
}