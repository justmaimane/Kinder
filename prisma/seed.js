const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const bcrypt = require('bcryptjs');

const adapter = new PrismaBetterSqlite3({ url: "file:dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  const password = await bcrypt.hash('Admin123!', 10);

  // 1. Classes
  const sunflowers = await prisma.class.create({
    data: { name: 'Sunflowers (ages 3-4)' },
  });

  const butterflies = await prisma.class.create({
    data: { name: 'Butterflies (ages 4-5)' },
  });

  // 2. Admin
  const admin = await prisma.user.create({
    data: {
      email: 'admin@sunshine.co.za',
      password,
      name: 'Admin User',
      role: 'admin',
    },
  });

  // 3. Teachers
  const teacher1 = await prisma.user.create({
    data: {
      email: 'teacher1@sunshine.co.za',
      password,
      name: 'Sarah Johnson',
      role: 'teacher',
      classId: sunflowers.id,
    },
  });

  const teacher2 = await prisma.user.create({
    data: {
      email: 'teacher2@sunshine.co.za',
      password,
      name: 'Michael Chen',
      role: 'teacher',
      classId: butterflies.id,
    },
  });

  // 4. Parents
  const parent1 = await prisma.user.create({
    data: {
      email: 'parent1@example.com',
      password,
      name: 'Alice Smith',
      role: 'parent',
      phone: '0123456789',
    },
  });

  const parent2 = await prisma.user.create({
    data: {
      email: 'parent2@example.com',
      password,
      name: 'Bob Wilson',
      role: 'parent',
      phone: '0987654321',
    },
  });

  // 5. Children
  const childrenData = [
    { firstName: 'Leo', lastName: 'Smith', dob: '2021-05-15', classId: sunflowers.id, parent: parent1, allergies: 'Peanuts' },
    { firstName: 'Mia', lastName: 'Smith', dob: '2020-02-10', classId: butterflies.id, parent: parent1 },
    { firstName: 'Noah', lastName: 'Wilson', dob: '2021-08-20', classId: sunflowers.id, parent: parent2, allergies: 'Dairy', dietaryNotes: 'Lactose intolerant' },
    { firstName: 'Ava', lastName: 'Wilson', dob: '2020-11-30', classId: butterflies.id, parent: parent2 },
    { firstName: 'Ethan', lastName: 'Brown', dob: '2021-03-05', classId: sunflowers.id, parent: parent1 },
    { firstName: 'Sophia', lastName: 'Garcia', dob: '2020-07-25', classId: butterflies.id, parent: parent1 },
  ];

  for (const c of childrenData) {
    await prisma.child.create({
      data: {
        firstName: c.firstName,
        lastName: c.lastName,
        dateOfBirth: new Date(c.dob),
        classId: c.classId,
        allergies: c.allergies,
        dietaryNotes: c.dietaryNotes,
        emergencyContactName: c.parent.name,
        emergencyContactPhone: c.parent.phone || 'N/A',
        isActive: true,
        parents: { connect: { id: c.parent.id } },
      },
    });
  }

  console.log('Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
