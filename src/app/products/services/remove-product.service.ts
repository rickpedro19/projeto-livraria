import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/app/db/prisma/prisma.service';

@Injectable()
export class RemoveProductService {
  constructor(private readonly prisma: PrismaService) {}

  async removeProduct(productId: number): Promise<{ message: string }> {
    const product = await this.prisma.produtos.findUnique({
      where: { idProduto: productId, active: true },
    });

    if (!product) {
      throw new NotFoundException({ message: 'Product not found!' });
    }

    await this.prisma.produtos.update({
      where: { idProduto: productId },
      data: { active: false },
    });

    return { message: `Product ${productId} removed successfully.` };
  }
}
