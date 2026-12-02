import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm/repository/Repository.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProductsService {

  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>
  ){}

  //add a new product
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create({
      ...createProductDto,
    });

    return await this.productRepository.save(product)
  }

  //get all products
  async findAll(): Promise<Product[]> {
    return await this.productRepository.find();
  }

  //get one product by id
  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id});

    if(!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  //update a product
  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.productRepository.findOne({ where: { id}}); 

    if(!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    Object.assign(product, updateProductDto);

    return await this.productRepository.save(product);
  }

  // DELETE PRODUCT
  async remove(id: number): Promise<{ message: string }> {

    const result = await this.productRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(
        `Product with ID ${id} not found`,
      );
    }

    return {
      message: `Product with ID ${id} deleted successfully`,
    };
  }
}
function InjectReository(Product: any): (target: typeof ProductsService, propertyKey: undefined, parameterIndex: 0) => void {
  throw new Error('Function not implemented.');
}

