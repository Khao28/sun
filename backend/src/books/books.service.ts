import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookQueryDto } from './dto/book-query.dto';

const BOOK_INCLUDE = {
  category: { select: { id: true, name: true } },
};

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: BookQueryDto) {
    const { title, author, categoryId, page = 1, limit = 12 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (title) {
      where.title = { contains: title, mode: 'insensitive' };
    }
    if (author) {
      where.author = { contains: author, mode: 'insensitive' };
    }
    if (categoryId) {
      where.categoryId = categoryId;
    }

    const [data, total] = await Promise.all([
      this.prisma.book.findMany({
        where,
        skip,
        take: limit,
        include: BOOK_INCLUDE,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.book.count({ where }),
    ]);

    return {
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findById(id: string) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: BOOK_INCLUDE,
    });

    if (!book) {
      throw new NotFoundException('ไม่พบหนังสือ');
    }

    return book;
  }

  async create(dto: CreateBookDto) {
    const { totalCopies = 1, ...rest } = dto;

    return this.prisma.book.create({
      data: {
        ...rest,
        totalCopies,
        availableCopies: totalCopies,
      },
      include: BOOK_INCLUDE,
    });
  }

  async update(id: string, dto: UpdateBookDto) {
    const book = await this.findById(id);

    const data: any = { ...dto };

    if (dto.totalCopies !== undefined) {
      const rentedCopies = book.totalCopies - book.availableCopies;
      const newAvailable = dto.totalCopies - rentedCopies;

      if (newAvailable < 0) {
        throw new BadRequestException('จำนวนหนังสือน้อยกว่าจำนวนที่ถูกเช่าอยู่');
      }

      data.availableCopies = newAvailable;
    }

    return this.prisma.book.update({
      where: { id },
      data,
      include: BOOK_INCLUDE,
    });
  }

  async remove(id: string) {
    await this.findById(id);

    const activeRentals = await this.prisma.rental.count({
      where: { bookId: id, status: 'ACTIVE' },
    });

    if (activeRentals > 0) {
      throw new BadRequestException('ไม่สามารถลบหนังสือที่กำลังถูกเช่าอยู่ได้');
    }

    await this.prisma.book.delete({ where: { id } });
    return { message: 'ลบหนังสือสำเร็จ' };
  }
}
