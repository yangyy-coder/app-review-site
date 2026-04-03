import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export async function DELETE(_: Request, { params }: Props) {
  try {
    const { id } = await params;
    console.log("CATEGORY DELETE PARAM ID:", id);
    const categoryId = Number(id);

    if (!categoryId || Number.isNaN(categoryId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const existingCategory = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!existingCategory) {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 },
      );
    }

    await prisma.app.updateMany({
      where: { categoryId },
      data: { categoryId: null },
    });

    await prisma.category.delete({
      where: { id: categoryId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE_CATEGORY_ERROR:", error);

    return NextResponse.json(
      { error: "Failed to delete category" },
      { status: 500 },
    );
  }
}
