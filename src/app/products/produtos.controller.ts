import {
  Body,
  Controller,
  Post,
  Get,
  Param,
  Put,
  Delete,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { CreateProductDto } from './dto/create-produtos.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from 'src/guards/auth.guard';
import { ProductRepository } from './repositories/product.repository';

@Controller('Products')
export class ProdutosController {
  constructor(private readonly productRepository: ProductRepository) {}

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Post()
  async createProduct(
    @Body() data: CreateProductDto,
  ): Promise<{ message: string }> {
    return await this.productRepository.createProduct(data);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get()
  async listProducts() {
    return await this.productRepository.listProducts();
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get(':id')
  async findProductById(@Param('id', ParseIntPipe) id: number) {
    return await this.productRepository.findProductById(id);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Put(':id')
  async updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: CreateProductDto,
  ): Promise<{ message: string }> {
    return await this.productRepository.updateProduct(id, data);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Delete(':id')
  async removeProduct(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ message: string }> {
    return await this.productRepository.removeProduct(id);
  }
}
