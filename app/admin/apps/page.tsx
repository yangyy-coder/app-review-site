import Link from "next/link";
import { prisma } from "@/lib/prisma";
import DeleteAppButton from "@/components/DeleteAppButton";

type AdminAppsPageProps = {
  searchParams?: Promise<{
    q?: string;
  }>;
};

export default async function AdminAppsPage({
  searchParams,
}: AdminAppsPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const q = resolvedSearchParams?.q?.trim() || "";

  const where = q
    ? {
        OR: [
          {
            name: {
              contains: q,
              mode: "insensitive" as const,
            },
          },
          {
            slug: {
              contains: q,
              mode: "insensitive" as const,
            },
          },
        ],
      }
    : {};

  const [totalApps, filteredApps, apps] = await Promise.all([
    prisma.app.count(),
    prisma.app.count({ where }),
    prisma.app.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: {
        id: "desc",
      },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Admin Apps List
          </h1>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-500">
            <span>Total Apps: {totalApps}</span>
            <span>Current Results: {filteredApps}</span>
            {q ? <span>Search: "{q}"</span> : null}
          </div>
        </div>

        <Link
          href="/admin/apps/new"
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          + Create New App
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 md:p-5">
        <form className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Search by app name or slug..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500"
          />

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Search
            </button>

            <Link
              href="/admin/apps"
              className="inline-flex items-center justify-center rounded-xl bg-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-300"
            >
              Clear
            </Link>
          </div>
        </form>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-[1100px] w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="whitespace-nowrap border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Name
              </th>
              <th className="whitespace-nowrap border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Slug
              </th>
              <th className="whitespace-nowrap border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Category
              </th>
              <th className="whitespace-nowrap border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Platform
              </th>
              <th className="whitespace-nowrap border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Downloads
              </th>
              <th className="whitespace-nowrap border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Status
              </th>
              <th className="whitespace-nowrap border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Link
              </th>
              <th className="whitespace-nowrap border-b border-slate-200 px-4 py-4 text-left font-semibold text-slate-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {apps.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-12 text-center text-sm text-slate-500"
                >
                  No apps found.
                </td>
              </tr>
            ) : (
              apps.map((app) => {
                const appLink =
                  app.officialUrl || app.googlePlayUrl || app.appStoreUrl;

                return (
                  <tr key={app.id} className="transition hover:bg-slate-50/70">
                    <td className="border-b border-slate-100 px-4 py-4 align-top text-slate-800">
                      <div className="max-w-[220px] font-medium">
                        {app.name}
                      </div>
                    </td>

                    <td className="border-b border-slate-100 px-4 py-4 align-top text-slate-700">
                      <div className="max-w-[180px] break-words">
                        {app.slug}
                      </div>
                    </td>

                    <td className="border-b border-slate-100 px-4 py-4 align-top text-slate-700">
                      {app.category?.name || "-"}
                    </td>

                    <td className="border-b border-slate-100 px-4 py-4 align-top text-slate-700">
                      {app.platform || "-"}
                    </td>

                    <td className="border-b border-slate-100 px-4 py-4 align-top text-slate-700">
                      {app.downloads || "-"}
                    </td>

                    <td className="border-b border-slate-100 px-4 py-4 align-top text-slate-700">
                      {app.status || "-"}
                    </td>

                    <td className="border-b border-slate-100 px-4 py-4 align-top">
                      {appLink ? (
                        <a
                          href={appLink}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 transition hover:text-blue-700 hover:underline"
                        >
                          Open
                        </a>
                      ) : (
                        <span className="text-slate-400">No Link</span>
                      )}
                    </td>

                    <td className="border-b border-slate-100 px-4 py-4 align-top">
                      <div className="flex flex-col gap-2 xl:flex-row">
                        <Link
                          href={`/app/${app.slug}`}
                          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                        >
                          View
                        </Link>

                        <Link
                          href={`/admin/apps/${app.id}/edit`}
                          className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-amber-600"
                        >
                          Edit
                        </Link>

                        <DeleteAppButton id={app.id} name={app.name} />
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
