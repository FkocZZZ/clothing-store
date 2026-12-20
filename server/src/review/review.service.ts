import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateReviewDto } from './dto/create-review.dto';
import { Review } from './entities/review.entity';

@Injectable()
export class ReviewService {
  constructor(
    @InjectRepository(Review)
    private reviewRepo: Repository<Review>,
  ) {}

  async findAll() {
    return await this.reviewRepo.find({
      order: { createdAt: 'DESC' },
    });
  }

  async create(dto: CreateReviewDto) {
    const newReview = this.reviewRepo.create(dto);
    return await this.reviewRepo.save(newReview);
  }
}
