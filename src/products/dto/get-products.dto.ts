import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumberString, IsOptional, IsString } from 'class-validator';

export class GetProductsDto {
    @ApiPropertyOptional({
        example: 'macbook',
    })
    @IsOptional()
    @IsString()
    search?: string;

    @ApiPropertyOptional({
        example: '1000',
    })
    @IsOptional()
    @IsNumberString()
    maxPrice?: string;

    @ApiPropertyOptional({
        example: 'asc',
        enum: ['asc', 'desc'],
    })
    @IsOptional()
    @IsString()
    sort?: string;

    @ApiPropertyOptional({
        example: '1',
    })
    @IsOptional()
    @IsNumberString()
    page?: string;

    @ApiPropertyOptional({
        example: '5',
    })
    @IsOptional()
    @IsNumberString()
    limit?: string;
}