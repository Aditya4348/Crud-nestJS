import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error('âŒ Error: DATABASE_URL tidak ditemukan di file .env');
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Mulai seeding data User...');

  const users = [
    {
      email: 'aditya@example.com',
      name: 'Aditya Pratama',
      address: 'Jl. Merdeka No. 10, Bandung',
      job: 'Backend Developer',
    },
    {
      email: 'siti.rahma@example.com',
      name: 'Siti Rahmawati',
      address: 'Jl. Sudirman No. 45, Jakarta',
      job: 'UI/UX Designer',
    },
    {
      email: 'budi.santoso@example.com',
      name: 'Budi Santoso',
      address: 'Jl. Diponegoro No. 22, Surabaya',
      job: 'Product Manager',
    },
    {
      email: 'rina.kusuma@example.com',
      name: 'Rina Kusuma',
      address: null, // Contoh field opsional (nullable)
      job: 'QA Engineer',
    },
  ];

  for (const user of users) {
    const upsertedUser = await prisma.user.upsert({
      where: { email: user.email },
      update: {}, // Tidak mengubah data jika email sudah ada
      create: user, // Membuat data baru (UUID otomatis dibuat Prisma)
    });
    console.log(`User tersimpan: ${upsertedUser.name} (${upsertedUser.id})`);
  }

  console.log('Seeding selesai!');
}

main()
  .catch((e) => {
    console.error('Error saat seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
