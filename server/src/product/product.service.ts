import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  async findAll() {
    return await this.productRepo.find({
      order: { createdAt: 'DESC' },
    });
  }

  async create(dto: CreateProductDto) {
    const newProduct = this.productRepo.create(dto);
    return await this.productRepo.save(newProduct);
  }

  async remove(id: string) {
    const product = await this.productRepo.delete(id);
    if (!product) {
      throw new NotFoundException(`Không tìm thấy sản phẩm ${id}`);
    }
    return { deleted: true, id };
  }
}
