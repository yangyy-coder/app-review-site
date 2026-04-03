import { prisma } from "@/lib/prisma";

async function main() {
  const categories = await prisma.category.findMany();
  const apps = await prisma.app.findMany();

  for (const app of apps) {
    if (!app.categorySlug) {
      console.log(`⚠️ Skip ${app.name}: no categorySlug`);
      continue;
    }

    const matched = categories.find(
      (c) => c.slug.toLowerCase() === app.categorySlug!.toLowerCase(),
    );

    if (!matched) {
      console.log(`❌ No category found for ${app.name}: ${app.categorySlug}`);
      continue;
    }

    await prisma.app.update({
      where: { id: app.id },
      data: {
        categoryId: matched.id,
      },
    });

    console.log(`✅ ${app.name} -> ${matched.name}`);
  }

  console.log("categoryId sync done");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
