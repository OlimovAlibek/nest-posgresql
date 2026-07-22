import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Query,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles/roles.guard';
import { Roles } from 'src/auth/roles/roles.decorator';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiProperty,
} from '@nestjs/swagger';
import { GetProductsDto } from './dto/get-products.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
@ApiTags('Mahsulotlar')
@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) { }

  @Roles('ADMIN')
  @Get()
  getProducts(@Query() query: GetProductsDto) {
    return this.productsService.getProducts(query);
  }

  @Post()
  @ApiOperation({
    summary: 'Bu mahsulot yaratish uchun endpoint!',
  })
  @ApiResponse({
    status: 201,
    description: "Mahsulot muvaffaqiyatli qo'shildi",
  })
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) => {
          const uniqueName = Date.now() + extname(file.originalname);
          callback(null, uniqueName);
        },
      }),
    }),
  )
  createProduct(@UploadedFile() file: Express.Multer.File, @Body() body: any) {
    return this.productsService.createProduct(body, file.filename);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: "Mahsulot id bo'yicha olindi!",
  })
  @ApiResponse({
    status: 401,
    description: `Login qilmagansiz!`,
  })
  getProduct(@Param('id') id: string) {
    return this.productsService.getProduct(Number(id));
  }

  @Patch(':id')
  updateProduct(@Param('id') id: string, @Body() body: UpdateProductDto) {
    return this.productsService.updateProduct(Number(id), body);
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string) {
    return this.productsService.deleteProduct(Number(id));
  }
}
