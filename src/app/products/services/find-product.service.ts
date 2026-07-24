import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/app/db/prisma/prisma.service';
import { ProductDto } from '../dto/produtos.dto';

@Injectable()
export class FindProductService {
  constructor(private readonly prisma: PrismaService) {}

  async findProductById(productId: number): Promise<ProductDto> {
    const product = await this.prisma.produtos.findUnique({
      where: { idProduto: productId, active: true },
    });

    if (!product) {
      throw new NotFoundException({ message: 'Product not found!' });
    }

    return product;
  }
}
