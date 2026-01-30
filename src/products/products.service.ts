import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {

  private products: Product[] = [];

  create(createProductDto: CreateProductDto) {
    const id = uuidv4();
    
    const { name, description, price } = createProductDto;
    
    const newProduct = new Product(id, name, description, price);
    
    this.products.push(newProduct);
    
    return newProduct;
  }

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: string): Product {
    const product = this.products.find(product => product.id === id);
    
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    
    return product;
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    const { id: _, ...values } = updateProductDto

    const product = this.findOne(id);

    product.updateWith(values);

    return product;
  }

  remove(id: string): Product {
    const product = this.findOne(id);
    
    this.products = this.products.filter(p => p.id !== id);
    
    return product;
  }
}
