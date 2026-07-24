import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/app/db/prisma/prisma.service';
import { CreateProductDto } from '../dto/create-produtos.dto';

@Injectable()
export class CreateProductService {
  constructor(private readonly prisma: PrismaService) {}

  async createProduct(data: CreateProductDto): Promise<{ message: string }> {
    if (!data) return { message: 'Please provide the data!' };

    const existingProduct = await this.prisma.produtos.findFirst({
      where: { codigo: data.codigo },
    });

    if (existingProduct) {
      throw new BadRequestException({
        message: 'Product code is already registered!',
      });
    }

    const createdProduct = await this.prisma.produtos.create({ data });

    return { message: `Product registered. Code ${createdProduct.codigo}` };
  }
}
