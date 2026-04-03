import { prisma } from "@/lib/prisma";

async function main() {
  const categories = await prisma.category.findMany();
  const apps = await prisma.app.findMany();

  for (const app of apps) {
    const name = app.name.toLowerCase();

    let categorySlug: string | null = null;

    // ===== 分类规则 =====
    if (
      name.includes("whatsapp") ||
      name.includes("telegram") ||
      name.includes("zangi") ||
      name.includes("discord") ||
      name.includes("instagram") ||
      name.includes("snapchat") ||
      name.includes("tiktok") ||
      name.includes("facebook") ||
      name.includes("reddit") ||
      name.includes("x") ||
      name.includes("twitter")
    ) {
      categorySlug = "social";
    } else if (
      name.includes("youtube") ||
      name.includes("netflix") ||
      name.includes("prime video") ||
      name.includes("twitch")
    ) {
      categorySlug = "video";
    } else if (name.includes("spotify")) {
      categorySlug = "music";
    } else if (
      name.includes("temu") ||
      name.includes("amazon") ||
      name.includes("offerup")
    ) {
      categorySlug = "shopping";
    } else if (name.includes("coursera") || name.includes("khan academy")) {
      categorySlug = "education";
    } else if (name.includes("google maps")) {
      categorySlug = "travel";
    } else if (
      name.includes("paypal") ||
      name.includes("venmo") ||
      name.includes("cash app")
    ) {
      categorySlug = "finance";
    } else if (name.includes("zoom") || name.includes("google meet")) {
      categorySlug = "tools";
    } else if (
      name.includes("minecraft") ||
      name.includes("clash royale") ||
      name.includes("roblox") ||
      name.includes("candy crush") ||
      name.includes("pokemon go")
    ) {
      categorySlug = "games";
    }

    if (!categorySlug) {
      console.log(`⚠️ No rule for ${app.name}`);
      continue;
    }

    // 👇 ✅ 关键：根据 slug 找 category
    const matched = categories.find(
      (c) => c.slug.toLowerCase() === categorySlug,
    );

    if (!matched) {
      console.log(`❌ No category found for slug: ${categorySlug}`);
      continue;
    }

    // 👇 更新两个字段（推荐）
    await prisma.app.update({
      where: { id: app.id },
      data: {
        categorySlug,
        categoryId: matched.id,
      },
    });

    console.log(`✅ ${app.name} -> ${matched.name}`);
  }

  console.log("🎉 Done");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
