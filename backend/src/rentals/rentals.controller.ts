import {
  Controller,
  Post,
  Get,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RentalsService } from './rentals.service';
import { CreateRentalDto } from './dto/create-rental.dto';
import { RentalQueryDto } from './dto/rental-query.dto';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role } from '../common/enums/role.enum';

@ApiTags('Rentals')
@ApiBearerAuth()
@Controller('rentals')
export class RentalsController {
  constructor(private readonly rentalsService: RentalsService) {}

  @Post()
  @ApiOperation({ summary: 'เช่าหนังสือ' })
  create(@Body() dto: CreateRentalDto, @CurrentUser('id') userId: string) {
    return this.rentalsService.create(userId, dto);
  }

  @Get('my')
  @ApiOperation({ summary: 'ดูประวัติการเช่าของตนเอง' })
  findMyRentals(@CurrentUser('id') userId: string, @Query() query: RentalQueryDto) {
    return this.rentalsService.findByUser(userId, query);
  }

  @Get('stats')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'ดูสถิติ Dashboard (Admin)' })
  getDashboardStats() {
    return this.rentalsService.getDashboardStats();
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'ดูรายการเช่าทั้งหมด (Admin)' })
  findAll(@Query() query: RentalQueryDto) {
    return this.rentalsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'ดูรายละเอียดการเช่า' })
  findOne(@Param('id') id: string) {
    return this.rentalsService.findById(id);
  }

  @Patch(':id/return')
  @ApiOperation({ summary: 'คืนหนังสือ' })
  returnBook(
    @Param('id') id: string,
    @CurrentUser() currentUser: any,
  ) {
    const isAdmin = currentUser.role === Role.ADMIN;
    return this.rentalsService.returnBook(id, currentUser.id, isAdmin);
  }
}
