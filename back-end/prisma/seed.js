/**
 * Seed script to create initial users and a sample campaign/ad
 * Run with: node prisma/seed.js  (or npm run seed)
 */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  await prisma.click.deleteMany();
  await prisma.impression.deleteMany();
  await prisma.ad.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.user.deleteMany();
  await prisma.adPlacement.deleteMany();

  const password = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password,
      name: 'Admin User',
      role: 'ADMIN'
    }
  });

  const advertiser = await prisma.user.create({
    data: {
      email: 'advertiser@example.com',
      password,
      name: 'Advertiser',
      role: 'ADVERTISER'
    }
  });

  const placement = await prisma.adPlacement.create({
    data: {
      name: 'Homepage Banner',
      description: 'Top banner on homepage',
      width: 1200,
      height: 200
    }
  });

  const campaign = await prisma.campaign.create({
    data: {
      name: 'Launch Promo',
      budget: 1000,
      ownerId: advertiser.id,
      ads: {
        create: [
          {
            title: 'Promo Ad 1',
            content: 'Buy now and save 50%',
            placementId: placement.id
          }
        ]
      }
    },
    include: { ads: true }
  });

  console.log({ admin, advertiser, campaign });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
