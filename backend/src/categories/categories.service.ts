import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.category.findMany({
      include: { _count: { select: { books: true } } },
      orderBy: { name: 'asc' },
    });
  }

  async findById(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: { _count: { select: { books: true } } },
    });

    if (!category) {
      throw new NotFoundException('ไม่พบหมวดหมู่');
    }

    return category;
  }

  async create(dto: CreateCategoryDto) {
    const existing = await this.prisma.category.findUnique({ where: { name: dto.name } });

    if (existing) {
      throw new ConflictException('ชื่อหมวดหมู่นี้มีอยู่แล้ว');
    }

    return this.prisma.category.create({ data: dto });
  }

  async update(id: string, dto: UpdateCategoryDto) {
    await this.findById(id);
    return this.prisma.category.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findById(id);

    const bookCount = await this.prisma.book.count({ where: { categoryId: id } });

    if (bookCount > 0) {
      throw new BadRequestException('ไม่สามารถลบหมวดหมู่ที่มีหนังสืออยู่ได้');
    }

    await this.prisma.category.delete({ where: { id } });
    return { message: 'ลบหมวดหมู่สำเร็จ' };
  }
}
