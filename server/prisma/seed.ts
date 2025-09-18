import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const user1 = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      email: 'john@example.com',
      name: 'John Doe',
      password: hashedPassword,
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'jane@example.com' },
    update: {},
    create: {
      email: 'jane@example.com',
      name: 'Jane Smith',
      password: hashedPassword,
    },
  });
  
  await prisma.invoice.createMany({
    data: [
      {
        vendorName: 'Acme Corp',
        amount: 1250.00,
        dueDate: new Date('2024-01-15'),
        description: 'Office supplies and equipment',
        paid: false,
        userId: user1.id,
      },
      {
        vendorName: 'Tech Solutions Inc',
        amount: 850.50,
        dueDate: new Date('2024-02-01'),
        description: 'Software licensing fees',
        paid: true,
        userId: user1.id,
      },
      {
        vendorName: 'Green Energy Co',
        amount: 320.75,
        dueDate: new Date('2024-01-30'),
        description: 'Monthly utility bill',
        paid: false,
        userId: user2.id,
      },
    ],
  });

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });