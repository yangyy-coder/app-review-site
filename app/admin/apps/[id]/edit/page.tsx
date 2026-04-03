import { prisma } from "@/lib/prisma";
import EditAppForm from "@/components/EditAppForm";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditAppPage({ params }: Props) {
  const { id } = await params;
  const appId = Number(id);

  const [app, categories] = await Promise.all([
    prisma.app.findUnique({
      where: { id: appId },
    }),
    prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    }),
  ]);

  if (!app) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Edit App
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Update app content and category.
        </p>
      </div>

      <EditAppForm app={app} categories={categories} />
    </div>
  );
}
