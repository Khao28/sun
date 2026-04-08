import { IsString, IsOptional, IsInt, IsPositive, Min, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ example: 'Harry Potter' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'J.K. Rowling' })
  @IsString()
  author: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  isbn?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  coverImage?: string;

  @ApiProperty({ example: 5, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  totalCopies?: number = 1;

  @ApiProperty({ example: 15.5 })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  rentalPricePerDay: number;

  @ApiProperty({ example: 'category-cuid-here' })
  @IsString()
  categoryId: string;
}
