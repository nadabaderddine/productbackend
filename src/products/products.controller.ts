import { Body, Controller, Get, Param, Post, Patch, Delete, NotFoundException} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './product.entity'
import { CreateProductDto } from "./dto/create-product.dto"
import { UpdateProductDto } from './dto/update-product.dto';
@Controller('products')
export class ProductsController {

  constructor(private readonly productsService: ProductsService) { }


  @Get()
  async getProducts(): Promise<Product[]> {
    return await this.productsService.findAll()
  }

  @Get('/:id')
  async getProductById(@Param('id') id: number): Promise<Product | null> {
    return await this.productsService.findProductById(id)
  }

  @Post()
  async createProduct(@Body() createProductDto: CreateProductDto) {
    return await this.productsService.createProduct(createProductDto)
  }
  @Patch(':id')
  async updateProductData(@Param('id') id: number, @Body() updateProductDto: UpdateProductDto) {

    return await this.productsService.updateProduct(id, updateProductDto)
  }
   
    @Get('/:id')
  async getOneProduct(@Param('id') id: number): Promise<Product | null> {
    return await this.productsService.findProductById(id)
  }

  @Delete('/:id')
  async deleteProduct(@Param('id') id:number):Promise<any>{
const product = await this.productsService.findProductById(id);
if(!product){
 throw new NotFoundException('product does not exist!');  
}
return this.productsService.deleteProduct(id)
  }}
