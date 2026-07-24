import { Module } from '@nestjs/common';
import { ProdutosController } from './produtos.controller';
import { PrismaService } from '../db/prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { ProductRepository } from './repositories/product.repository';
import { CreateProductService } from './services/create-products.service';
import { FindProductService } from './services/find-product.service';
import { ListProductsService } from './services/list-products.service';
import { RemoveProductService } from './services/remove-product.service';
import { UpdateProductService } from './services/update-product.service';
import { jwtConstants } from 'src/guards/constants';

@Module({
  imports: [
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [ProdutosController],
  providers: [
    PrismaService,
    ProductRepository,
    CreateProductService,
    FindProductService,
    ListProductsService,
    RemoveProductService,
    UpdateProductService,
  ],
})
export class ProdutosModule {}
