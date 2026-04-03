import { prisma } from "@/lib/prisma";
import { iconMap } from "../data/icon-map";

function extractGooglePlayId(url?: string | null): string | null {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    return parsed.searchParams.get("id");
  } catch {
    return null;
  }
}

async function main() {
  const apps = await prisma.app.findMany({
    orderBy: { id: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      googlePlayUrl: true,
      officialUrl: true,
      appStoreUrl: true,
      icon: true,
    },
  });

  console.log(`Found ${apps.length} apps.`);

  let successCount = 0;
  let failCount = 0;
  let skipCount = 0;

  for (const app of apps) {
    console.log(`\nProcessing: ${app.name} (${app.slug})`);

    if (app.icon) {
      console.log(`Skip (already has icon): ${app.name}`);
      skipCount += 1;
      continue;
    }

    const playId = extractGooglePlayId(app.googlePlayUrl);

    if (!playId) {
      console.log(`No googlePlayUrl id for ${app.name}`);
      failCount += 1;
      continue;
    }

    const mappedIcon = iconMap[playId];

    if (!mappedIcon) {
      console.log(`No icon mapping for: ${playId}`);
      failCount += 1;
      continue;
    }

    await prisma.app.update({
      where: { id: app.id },
      data: {
        icon: mappedIcon,
      },
    });

    console.log(`Updated icon: ${mappedIcon}`);
    successCount += 1;
  }

  console.log("\nDone.");
  console.log(`Success: ${successCount}`);
  console.log(`Skipped: ${skipCount}`);
  console.log(`Failed: ${failCount}`);
}

main()
  .catch((error) => {
    console.error("Script failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
