import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin@1234', 10);
  const userPassword = await bcrypt.hash('User@1234', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@bookrent.com' },
    update: {},
    create: {
      email: 'admin@bookrent.com',
      password: adminPassword,
      name: 'Admin',
      role: Role.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: 'user@bookrent.com' },
    update: {},
    create: {
      email: 'user@bookrent.com',
      password: userPassword,
      name: 'Test User',
      role: Role.USER,
    },
  });

  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'นิยาย' },
      update: {},
      create: { name: 'นิยาย', description: 'หนังสือนิยายทั่วไป' },
    }),
    prisma.category.upsert({
      where: { name: 'วิทยาศาสตร์' },
      update: {},
      create: { name: 'วิทยาศาสตร์', description: 'หนังสือวิทยาศาสตร์และเทคโนโลยี' },
    }),
    prisma.category.upsert({
      where: { name: 'ประวัติศาสตร์' },
      update: {},
      create: { name: 'ประวัติศาสตร์', description: 'หนังสือประวัติศาสตร์และสังคม' },
    }),
    prisma.category.upsert({
      where: { name: 'พัฒนาตนเอง' },
      update: {},
      create: { name: 'พัฒนาตนเอง', description: 'หนังสือพัฒนาตนเองและจิตวิทยา' },
    }),
    prisma.category.upsert({
      where: { name: 'การ์ตูน' },
      update: {},
      create: { name: 'การ์ตูน', description: 'มังงะและการ์ตูนญี่ปุ่น' },
    }),
  ]);

  const books = [
    {
      title: 'Harry Potter and the Philosopher\'s Stone',
      author: 'J.K. Rowling',
      isbn: '9780747532699',
      description: 'เรื่องราวของเด็กชายผู้มีพลังเวทมนตร์',
      totalCopies: 5,
      availableCopies: 5,
      rentalPricePerDay: 10,
      categoryId: categories[0].id,
    },
    {
      title: 'A Brief History of Time',
      author: 'Stephen Hawking',
      isbn: '9780553380163',
      description: 'ประวัติย่อของกาลเวลา',
      totalCopies: 3,
      availableCopies: 3,
      rentalPricePerDay: 15,
      categoryId: categories[1].id,
    },
    {
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      isbn: '9780062316097',
      description: 'ประวัติย่อของมนุษยชาติ',
      totalCopies: 4,
      availableCopies: 4,
      rentalPricePerDay: 20,
      categoryId: categories[2].id,
    },
    {
      title: 'Atomic Habits',
      author: 'James Clear',
      isbn: '9780735211292',
      description: 'นิสัยอะตอม เปลี่ยนนิสัยเล็กน้อยสร้างผลลัพธ์ยิ่งใหญ่',
      totalCopies: 6,
      availableCopies: 6,
      rentalPricePerDay: 20,
      categoryId: categories[3].id,
    },
    {
      title: 'One Piece Vol.1',
      author: 'Eiichiro Oda',
      isbn: '9784088725093',
      description: 'มังงะวันพีซเล่ม 1',
      totalCopies: 10,
      availableCopies: 10,
      rentalPricePerDay: 5,
      categoryId: categories[4].id,
    },
  ];

  for (const book of books) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {},
      create: book,
    });
  }

  console.log('Seed completed successfully');
  console.log(`Admin: ${admin.email} / Admin@1234`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
