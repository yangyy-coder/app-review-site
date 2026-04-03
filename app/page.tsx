import Link from "next/link";
import { prisma } from "@/lib/prisma";
import FeaturedAppCard from "@/components/app/FeaturedAppCard";
import PrimaryButtonLink from "@/components/ui/PrimaryButtonLink";
import PillLink from "@/components/ui/PillLink";
import AppListRow from "@/components/app/AppListRow";
import type { Metadata } from "next";
export const revalidate = 60;
export const metadata: Metadata = {
  title: "App Review Site | Discover Apps, Games & Tools",
  description:
    "Browse trending apps, games, and useful tools with category pages, search results, and detailed app listings.",
};
3;
export default async function HomePage() {
  const [featuredApps, latestApps, categories, homepageCategories] =
    await Promise.all([
      prisma.app.findMany({
        where: {
          status: { in: ["published", "draft"] },
        },
        orderBy: [{ rating: "desc" }, { updatedAt: "desc" }],
        take: 8,
        include: {
          category: true,
        },
      }),

      prisma.app.findMany({
        where: {
          status: { in: ["published", "draft"] },
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 24,
        include: {
          category: true,
        },
      }),

      prisma.category.findMany({
        orderBy: {
          name: "asc",
        },
        take: 12,
      }),

      prisma.category.findMany({
        orderBy: {
          createdAt: "asc",
        },
        take: 3,
        include: {
          apps: {
            where: {
              status: { in: ["published", "draft"] },
            },
            orderBy: [{ rating: "desc" }, { updatedAt: "desc" }],
            take: 4,
            include: {
              category: true,
            },
          },
        },
      }),
    ]);

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#111827]">
      {/* Hero */}
      <section className="border-b border-gray-200 bg-gradient-to-b from-white to-[#f6f7fb]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:px-6 md:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              Trusted App & Game Discovery
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Discover Popular Apps,
              <br />
              Games & Tools
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600">
              Discover trending apps, mobile games, and useful tools with
              category-based browsing, detailed descriptions, ratings, and
              helpful download information in one clean directory experience.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryButtonLink href="/search?q=whatsapp">
                Explore Apps
              </PrimaryButtonLink>

              <PillLink href="/search">Browse Latest</PillLink>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-500">
              <div>
                <span className="font-semibold text-gray-900">
                  {latestApps.length}+
                </span>{" "}
                apps listed
              </div>
              <div>
                <span className="font-semibold text-gray-900">
                  {categories.length}+
                </span>{" "}
                categories
              </div>
              <div>
                <span className="font-semibold text-gray-900">Official</span>{" "}
                download links
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Trending Right Now
              </h2>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Updated
              </span>
            </div>

            <div className="space-y-4">
              {featuredApps.slice(0, 4).map((app, index) => (
                <Link
                  key={app.id}
                  href={`/app/${app.slug}`}
                  className="flex items-center gap-4 rounded-2xl border border-gray-100 p-3 transition hover:border-blue-200 hover:bg-blue-50/40"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-700">
                    {index + 1}
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gray-100">
                    {app.icon ? (
                      <img
                        src={app.icon}
                        alt={app.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="text-xs text-gray-400">No Icon</div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-gray-900">
                      {app.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {app.category?.name || "General"} · ⭐{" "}
                      {app.rating?.toFixed(1) || "0.0"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        {/* Trending Searches */}
        <section className="mb-10">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Trending Searches
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Explore popular app searches and quick discovery paths
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {[
              "whatsapp",
              "telegram",
              "instagram",
              "spotify",
              "youtube",
              "tiktok",
              "zoom",
              "google meet",
            ].map((keyword) => (
              <PillLink
                key={keyword}
                href={`/search?q=${encodeURIComponent(keyword)}`}
                className="capitalize"
              >
                {keyword}
              </PillLink>
            ))}
          </div>
        </section>
        {/* Categories */}
        <section id="categories" className="mb-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Browse by Category</h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <PillLink key={category.id} href={`/category/${category.slug}`}>
                {category.name}
              </PillLink>
            ))}
          </div>
        </section>
        {/* Featured */}
        <section id="featured" className="mb-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Featured Apps</h2>
              <p className="mt-1 text-sm text-gray-600">
                Popular picks with strong ratings and recent updates
              </p>
            </div>

            <span className="hidden rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-500 md:inline-flex">
              Curated picks
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredApps.map((app) => (
              <FeaturedAppCard key={app.id} app={app} />
            ))}
          </div>
        </section>
        {/* Dynamic Category Sections */}
        <section className="mb-12 space-y-8">
          {homepageCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {category.name} Apps
                  </h2>
                  <p className="mt-1 text-sm text-gray-600">
                    Explore popular picks in {category.name.toLowerCase()}
                  </p>
                </div>

                <Link
                  href={`/category/${category.slug}`}
                  className="rounded-xl border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:text-blue-600"
                >
                  View Category
                </Link>
              </div>

              {category.apps.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {category.apps.map((app, index) => (
                    <AppListRow key={app.id} app={app} index={index} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-500">
                  No apps available in this category yet.
                </div>
              )}
            </div>
          ))}
        </section>
        {/* Primary Ad Placeholder */}
        <section className="mb-12">
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-gray-400">
              Primary Homepage Ad Placeholder
            </p>
            <p className="mt-2 text-xs text-gray-400">
              Recommended for banner or responsive AdSense unit
            </p>
          </div>
        </section>
        {/* Latest */}
        <section id="latest" className="mb-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Latest Apps & Games</h2>
              <p className="mt-1 text-sm text-gray-600">
                Freshly added apps, tools, and games to explore
              </p>
            </div>

            <span className="hidden rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-500 md:inline-flex">
              New updates
            </span>
          </div>

          <div className="grid gap-4">
            {latestApps.map((app, index) => (
              <AppListRow key={app.id} app={app} index={index} />
            ))}
          </div>
        </section>
        {/* Content Section */}
        <section className="mb-12 rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold text-gray-900">
              Discover Apps, Games, and Useful Tools in One Place
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
              Our platform helps users explore popular apps, mobile games, and
              practical tools across different categories. Whether you are
              looking for social apps, utility tools, entertainment apps, or
              trending downloads, this app directory makes it easier to compare
              options and discover new favorites.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
              Each listing is designed to provide quick access to important app
              information such as category, ratings, short descriptions,
              developers, and download-related details. This makes browsing more
              efficient and helps users move from discovery to app detail pages
              without friction.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
              As more apps and categories are added, the homepage automatically
              expands with richer sections and updated recommendations, creating
              a cleaner and more scalable app discovery experience.
            </p>
          </div>
        </section>
        {/* Secondary Ad Placeholder */}
        <section className="mb-12">
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-gray-400">
              Secondary Homepage Ad Placeholder
            </p>
            <p className="mt-2 text-xs text-gray-400">
              Recommended for in-content AdSense placement
            </p>
          </div>
        </section>
        {/* FAQ Section */}
        <section className="mb-12 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
              Common questions about browsing apps, categories, and app detail
              pages on this site.
            </p>

            <div className="mt-8 space-y-6">
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  What can I find on this app directory?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                  You can explore apps, games, and useful tools across multiple
                  categories. Each listing is designed to help users quickly
                  review app names, descriptions, ratings, developers, and other
                  useful details before opening the app page.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  How do I browse apps by category?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                  You can use the category links on the homepage or open a
                  dedicated category page to browse related apps in one place.
                  This makes it easier to discover similar apps and compare
                  multiple options within the same topic.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  Can I search for a specific app?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                  Yes. The site includes a search page that helps you find apps
                  by name, developer, or related description keywords, so you
                  can quickly jump to relevant results.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  Why are app details organized into separate pages?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                  Separate app detail pages make it easier to review information
                  in a cleaner format, including descriptions, download-related
                  links, recommendations, and other related content that may be
                  useful to users exploring similar apps.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* More Categories */}
        <section className="mb-12 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="max-w-5xl">
            <h2 className="text-2xl font-bold text-gray-900">
              Explore More Categories
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
              Browse more app topics and discover additional categories across
              the directory.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:bg-white hover:text-blue-600"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
