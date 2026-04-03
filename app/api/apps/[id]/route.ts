import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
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

    const existing = await prisma.app.findFirst({
      where: {
        slug,
        NOT: {
          id: Number(id),
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Slug already exists" },
        { status: 400 },
      );
    }

    const updatedApp = await prisma.app.update({
      where: {
        id: Number(id),
      },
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
        rating:
          rating === "" || rating === undefined || rating === null
            ? null
            : Number(rating),
        status,
        type,
        platform,
        categoryId:
          categoryId === "" || categoryId === undefined || categoryId === null
            ? null
            : Number(categoryId),
      },
    });

    return NextResponse.json(updatedApp);
  } catch (error) {
    console.error("Update app error:", error);
    return NextResponse.json(
      { error: "Failed to update app" },
      { status: 500 },
    );
  }
}
export async function DELETE(_req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    await prisma.app.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete app error:", error);
    return NextResponse.json(
      { error: "Failed to delete app" },
      { status: 500 },
    );
  }
}
