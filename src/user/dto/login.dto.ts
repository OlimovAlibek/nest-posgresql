import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsLowercase,
  IsNotEmpty,
  IsString,
  Length,
  MinLength,
} from 'class-validator';

export class LoginDto {
  @IsEmail()
  @IsLowercase()
  @ApiProperty({
    example: 'davron@gmail.com',
  })
  email: string;

  @IsNotEmpty({ message: 'Password kiriting!' })
  @MinLength(8, { message: "Parol 8 tadan kam belgi bo'lmasin!" })
  @ApiProperty({
    example: '12345678',
  })
  password: string;
}
