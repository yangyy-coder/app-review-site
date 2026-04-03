import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import AppListRow from "@/components/app/AppListRow";
import PillLink from "@/components/ui/PillLink";

type Props = {
  searchParams: Promise<{
    q?: string;
  }>;
};
export const metadata: Metadata = {
  title: "Search Apps | App Review Site",
  description:
    "Search for apps, games, tools, and related listings across the directory.",
};
export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const keyword = q.trim();

  const apps = keyword
    ? await prisma.app.findMany({
        where: {
          status: { in: ["published", "draft"] },
          OR: [
            {
              name: {
                contains: keyword,
                mode: "insensitive",
              },
            },
            {
              shortDescription: {
                contains: keyword,
                mode: "insensitive",
              },
            },
            {
              developer: {
                contains: keyword,
                mode: "insensitive",
              },
            },
          ],
        },
        orderBy: [{ rating: "desc" }, { updatedAt: "desc" }],
        include: {
          category: true,
        },
      })
    : [];

  const popularKeywords = [
    "whatsapp",
    "zangi",
    "telegram",
    "gmail",
    "google meet",
    "zelle",
    "temu",
    "duolingo",
  ];

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#111827]">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
              >
                ← Back to Home
              </Link>

              <Link
                href="/search"
                className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
              >
                Search Hub
              </Link>
            </div>

            <p className="mt-5 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              Search
            </p>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
              Search Apps
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600">
              Find apps, games, and useful tools by app name, developer, or
              related keywords. Use search to quickly discover relevant listings
              and jump to app detail pages.
            </p>

            <form
              action="/search"
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="text"
                name="q"
                defaultValue={keyword}
                placeholder="Search apps, tools, games..."
                className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500"
              />
              <button
                type="submit"
                className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Search
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-3">
              {popularKeywords.map((item) => (
                <PillLink
                  key={item}
                  href={`/search?q=${encodeURIComponent(item)}`}
                  className="capitalize"
                >
                  {item}
                </PillLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        {keyword ? (
          <>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Search Results
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  {apps.length} result{apps.length === 1 ? "" : "s"} for "
                  {keyword}"
                </p>
              </div>

              <span className="rounded-full bg-white px-3 py-2 text-sm font-medium text-gray-700 border border-gray-200">
                Search keyword: {keyword}
              </span>
            </div>

            {apps.length > 0 ? (
              <div className="grid gap-4">
                {apps.map((app, index) => (
                  <AppListRow key={app.id} app={app} index={index} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center text-gray-500">
                No apps matched your search. Try another keyword.
              </div>
            )}
          </>
        ) : (
          <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center text-gray-500">
            Enter a keyword above to search for apps.
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 md:px-6">
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-medium text-gray-400">
            Search Page Ad Placeholder
          </p>
          <p className="mt-2 text-xs text-gray-400">
            Recommended for responsive or in-content AdSense placement
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 md:px-6">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold text-gray-900">
              About App Search
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
              Search makes it easier to discover apps, games, and tools across
              the directory. Instead of browsing categories one by one, users
              can quickly look up relevant names, app-related keywords, and
              developers to find more targeted results.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
              Search result pages also help users compare multiple listings in a
              cleaner way, making it easier to move from discovery to app detail
              pages while staying within the site.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 md:px-6">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold text-gray-900">Search FAQ</h2>

            <div className="mt-8 space-y-6">
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  What can I search for on this site?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                  You can search by app name, developer name, or related
                  description keywords to find matching app listings more
                  quickly.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  Why do some search terms show more results than others?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                  Broader terms can match more listings across app names,
                  descriptions, and developer fields, while very specific terms
                  may return fewer results.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  Can I continue browsing after searching?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                  Yes. Search helps you find relevant results quickly, and from
                  there you can open app detail pages or return to categories
                  and homepage sections for more browsing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
