import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { GetProductsDto } from './dto/get-products.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) { }

  async getProducts(query: GetProductsDto) {
    const { search, maxPrice, sort, page, limit } = query;

    const currentPage = Number(page) || 1;
    const take = Number(limit) || 5;
    const skip = (currentPage - 1) * take;

    const products = await this.prisma.product.findMany({
      where: {
        title: {
          endsWith: search,
          mode: 'insensitive',
        },
        price: maxPrice ? { lte: Number(maxPrice) } : undefined,
      },
      orderBy: {
        price: sort === 'asc' ? 'asc' : 'desc',
      },
      skip,
      take,
    });

    return products.map((product) => ({
      ...product,
      image: product.image
        ? `https://localhost:3000/upload/${product.image}`
        : null,
    }));
  }

  async createProduct(body: any, image: string) {
    return this.prisma.product.create({
      data: {
        title: body.title,
        price: Number(body.price),
        image,
        userId: Number(body.userId),
      },
    });
  }

  async getProduct(id: number) {
    return this.prisma.product.findUnique({
      where: { id },
    });
  }

  async updateProduct(id: number, body: UpdateProductDto) {
    return this.prisma.product.update({
      where: { id },
      data: body,
    });
  }

  async deleteProduct(id: number) {
    return this.prisma.product.delete({
      where: { id },
    });
  }
}
