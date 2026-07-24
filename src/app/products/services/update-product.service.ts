import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/app/db/prisma/prisma.service';
import { CreateProductDto } from '../dto/create-produtos.dto';

@Injectable()
export class UpdateProductService {
  constructor(private readonly prisma: PrismaService) {}

  async updateProduct(
    productId: number,
    data: Partial<CreateProductDto>,
  ): Promise<{ message: string }> {
    const product = await this.prisma.produtos.findUnique({
      where: { idProduto: productId, active: true },
    });

    if (!product) {
      throw new NotFoundException({ message: 'Product not found!' });
    }

    await this.prisma.produtos.update({
      where: { idProduto: productId },
      data,
    });

    return { message: `Product ${product.codigo} updated successfully.` };
  }
}
