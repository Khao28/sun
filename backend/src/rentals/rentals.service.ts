import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRentalDto } from './dto/create-rental.dto';
import { RentalQueryDto } from './dto/rental-query.dto';
import { RentalStatus } from '../common/enums/rental-status.enum';

const RENTAL_INCLUDE = {
  book: {
    include: {
      category: { select: { id: true, name: true } },
    },
  },
  user: { select: { id: true, name: true, email: true } },
};

@Injectable()
export class RentalsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateRentalDto) {
    const book = await this.prisma.book.findUnique({ where: { id: dto.bookId } });

    if (!book) {
      throw new NotFoundException('ไม่พบหนังสือ');
    }

    if (book.availableCopies <= 0) {
      throw new BadRequestException('หนังสือไม่ว่าง กรุณาลองใหม่ในภายหลัง');
    }

    const existingActiveRental = await this.prisma.rental.findFirst({
      where: { userId, bookId: dto.bookId, status: RentalStatus.ACTIVE },
    });

    if (existingActiveRental) {
      throw new BadRequestException('คุณกำลังเช่าหนังสือเล่มนี้อยู่แล้ว');
    }

    const rentedAt = new Date();
    const dueDate = new Date(rentedAt);
    dueDate.setDate(dueDate.getDate() + dto.rentalDays);

    const [rental] = await this.prisma.$transaction([
      this.prisma.rental.create({
        data: {
          userId,
          bookId: dto.bookId,
          rentedAt,
          dueDate,
          status: RentalStatus.ACTIVE,
        },
        include: RENTAL_INCLUDE,
      }),
      this.prisma.book.update({
        where: { id: dto.bookId },
        data: { availableCopies: { decrement: 1 } },
      }),
    ]);

    return rental;
  }

  async returnBook(rentalId: string, userId: string, isAdmin: boolean) {
    const rental = await this.prisma.rental.findUnique({
      where: { id: rentalId },
      include: { book: true },
    });

    if (!rental) {
      throw new NotFoundException('ไม่พบรายการเช่า');
    }

    if (!isAdmin && rental.userId !== userId) {
      throw new ForbiddenException('คุณไม่มีสิทธิ์คืนหนังสือรายการนี้');
    }

    if (rental.status === RentalStatus.RETURNED) {
      throw new BadRequestException('หนังสือเล่มนี้ถูกคืนแล้ว');
    }

    const returnedAt = new Date();
    const rentalDays = Math.ceil(
      (returnedAt.getTime() - rental.rentedAt.getTime()) / (1000 * 60 * 60 * 24),
    );
    const totalCost = rentalDays * Number(rental.book.rentalPricePerDay);
    const isOverdue = returnedAt > rental.dueDate;
    const status = isOverdue ? RentalStatus.OVERDUE : RentalStatus.RETURNED;

    const [updatedRental] = await this.prisma.$transaction([
      this.prisma.rental.update({
        where: { id: rentalId },
        data: { returnedAt, totalCost, status },
        include: RENTAL_INCLUDE,
      }),
      this.prisma.book.update({
        where: { id: rental.bookId },
        data: { availableCopies: { increment: 1 } },
      }),
    ]);

    return updatedRental;
  }

  async findByUser(userId: string, query: RentalQueryDto) {
    const { status, page = 1, limit = 10 } = query;
    const skip = (page - 1) * limit;

    const where: any = { userId };
    if (status) where.status = status;

    const [data, total] = await Promise.all([
      this.prisma.rental.findMany({
        where,
        skip,
        take: limit,
        include: RENTAL_INCLUDE,
        orderBy: { rentedAt: 'desc' },
      }),
      this.prisma.rental.count({ where }),
    ]);

    return {
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findAll(query: RentalQueryDto) {
    const { status, userId, page = 1, limit = 10 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (status) where.status = status;
    if (userId) where.userId = userId;

    const [data, total] = await Promise.all([
      this.prisma.rental.findMany({
        where,
        skip,
        take: limit,
        include: RENTAL_INCLUDE,
        orderBy: { rentedAt: 'desc' },
      }),
      this.prisma.rental.count({ where }),
    ]);

    return {
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findById(id: string) {
    const rental = await this.prisma.rental.findUnique({
      where: { id },
      include: RENTAL_INCLUDE,
    });

    if (!rental) {
      throw new NotFoundException('ไม่พบรายการเช่า');
    }

    return rental;
  }

  async getDashboardStats() {
    const [totalBooks, totalUsers, activeRentals, overdueRentals] = await Promise.all([
      this.prisma.book.count(),
      this.prisma.user.count(),
      this.prisma.rental.count({ where: { status: RentalStatus.ACTIVE } }),
      this.prisma.rental.count({ where: { status: RentalStatus.OVERDUE } }),
    ]);

    return { totalBooks, totalUsers, activeRentals, overdueRentals };
  }

  @Cron(CronExpression.EVERY_HOUR)
  async markOverdueRentals() {
    const now = new Date();

    await this.prisma.rental.updateMany({
      where: {
        status: RentalStatus.ACTIVE,
        dueDate: { lt: now },
      },
      data: { status: RentalStatus.OVERDUE },
    });
  }
}
