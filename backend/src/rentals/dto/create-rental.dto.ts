import { IsString, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRentalDto {
  @ApiProperty({ example: 'book-cuid-here' })
  @IsString()
  bookId: string;

  @ApiProperty({ example: 7, minimum: 1, maximum: 30 })
  @Type(() => Number)
  @IsInt()
  @Min(1, { message: 'ต้องเช่าอย่างน้อย 1 วัน' })
  @Max(30, { message: 'เช่าได้สูงสุด 30 วัน' })
  rentalDays: number;
}
