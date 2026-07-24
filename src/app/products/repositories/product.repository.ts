import { Injectable } from '@nestjs/common';
import { CreateProductDto } from '../dto/create-produtos.dto';
import { ProductDto } from '../dto/produtos.dto';
import { CreateProductService } from '../services/create-products.service';
import { FindProductService } from '../services/find-product.service';
import { ListProductsService } from '../services/list-products.service';
import { RemoveProductService } from '../services/remove-product.service';
import { UpdateProductService } from '../services/update-product.service';

@Injectable()
export class ProductRepository {
  constructor(
    private readonly createProductService: CreateProductService,
    private readonly findProductService: FindProductService,
    private readonly listProductsService: ListProductsService,
    private readonly removeProductService: RemoveProductService,
    private readonly updateProductService: UpdateProductService,
  ) {}

  async createProduct(data: CreateProductDto): Promise<{ message: string }> {
    return this.createProductService.createProduct(data);
  }

  async findProductById(productId: number): Promise<ProductDto> {
    return this.findProductService.findProductById(productId);
  }

  async listProducts(): Promise<ProductDto[]> {
    return this.listProductsService.listProducts();
  }

  async removeProduct(productId: number): Promise<{ message: string }> {
    return this.removeProductService.removeProduct(productId);
  }

  async updateProduct(
    productId: number,
    data: Partial<CreateProductDto>,
  ): Promise<{ message: string }> {
    return this.updateProductService.updateProduct(productId, data);
  }
}
