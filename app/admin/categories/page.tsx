import { prisma } from "@/lib/prisma";
import CreateCategoryForm from "@/components/admin/CreateCategoryForm";
import DeleteCategoryButton from "@/components/admin/DeleteCategoryButton";

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: {
      id: "desc",
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Categories
        </h1>
        <p className="mt-2 text-sm text-slate-500">Manage app categories.</p>
      </div>
      {/* 👇 临时测试 */}

      <CreateCategoryForm />

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[600px] text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                ID
              </th>
              <th className="border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Name
              </th>
              <th className="border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Slug
              </th>
              <th className="border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-12 text-center text-sm text-slate-500"
                >
                  No categories yet.
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-slate-50">
                  <td className="border-b border-slate-100 px-4 py-4">
                    {cat.id}
                  </td>
                  <td className="border-b border-slate-100 px-4 py-4 font-medium text-slate-800">
                    {cat.name}
                  </td>
                  <td className="border-b border-slate-100 px-4 py-4 text-slate-600">
                    {cat.slug}
                  </td>
                  <td className="border-b border-slate-100 px-4 py-4">
                    <DeleteCategoryButton id={cat.id} name={cat.name} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
