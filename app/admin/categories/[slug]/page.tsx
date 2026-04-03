import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

type Props = {
  params: {
    slug: string;
  };
};

export default async function AdminCategoryDetailPage({ params }: Props) {
  const category = await prisma.category.findUnique({
    where: {
      slug: params.slug,
    },
  });

  if (!category) return notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{category.name}</h1>

      <div className="text-sm text-slate-500">Slug: {category.slug}</div>

      <div className="text-sm text-slate-500">ID: {category.id}</div>
    </div>
  );
}
