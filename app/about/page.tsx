import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | App Review Site",
  description:
    "Learn more about App Review Site and how users can explore apps, tools, and games across the directory.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#111827]">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
          <Link
            href="/"
            className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
          >
            ← Back to Home
          </Link>

          <p className="mt-5 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            About
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
            About App Review Site
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600">
            App Review Site is a directory-style website designed to help users
            discover apps, games, and useful tools through category pages,
            search results, and detailed app listings.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="space-y-4 text-sm leading-7 text-gray-600 md:text-base">
            <p>
              Our goal is to make app discovery cleaner and easier by organizing
              listings into categories, searchable pages, and structured detail
              pages that highlight useful information such as app names,
              descriptions, developers, ratings, and related links.
            </p>

            <p>
              The site is designed to help users browse multiple app options in
              one place, compare listings more efficiently, and continue
              exploring related apps across the directory.
            </p>

            <p>
              As the directory grows, more categories, app pages, search paths,
              and browsing sections may be added to improve the overall user
              experience.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
