import 'dotenv/config';
import { PrismaClient, Role } from '../src/generated/prisma';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const users = [
    {
      email: 'fms-admin@edaratgroup.com',
      password: 'admin123',
      name: 'Admin User',
      role: Role.ADMIN,
      department: 'General',
    },
    {
      email: 'fms-hr@edaratgroup.com',
      password: 'manager123',
      name: 'Manager User',
      role: Role.MANAGER,
      department: 'HR',
    },
    {
      email: 'fms-em001@edaratgroup.com',
      password: 'employee123',
      name: 'Employee User',
      role: Role.EMPLOYEE,
      department: 'General',
    },
  ];

  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        email: user.email,
        password: hashedPassword,
        name: user.name,
        role: user.role,
        department: user.department,
      },
    });
  }

  console.log('✅ Seeding completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });