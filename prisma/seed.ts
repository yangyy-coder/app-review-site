import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seed start...");

  const socialCategory = await prisma.category.upsert({
    where: { slug: "social" },
    update: {},
    create: {
      name: "Social",
      slug: "social",
      type: "app",
      description: "Social and messaging apps",
    },
  });

  console.log("Category created:", socialCategory);

  const app = await prisma.app.upsert({
    where: { slug: "whatsapp-messenger" },
    update: {
      status: "published",
    },
    create: {
      name: "WhatsApp Messenger",
      slug: "whatsapp-messenger",
      shortDescription: "A popular messaging app for chat, calls, and sharing.",
      description:
        "WhatsApp Messenger is a widely used communication app for text messages, voice calls, video calls, and media sharing.",
      icon: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg",
      developer: "WhatsApp LLC",
      officialUrl: "https://www.whatsapp.com/",
      googlePlayUrl:
        "https://play.google.com/store/apps/details?id=com.whatsapp",
      appStoreUrl:
        "https://apps.apple.com/us/app/whatsapp-messenger/id310633997",
      version: "Varies with device",
      downloads: "5B+",
      rating: 4.3,
      status: "published",
      type: "app",
      platform: "android",
      publishedAt: new Date(),
      categoryId: socialCategory.id,
    },
  });

  console.log("App created:", app);
  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
