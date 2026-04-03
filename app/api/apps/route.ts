import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      slug,
      shortDescription,
      description,
      icon,
      developer,
      officialUrl,
      googlePlayUrl,
      appStoreUrl,
      version,
      downloads,
      rating,
      status,
      type,
      platform,
      categoryId,
    } = body;

    if (!name || !slug) {
      return NextResponse.json(
        { error: "name and slug are required" },
        { status: 400 },
      );
    }

    const existing = await prisma.app.findUnique({
      where: { slug },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Slug already exists" },
        { status: 400 },
      );
    }

    const app = await prisma.app.create({
      data: {
        name,
        slug,
        shortDescription,
        description,
        icon,
        developer,
        officialUrl,
        googlePlayUrl,
        appStoreUrl,
        version,
        downloads,
        rating,
        status,
        type,
        platform,
        categoryId: categoryId ?? null,
      },
    });

    return NextResponse.json(app);
  } catch (error) {
    console.error("Create app error:", error);
    return NextResponse.json(
      { error: "Failed to create app" },
      { status: 500 },
    );
  }
}
