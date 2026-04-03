import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import AdsenseUnit from "@/components/ads/AdsenseUnit";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const category = await prisma.category.findUnique({
    where: { slug },
  });

  if (!category) {
    return {
      title: "Category Not Found",
      description: "The requested category could not be found.",
    };
  }

  return {
    title: `${category.name} Apps & Games Download`,
    description: `Browse the best ${category.name} apps and games with download guides, reviews, and official store links.`,
  };
}

export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params;

  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      apps: {
        orderBy: {
          id: "desc",
        },
      },
    },
  });

  if (!category) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* 左侧主内容 */}
        <div className="min-w-0 space-y-8">
          {/* 分类头部 */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-sky-600">Category</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {category.name} Apps & Games
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Explore popular {category.name.toLowerCase()} apps, reviews,
              download info, and official store links in one place.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                {category.apps.length} Apps
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                Official Links
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                Reviews & Guides
              </span>
            </div>
          </section>

          {/* App列表 */}
          <section className="space-y-4">
            {category.apps.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600 shadow-sm">
                No apps found in this category yet.
              </div>
            ) : (
              category.apps.map((app, index) => (
                <div key={app.id} className="space-y-4">
                  <Link
                    href={`/app/${app.slug}`}
                    className="group block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      {app.icon ? (
                        <img
                          src={app.icon}
                          alt={app.name}
                          className="h-16 w-16 rounded-2xl object-cover ring-1 ring-slate-200"
                        />
                      ) : (
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-xs text-slate-500 ring-1 ring-slate-200">
                          No Icon
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h2 className="line-clamp-1 text-base font-semibold text-slate-900 group-hover:text-sky-600">
                            {app.name}
                          </h2>

                          <span className="shrink-0 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
                            View App
                          </span>
                        </div>

                        <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-600">
                          {app.shortDescription ||
                            "Read review, features, and download details."}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                            Official Links
                          </span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                            Download Guide
                          </span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                            App Review
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {(index + 1) % 4 === 0 &&
                  index !== category.apps.length - 1 ? (
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-400">
                        Advertisement
                      </div>
                      <AdsenseUnit slot="1234567890" />
                    </div>
                  ) : null}
                </div>
              ))
            )}
          </section>

          {/* 底部扩展区 */}
          <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              More in {category.name}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              This area is reserved for future pagination, recommended apps, or
              related categories.
            </p>
          </section>
        </div>

        {/* 右侧边栏 */}
       /* <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">
              About this category
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Find curated apps, official download links, and helpful review
              content in the {category.name} category.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-400">
              Sponsored
            </div>
            <AdsenseUnit slot="1234567890" />
          </div>
        </aside>*/

      </div>
    </main>
  );
}
