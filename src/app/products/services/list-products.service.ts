import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/app/db/prisma/prisma.service';
import { ProductDto } from '../dto/produtos.dto';

@Injectable()
export class ListProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async listProducts(): Promise<ProductDto[]> {
    return this.prisma.produtos.findMany({ where: { active: true } });
  }
}
