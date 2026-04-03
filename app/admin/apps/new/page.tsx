import { prisma } from "@/lib/prisma";
import NewAppForm from "@/components/NewAppForm";

export default async function NewAppPage() {
  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Create New App
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Add a new app to your project.
        </p>
      </div>

      <NewAppForm categories={categories} />
    </div>
  );
}
