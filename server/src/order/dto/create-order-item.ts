import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateOrderItemDto {
  @IsString()
  @IsNotEmpty()
  productId!: string;
  
  @IsString()
  @IsNotEmpty()
  size!: string;

  @IsNumber()
  quantity!: number;

  @IsNumber()
  price!: number;
}