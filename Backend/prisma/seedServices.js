// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const servicesData = [
  {
    id: 1,
    name: "Hair Styling",
    subcategories: [
      { id: 1, name: "Classic Cut" },
      { id: 2, name: "Layered Styling" },
      { id: 3, name: "Bridal Hair" }
    ]
  },
  {
    id: 2,
    name: "Skin Care",
    subcategories: [
      { id: 4, name: "Basic Facial" },
      { id: 5, name: "Deep Cleanse" },
      { id: 6, name: "Anti-Aging Treatment" }
    ]
  },
  {
    id: 3,
    name: "Make Up",
    subcategories: [
      { id: 7, name: "Part Makeup" },
      { id: 8, name: "Bridal Makeup" },
      { id: 9, name: "Casual Look" }
    ]
  },
  {
    id: 4,
    name: "Spa",
    subcategories: [
      { id: 10, name: "Moroccan Indigo Bath" },
      { id: 11, name: "Dead Sea Mud Body Scrub" },
      { id: 12, name: "60 Min Relaxing Massage" }
    ]
  },
  {
    id: 5,
    name: "Photography",
    subcategories: [
      { id: 13, name: "Normal Photography" },
      { id: 14, name: "Special Photography" }
    ]
  },
  {
    id: 6,
    name: "Nail Care",
    subcategories: [
      { id: 15, name: "Manicure" },
      { id: 16, name: "Pedicure" },
      { id: 17, name: "Nail Art" }
    ]
  },
  {
    id: 7,
    name: "Hair Coloring",
    subcategories: [
      { id: 18, name: "Full Color" },
      { id: 19, name: "Highlights" },
      { id: 20, name: "Balayage" }
    ]
  }
];

async function main() {
  console.log('Start seeding...');

  // Clear existing data in correct order (due to foreign key constraints)
  await prisma.userSubcategory.deleteMany();
  await prisma.userService.deleteMany();
  await prisma.customSubcategory.deleteMany();
  await prisma.customService.deleteMany();
  await prisma.subcategory.deleteMany();
  await prisma.service.deleteMany();

  // Create services and subcategories
  for (const serviceData of servicesData) {
    const service = await prisma.service.create({
      data: {
        id: serviceData.id,
        name: serviceData.name,
        subcategories: {
          create: serviceData.subcategories.map(sub => ({
            id: sub.id,
            name: sub.name
          }))
        }
      }
    });
    console.log(`Created service: ${service.name} with ID: ${service.id}`);
  }

  console.log('Seeding finished!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });