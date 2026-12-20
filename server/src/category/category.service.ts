import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,
  ) {}

  async findAll() {
    return await this.categoryRepo.find({
      order: { createdAt: 'ASC' },
    });
  }

  async create(dto: CreateCategoryDto) {
    const newCategory = this.categoryRepo.create(dto);
    return await this.categoryRepo.save(newCategory);
  }

  async remove(id: string) {
    const category = await this.categoryRepo.delete(id);
    if (!category) {
      throw new NotFoundException(`Không tìm thấy danh mục ${id}`);
    }
    return { deleted: true, id };
  }
}
