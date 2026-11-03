import { PrismaClient, Role, Priority } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // 1. Clear existing data
  await prisma.message.deleteMany();
  await prisma.task.deleteMany();
  await prisma.column.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('password123', 10);

  // 2. Create Users
  const admin = await prisma.user.create({
    data: {
      email: 'admin@zenith.com',
      name: 'Sarah Admin',
      password: hashedPassword,
      role: Role.ADMIN,
      subscription: 'pro',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
  });

  const manager = await prisma.user.create({
    data: {
      email: 'manager@zenith.com',
      name: 'Alex Manager',
      password: hashedPassword,
      role: Role.MANAGER,
      subscription: 'pro',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
  });

  const user = await prisma.user.create({
    data: {
      email: 'user@zenith.com',
      name: 'John User',
      password: hashedPassword,
      role: Role.USER,
      subscription: 'free',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
  });

  console.log('✅ Users created');

  // 3. Create Kanban Columns
  const col1 = await prisma.column.create({
    data: {
      title: 'To Do',
      color: '#14b8a6',
      order: 0,
      userId: admin.id,
    },
  });

  const col2 = await prisma.column.create({
    data: {
      title: 'In Progress',
      color: '#3b82f6',
      order: 1,
      userId: admin.id,
    },
  });

  const col3 = await prisma.column.create({
    data: {
      title: 'Review',
      color: '#8b5cf6',
      order: 2,
      userId: admin.id,
    },
  });

  console.log('✅ Columns created');

  // 4. Create Tasks
  await prisma.task.create({
    data: {
      title: 'Implement Dark Mode Sync',
      description: 'Ensure system appearance matches user preference on load.',
      priority: Priority.High,
      columnId: col1.id,
      userId: admin.id,
      assigneeId: admin.id,
      tags: 'UI,Next.js',
    },
  });

  await prisma.task.create({
    data: {
      title: 'Fix Kanban Handle lag',
      description: 'Optimize framer-motion reorder listener.',
      priority: Priority.Medium,
      columnId: col2.id,
      userId: admin.id,
      assigneeId: manager.id,
      tags: 'Bug,UX',
    },
  });

  console.log('✅ Tasks created');
  console.log('✨ Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
