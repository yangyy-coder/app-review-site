import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use | App Review Site",
  description:
    "Review the Terms of Use for App Review Site and the general conditions for browsing and using the site.",
};

export default function TermsPage() {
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
            Terms
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
            Terms of Use
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="space-y-5 text-sm leading-7 text-gray-600 md:text-base">
            <p>
              This website is provided for general informational and browsing
              purposes. App listings, descriptions, ratings, and related content
              are presented to help users discover apps and tools across the
              directory.
            </p>

            <p>
              Users are responsible for reviewing any third-party websites,
              official app stores, or external services they choose to visit
              through links provided on this site.
            </p>

            <p>
              We may update, remove, or reorganize site content, categories,
              listings, or features at any time without prior notice.
            </p>

            <p>
              By using this website, you agree to use it lawfully and in
              accordance with these general terms.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
