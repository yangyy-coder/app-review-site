import { prisma } from "@/lib/prisma";

async function main() {
  const result = await prisma.app.updateMany({
    data: {
      icon: null,
    },
  });

  console.log(`Reset ${result.count} app icons to null.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
