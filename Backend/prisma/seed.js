const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // 1. Define the password hash you provided.
  // NOTE: In a real-world scenario, you would hash the password here if it wasn't pre-hashed.
  // We use the pre-hashed value to match your SQL example.
  const hashedPassword = '$2b$12$T0pwvP9xmBb6fz2jECFQ3.LPnlcZjr5sZn9ZVwp3gBIL.5cWA1sZW'; 

  // 2. Define the Admin data object
  const adminData = {
    fullname: 'Admin User',
    email: 'admin@gmail.com',
    password: hashedPassword, // The hashed password string
    // Use the enum value directly. Prisma handles the mapping.
    role: 'SUPERADMIN', 
  };

  try {
    // Check if an admin with this email already exists to prevent duplicates
    const existingAdmin = await prisma.admin.findUnique({
        where: { email: adminData.email }
    });

    if (existingAdmin) {
        console.log(`Admin with email ${adminData.email} already exists. Skipping insertion.`);
        return;
    }

    // 3. Insert the Admin record
    const admin = await prisma.admin.create({
      data: adminData,
    });

    console.log(`Created admin with id: ${admin.id}`);
  } catch (e) {
    // Handle potential errors like unique constraint violations (though checked above)
    console.error('Error seeding admin data:', e);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
