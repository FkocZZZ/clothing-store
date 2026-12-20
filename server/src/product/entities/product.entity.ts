import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Category } from '../../category/entities/category.entity';
import { Review } from '../../review/entities/review.entity';

@Entity('product')
export class Product {
 @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'int' })
  price!: number;

  @Column({ type: 'longtext', nullable: true }) // Dùng longtext để chứa cả URL lẫn ảnh Base64
  image?: string;

  @Column()
  categoryId!: string;

  @Column({ type: 'simple-array' }) // Tự động convert ['S', 'M', 'L'] <-> 'S,M,L'
  sizes!: string[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Category, (category) => category.products, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'categoryId' })
  category!: Category;

  @OneToMany(() => Review, (review) => review.product)
  reviews!: Review[];
}
