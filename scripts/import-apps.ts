import fs from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";
import { prisma } from "@/lib/prisma";

type CsvRow = {
  name: string;
  slug: string;
  shortDescription?: string;
  description?: string;
  icon?: string;
  developer?: string;
  officialUrl?: string;
  googlePlayUrl?: string;
  appStoreUrl?: string;
  version?: string;
  downloads?: string;
  rating?: string;
  status?: string;
  type?: string;
  platform?: string;
  publishedAt?: string;
  categorySlug?: string;
};

async function main() {
  const filePath = path.join(process.cwd(), "data", "apps.csv");
  const fileContent = fs.readFileSync(filePath, "utf-8");

  const rows = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as CsvRow[];

  for (const row of rows) {
    if (!row.name || !row.slug) {
      console.log(`跳过无效行: ${JSON.stringify(row)}`);
      continue;
    }

    let categoryId: number | null = null;

    if (row.categorySlug) {
      const category = await prisma.category.findUnique({
        where: { slug: row.categorySlug },
      });

      if (category) {
        categoryId = category.id;
      } else {
        console.log(`未找到分类 slug: ${row.categorySlug}，App: ${row.name}`);
      }
    }

    const parsedRating =
      row.rating && !Number.isNaN(Number(row.rating)) ? Number(row.rating) : 0;

    const parsedPublishedAt = row.publishedAt
      ? new Date(row.publishedAt)
      : null;

    await prisma.app.upsert({
      where: { slug: row.slug },
      update: {
        name: row.name,
        shortDescription: row.shortDescription || "",
        description: row.description || "",
        icon: row.icon || "",
        developer: row.developer || "",
        officialUrl: row.officialUrl || "",
        googlePlayUrl: row.googlePlayUrl || "",
        appStoreUrl: row.appStoreUrl || "",
        version: row.version || "",
        downloads: row.downloads || "",
        rating: parsedRating,
        status: row.status || "published",
        type: row.type || "app",
        platform: row.platform || "android",
        publishedAt: parsedPublishedAt,
        categoryId,
      },
      create: {
        name: row.name,
        slug: row.slug,
        shortDescription: row.shortDescription || "",
        description: row.description || "",
        icon: row.icon || "",
        developer: row.developer || "",
        officialUrl: row.officialUrl || "",
        googlePlayUrl: row.googlePlayUrl || "",
        appStoreUrl: row.appStoreUrl || "",
        version: row.version || "",
        downloads: row.downloads || "",
        rating: parsedRating,
        status: row.status || "published",
        type: row.type || "app",
        platform: row.platform || "android",
        publishedAt: parsedPublishedAt,
        categoryId,
      },
    });

    console.log(`已导入: ${row.name}`);
  }

  console.log("批量导入完成");
}

main()
  .catch((error) => {
    console.error("导入失败:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
