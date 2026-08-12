const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🧹 Clearing all data from database...');

  await prisma.advertisementClick.deleteMany();
  await prisma.advertisementImpression.deleteMany();
  await prisma.advertisement.deleteMany();
  await prisma.news.deleteMany();
  await prisma.recentView.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.purchase.deleteMany();
  await prisma.order.deleteMany();
  await prisma.material.deleteMany();
  await prisma.unit.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.semester.deleteMany();
  await prisma.user.deleteMany();

  console.log('Cleared all materials, news, ads, subjects, and users.');

  // Create clean admin account only
  const passwordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.create({
    data: {
      name: 'Pad Le Betaa Admin',
      email: 'admin@padlebetaa.com',
      passwordHash,
      role: 'ADMIN',
      status: 'ACTIVE',
    },
  });

  // Re-create default Semesters 1 to 8 empty structure
  const semestersData = [
    { number: 1, name: 'Semester 1', slug: 'semester-1' },
    { number: 2, name: 'Semester 2', slug: 'semester-2' },
    { number: 3, name: 'Semester 3', slug: 'semester-3' },
    { number: 4, name: 'Semester 4', slug: 'semester-4' },
    { number: 5, name: 'Semester 5', slug: 'semester-5' },
    { number: 6, name: 'Semester 6', slug: 'semester-6' },
    { number: 7, name: 'Semester 7', slug: 'semester-7' },
    { number: 8, name: 'Semester 8', slug: 'semester-8' },
  ];

  for (const sem of semestersData) {
    await prisma.semester.create({ data: sem });
  }

  console.log('✅ Database reset complete! Clean database initialized with Admin account (admin@padlebetaa.com / admin123).');
}

main()
  .catch((e) => {
    console.error('Error clearing data:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
