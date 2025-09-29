
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto'
import { UpdateProductDto } from './dto/update-product.dto';
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) { }


  findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }


  findProductById(id: number): Promise<Product | null> {
    return this.productRepository.findOne({ where: { id } });
  }


  createProduct(createProduct: CreateProductDto): Promise<Product> {
    const getProductData = this.productRepository.create(
      createProduct,
    )
    return this.productRepository.save(getProductData)

  }

  async updateProduct(id: number, updateproduct: UpdateProductDto): Promise<Product> {
    await this.productRepository.update(
      id, updateproduct,
    )

    const product = await this.productRepository.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product

  }

async deleteProduct(id: number): Promise<void>{
  await this.productRepository.delete(id)
}


}
